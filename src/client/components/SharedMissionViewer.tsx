import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  CopyPlus,
  Download,
  Flag,
  Loader2,
  Maximize2,
  MessageSquare,
  Mic,
  Minimize2,
  PhoneCall,
  Plus,
  Radio,
  RefreshCw,
  RotateCcw,
  Send,
  Square,
  User,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { shareApi } from '../api';
import { formatVoiceDuration, useShareVoiceTools } from '../hooks/useShareVoiceTools';
import type {
  MissionReviewPoint,
  MissionShareComment,
  MissionShareParticipant,
  ReviewPointPriority,
  ReviewPointStatus,
  SharedMissionSnapshot,
  StoredMessage,
  VoiceCallParticipant,
} from '../types';
import LiveVoiceCallPanel from './LiveVoiceCallPanel';
import LogoShootingStar from './LogoShootingStar';
import MessageRenderer from './MessageRenderer';
import OfficeFileIcon from './OfficeFileIcon';

export interface SharedMissionViewerProps {
  shareToken: string;
  isDark: boolean;
  isAuthenticated?: boolean;
  onDuplicateToMyWorkspace?: (shareToken: string, title?: string) => Promise<void>;
  onExitShare: () => void;
}

const COLLAB_AUTHOR_STORAGE_KEY = 'eaudit_collab_author_name';
const COLLAB_CLIENT_ID_KEY = 'eaudit_collab_client_id';

function loadSavedCollabAuthor(): string {
  try {
    return localStorage.getItem(COLLAB_AUTHOR_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

function getOrCreateCollabClientId(): string {
  try {
    const existing = sessionStorage.getItem(COLLAB_CLIENT_ID_KEY);
    if (existing) return existing;
    const created = `vis_${Math.random().toString(36).slice(2, 10)}`;
    sessionStorage.setItem(COLLAB_CLIENT_ID_KEY, created);
    return created;
  } catch {
    return `vis_${Math.random().toString(36).slice(2, 10)}`;
  }
}

const PRIORITY_META: Record<ReviewPointPriority, { label: string; cls: string }> = {
  critical: { label: 'Critique', cls: 'bg-red-500/15 text-red-600 dark:text-red-300 border-red-500/30' },
  high: { label: 'Élevée', cls: 'bg-orange-500/15 text-orange-600 dark:text-orange-300 border-orange-500/30' },
  medium: { label: 'Moyenne', cls: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30' },
  low: { label: 'Faible', cls: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30' },
};

const STATUS_META: Record<ReviewPointStatus, { label: string; cls: string }> = {
  open: { label: 'À lever', cls: 'bg-red-500/10 text-red-600 dark:text-red-300 border-red-500/25' },
  in_progress: { label: 'En cours', cls: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25' },
  resolved: { label: 'Levé', cls: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30' },
};

export const SharedMissionViewer: React.FC<SharedMissionViewerProps> = ({
  shareToken,
  isDark,
  isAuthenticated = false,
  onDuplicateToMyWorkspace,
  onExitShare,
}) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mission, setMission] = useState<SharedMissionSnapshot | null>(null);
  const [participants, setParticipants] = useState<MissionShareParticipant[]>([]);
  const [voiceCallParticipants, setVoiceCallParticipants] = useState<VoiceCallParticipant[]>([]);
  const [voiceCallOpen, setVoiceCallOpen] = useState(false);
  const [participantsMenuOpen, setParticipantsMenuOpen] = useState(false);

  const [drawerOpen, setDrawerOpen] = useState(true);
  const [drawerTab, setDrawerTab] = useState<'comments' | 'review_points'>('comments');
  const [streamStatus, setStreamStatus] = useState<'connecting' | 'live' | 'reconnecting'>('connecting');
  const [authorName, setAuthorName] = useState<string>(() => loadSavedCollabAuthor());
  const [commentText, setCommentText] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);
  const [commentError, setCommentError] = useState<string | null>(null);

  // Review Points state
  const [reviewFilter, setReviewFilter] = useState<'all' | ReviewPointStatus>('all');
  const [newPointTitle, setNewPointTitle] = useState('');
  const [newPointDesc, setNewPointDesc] = useState('');
  const [newPointPriority, setNewPointPriority] = useState<ReviewPointPriority>('high');
  const [newPointAssignee, setNewPointAssignee] = useState('');
  const [newPointMessageId, setNewPointMessageId] = useState<string | undefined>(undefined);
  const [submittingPoint, setSubmittingPoint] = useState(false);
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [resolutionDrafts, setResolutionDrafts] = useState<Record<string, string>>({});
  const [updatingPointId, setUpdatingPointId] = useState<string | null>(null);

  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [exportingJson, setExportingJson] = useState(false);
  const [duplicatingToWorkspace, setDuplicatingToWorkspace] = useState(false);
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const clientIdRef = useRef<string>(getOrCreateCollabClientId());
  const messagesBottomRef = useRef<HTMLDivElement | null>(null);
  const shareUnavailableRef = useRef(false);
  const authorNameRef = useRef(authorName);
  authorNameRef.current = authorName;

  const voice = useShareVoiceTools();

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      setIsFullscreen((v) => !v);
    }
  }, []);

  const fetchSnapshot = useCallback(
    async (silent = false) => {
      if (!shareToken) return;
      if (!silent) {
        setLoading(true);
        setError(null);
        shareUnavailableRef.current = false;
      }
      try {
        const res = await shareApi.getSharedMissionByToken(shareToken);
        const snap = res.mission;
        setMission({
          ...snap,
          messages: Array.isArray(snap.messages) ? snap.messages : [],
          comments: Array.isArray(snap.comments) ? snap.comments : [],
          reviewPoints: Array.isArray(snap.reviewPoints) ? snap.reviewPoints : [],
        });
        if (Array.isArray(snap.activeParticipants)) {
          setParticipants(snap.activeParticipants);
        }
        if (Array.isArray(snap.voiceCallParticipants)) {
          setVoiceCallParticipants(snap.voiceCallParticipants);
        }
        setError(null);
        shareUnavailableRef.current = false;
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Lien de partage introuvable ou révoqué.';
        setError(msg);
        if (/révoqué|n’existe plus|n'existe plus|invalide|expiré|introuvable/i.test(msg)) {
          shareUnavailableRef.current = true;
          setMission(null);
        }
      } finally {
        if (!silent) setLoading(false);
      }
    },
    [shareToken]
  );

  useEffect(() => {
    setMission(null);
    setError(null);
    void fetchSnapshot(false);
  }, [fetchSnapshot]);

  // Persist reviewer display name and sync live presence name (debounced)
  useEffect(() => {
    try {
      if (authorName.trim()) {
        localStorage.setItem(COLLAB_AUTHOR_STORAGE_KEY, authorName.trim());
      }
    } catch {
      // ignore storage errors
    }
    if (!shareToken || !mission?.shareId) return;
    const timer = window.setTimeout(() => {
      void shareApi
        .updateCollaboratorPresence(shareToken, {
          clientId: clientIdRef.current,
          displayName: authorName.trim() || 'Collaborateur',
        })
        .catch(() => undefined);
    }, 600);
    return () => window.clearTimeout(timer);
  }, [authorName, shareToken, mission?.shareId]);

  // Real-time SSE subscription keyed strictly to cryptographic shareToken
  useEffect(() => {
    if (!shareToken || error || !mission) return;
    setStreamStatus('connecting');
    const qs = new URLSearchParams({
      clientId: clientIdRef.current,
      name: authorNameRef.current.trim() || 'Collaborateur',
    });
    const url = `/api/shared-missions/${encodeURIComponent(shareToken)}/stream?${qs.toString()}`;
    let es: EventSource | null = null;
    try {
      es = new EventSource(url, { withCredentials: true });

      es.addEventListener('connected', (evt) => {
        setStreamStatus('live');
        try {
          const payload = JSON.parse((evt as MessageEvent).data) as {
            participants?: MissionShareParticipant[];
            voiceCallParticipants?: VoiceCallParticipant[];
          };
          if (Array.isArray(payload.participants)) {
            setParticipants(payload.participants);
          }
          if (Array.isArray(payload.voiceCallParticipants)) {
            setVoiceCallParticipants(payload.voiceCallParticipants);
          }
        } catch {
          // ignore
        }
      });

      es.addEventListener('presence:updated', (evt) => {
        try {
          const payload = JSON.parse((evt as MessageEvent).data) as { participants?: MissionShareParticipant[] };
          if (Array.isArray(payload.participants)) {
            setParticipants(payload.participants);
          }
        } catch {
          // ignore
        }
      });

      es.addEventListener('voice-call:updated', (evt) => {
        try {
          const payload = JSON.parse((evt as MessageEvent).data) as { participants?: VoiceCallParticipant[] };
          if (Array.isArray(payload.participants)) {
            setVoiceCallParticipants(payload.participants);
          }
        } catch {
          // ignore
        }
      });

      es.addEventListener('message:created', (evt) => {
        try {
          const payload = JSON.parse((evt as MessageEvent).data) as { message?: StoredMessage };
          const incoming = payload.message;
          if (!incoming) return;
          setMission((prev) => {
            if (!prev) return prev;
            const prevMessages = Array.isArray(prev.messages) ? prev.messages : [];
            if (prevMessages.some((m) => m.id === incoming.id)) return prev;
            return {
              ...prev,
              messages: [...prevMessages, incoming],
              updatedAt: Date.now(),
            };
          });
        } catch {
          // ignore
        }
      });

      es.addEventListener('message:updated', (evt) => {
        try {
          const payload = JSON.parse((evt as MessageEvent).data) as { message?: StoredMessage };
          const updated = payload.message;
          if (!updated) return;
          setMission((prev) => {
            if (!prev) return prev;
            const prevMessages = Array.isArray(prev.messages) ? prev.messages : [];
            const exists = prevMessages.some((m) => m.id === updated.id);
            return {
              ...prev,
              messages: exists ? prevMessages.map((m) => (m.id === updated.id ? updated : m)) : [...prevMessages, updated],
              updatedAt: Date.now(),
            };
          });
        } catch {
          // ignore
        }
      });

      es.addEventListener('message:deleted', (evt) => {
        try {
          const payload = JSON.parse((evt as MessageEvent).data) as { messageId?: string };
          if (!payload.messageId) return;
          setMission((prev) => {
            if (!prev) return prev;
            const prevMessages = Array.isArray(prev.messages) ? prev.messages : [];
            return {
              ...prev,
              messages: prevMessages.filter((m) => m.id !== payload.messageId),
              updatedAt: Date.now(),
            };
          });
        } catch {
          // ignore
        }
      });

      es.addEventListener('comment:created', (evt) => {
        try {
          const payload = JSON.parse((evt as MessageEvent).data) as { comment?: MissionShareComment };
          const incoming = payload.comment;
          if (!incoming) return;
          setMission((prev) => {
            if (!prev) return prev;
            const prevComments = Array.isArray(prev.comments) ? prev.comments : [];
            if (prevComments.some((c) => c.id === incoming.id)) return prev;
            return {
              ...prev,
              comments: [...prevComments, incoming],
            };
          });
        } catch {
          // ignore
        }
      });

      es.addEventListener('review-point:created', (evt) => {
        try {
          const payload = JSON.parse((evt as MessageEvent).data) as { reviewPoint?: MissionReviewPoint };
          const incoming = payload.reviewPoint;
          if (!incoming) return;
          setMission((prev) => {
            if (!prev) return prev;
            const prevPoints = Array.isArray(prev.reviewPoints) ? prev.reviewPoints : [];
            if (prevPoints.some((p) => p.id === incoming.id)) return prev;
            return { ...prev, reviewPoints: [...prevPoints, incoming] };
          });
        } catch {
          // ignore
        }
      });

      es.addEventListener('review-point:updated', (evt) => {
        try {
          const payload = JSON.parse((evt as MessageEvent).data) as { reviewPoint?: MissionReviewPoint };
          const updated = payload.reviewPoint;
          if (!updated) return;
          setMission((prev) => {
            if (!prev) return prev;
            const prevPoints = Array.isArray(prev.reviewPoints) ? prev.reviewPoints : [];
            const exists = prevPoints.some((p) => p.id === updated.id);
            return {
              ...prev,
              reviewPoints: exists ? prevPoints.map((p) => (p.id === updated.id ? updated : p)) : [...prevPoints, updated],
            };
          });
        } catch {
          // ignore
        }
      });

      es.addEventListener('review-point:deleted', (evt) => {
        try {
          const payload = JSON.parse((evt as MessageEvent).data) as { pointId?: string };
          if (!payload.pointId) return;
          setMission((prev) => {
            if (!prev) return prev;
            const prevPoints = Array.isArray(prev.reviewPoints) ? prev.reviewPoints : [];
            return { ...prev, reviewPoints: prevPoints.filter((p) => p.id !== payload.pointId) };
          });
        } catch {
          // ignore
        }
      });

      es.addEventListener('share:updated', (evt) => {
        try {
          const payload = JSON.parse((evt as MessageEvent).data) as { title?: string; allowComments?: boolean; updatedAt?: number };
          setMission((prev) => {
            if (!prev) return prev;
            return {
              ...prev,
              title: typeof payload.title === 'string' ? payload.title : prev.title,
              allowComments: typeof payload.allowComments === 'boolean' ? payload.allowComments : prev.allowComments,
              updatedAt: payload.updatedAt || Date.now(),
            };
          });
        } catch {
          // ignore
        }
      });

      es.addEventListener('share:revoked', () => {
        shareUnavailableRef.current = true;
        setVoiceCallOpen(false);
        setVoiceCallParticipants([]);
        setMission(null);
        setError('Ce partage collaboratif a été révoqué par son propriétaire.');
        es?.close();
      });

      es.onerror = () => {
        setStreamStatus('reconnecting');
      };
    } catch {
      setStreamStatus('reconnecting');
    }

    const periodicRefresh = window.setInterval(() => {
      if (!shareUnavailableRef.current) {
        void fetchSnapshot(true);
      }
    }, 20000);

    return () => {
      window.clearInterval(periodicRefresh);
      es?.close();
    };
  }, [shareToken, error, mission?.shareId, fetchSnapshot]);

  const uniqueMessages = useMemo(() => {
    if (!mission?.messages) return [];
    const seen = new Map<string, StoredMessage>();
    for (const msg of mission.messages) {
      if (msg?.id) seen.set(msg.id, msg);
    }
    return Array.from(seen.values());
  }, [mission?.messages]);

  const reviewPoints = useMemo(() => (Array.isArray(mission?.reviewPoints) ? mission.reviewPoints : []), [mission?.reviewPoints]);
  const openReviewPointsCount = useMemo(() => reviewPoints.filter((p) => p.status !== 'resolved').length, [reviewPoints]);
  const filteredReviewPoints = useMemo(() => {
    if (reviewFilter === 'all') return reviewPoints;
    return reviewPoints.filter((p) => p.status === reviewFilter);
  }, [reviewPoints, reviewFilter]);

  const handleCopyMessage = async (msg: StoredMessage) => {
    try {
      await navigator.clipboard.writeText(msg.content || '');
      setCopiedMsgId(msg.id);
      window.setTimeout(() => setCopiedMsgId(null), 1800);
    } catch {
      // ignore
    }
  };

  const handleCopyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      // ignore
    }
  };

  const handleExportSharedJson = async () => {
    if (!shareToken || exportingJson) return;
    setExportingJson(true);
    setActionNotice(null);
    try {
      const res = await shareApi.exportSharedMissionByToken(shareToken);
      const slug =
        (res.exportPayload.mission?.name || mission?.title || 'mission-partagee')
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '')
          .slice(0, 60) || 'mission-partagee';
      const stamp = new Date().toISOString().slice(0, 10);
      const blob = new Blob([JSON.stringify(res.exportPayload, null, 2)], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `eaudit-mission-${slug}-${stamp}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      setActionNotice('Mission exportée en JSON.');
      window.setTimeout(() => setActionNotice(null), 2500);
    } catch (err) {
      setActionNotice(err instanceof Error ? err.message : 'Erreur lors de l’export JSON.');
      window.setTimeout(() => setActionNotice(null), 3500);
    } finally {
      setExportingJson(false);
    }
  };

  const handleCopyToMyWorkspace = async () => {
    if (!onDuplicateToMyWorkspace || duplicatingToWorkspace) return;
    setDuplicatingToWorkspace(true);
    setActionNotice(null);
    try {
      await onDuplicateToMyWorkspace(shareToken, mission?.title);
    } catch (err) {
      setActionNotice(err instanceof Error ? err.message : 'Impossible d’importer cette mission dans votre espace.');
      window.setTimeout(() => setActionNotice(null), 3500);
    } finally {
      setDuplicatingToWorkspace(false);
    }
  };

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    const content = commentText.trim();
    const trimmedAuthor = authorName.trim() || 'Collaborateur';
    if (!content || !mission?.allowComments) return;
    setSubmittingComment(true);
    setCommentError(null);
    try {
      const res = await shareApi.postCollaboratorComment(shareToken, {
        authorName: trimmedAuthor,
        content,
      });
      setMission((prev) => {
        if (!prev) return prev;
        if (prev.comments.some((c) => c.id === res.comment.id)) return prev;
        return {
          ...prev,
          comments: [...prev.comments, res.comment],
        };
      });
      setCommentText('');
    } catch (err) {
      setCommentError(err instanceof Error ? err.message : 'Erreur lors de l’envoi du commentaire.');
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleStopAndSendVoiceNote = async () => {
    if (!mission?.allowComments) return;
    const note = await voice.stopRecording();
    if (!note) return;
    const trimmedAuthor = authorName.trim() || 'Collaborateur';
    const caption = commentText.trim();
    setSubmittingComment(true);
    setCommentError(null);
    try {
      const res = await shareApi.postCollaboratorComment(shareToken, {
        authorName: trimmedAuthor,
        content: caption || `Note vocale (${formatVoiceDuration(note.durationSec)})`,
        audioDataUrl: note.audioDataUrl,
        audioDurationSec: note.durationSec,
      });
      setMission((prev) => {
        if (!prev) return prev;
        if (prev.comments.some((c) => c.id === res.comment.id)) return prev;
        return { ...prev, comments: [...prev.comments, res.comment] };
      });
      if (caption) setCommentText('');
    } catch (err) {
      setCommentError(err instanceof Error ? err.message : 'Erreur lors de l’envoi du message vocal.');
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleOpenReviewForMessage = (msg: StoredMessage) => {
    setDrawerOpen(true);
    setDrawerTab('review_points');
    setNewPointMessageId(msg.id);
    if (!newPointTitle.trim()) {
      const snippet = (msg.content || '').replace(/[#*`>|]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 70);
      setNewPointTitle(snippet ? `Point sur : ${snippet}` : 'Point de revue sur cette étape');
    }
  };

  const handleCreateReviewPoint = async (e: React.FormEvent) => {
    e.preventDefault();
    const title = newPointTitle.trim();
    if (!title || !mission?.allowComments) return;
    setSubmittingPoint(true);
    setReviewError(null);
    try {
      const res = await shareApi.createCollaboratorReviewPoint(shareToken, {
        authorName: authorName.trim() || 'Collaborateur',
        title,
        description: newPointDesc.trim(),
        priority: newPointPriority,
        assigneeName: newPointAssignee.trim() || undefined,
        messageId: newPointMessageId,
      });
      setMission((prev) => {
        if (!prev) return prev;
        const prevPts = Array.isArray(prev.reviewPoints) ? prev.reviewPoints : [];
        if (prevPts.some((p) => p.id === res.reviewPoint.id)) return prev;
        return { ...prev, reviewPoints: [...prevPts, res.reviewPoint] };
      });
      setNewPointTitle('');
      setNewPointDesc('');
      setNewPointAssignee('');
      setNewPointMessageId(undefined);
    } catch (err) {
      setReviewError(err instanceof Error ? err.message : 'Impossible de créer le point de revue.');
    } finally {
      setSubmittingPoint(false);
    }
  };

  const handleUpdateReviewPointStatus = async (point: MissionReviewPoint, nextStatus: ReviewPointStatus) => {
    if (!mission?.allowComments) return;
    setUpdatingPointId(point.id);
    setReviewError(null);
    try {
      const draftNote = resolutionDrafts[point.id];
      const res = await shareApi.updateCollaboratorReviewPoint(shareToken, point.id, {
        authorName: authorName.trim() || 'Collaborateur',
        status: nextStatus,
        resolutionNote: draftNote !== undefined ? draftNote : point.resolutionNote,
      });
      setMission((prev) => {
        if (!prev) return prev;
        const prevPts = Array.isArray(prev.reviewPoints) ? prev.reviewPoints : [];
        return { ...prev, reviewPoints: prevPts.map((p) => (p.id === res.reviewPoint.id ? res.reviewPoint : p)) };
      });
    } catch (err) {
      setReviewError(err instanceof Error ? err.message : 'Erreur lors de la mise à jour du point de revue.');
    } finally {
      setUpdatingPointId(null);
    }
  };

  if (loading) {
    return (
      <div className='h-screen w-screen flex flex-col items-center justify-center gap-3 bg-[var(--cp-canvas-bg)] text-[var(--cp-text-primary)] p-6'>
        <LogoShootingStar size='lg' />
        <Loader2 className='w-5 h-5 animate-spin text-[var(--cp-accent-bg)]' />
        <p className='text-xs text-[var(--cp-text-muted)]'>Connexion à la mission collaborative en direct...</p>
      </div>
    );
  }

  if (error || !mission) {
    return (
      <div className='h-screen w-screen flex items-center justify-center bg-[var(--cp-canvas-bg)] text-[var(--cp-text-primary)] p-6'>
        <div className='max-w-md w-full rounded-2xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] p-6 text-center space-y-4 shadow-xl'>
          <div className='w-12 h-12 rounded-2xl bg-red-500/10 text-red-500 flex items-center justify-center mx-auto'>
            <AlertCircle className='w-6 h-6' />
          </div>
          <div className='space-y-1.5'>
            <h1 className='text-base font-semibold'>Partage indisponible</h1>
            <p className='text-xs text-[var(--cp-text-muted)] leading-relaxed'>{error || 'Ce lien de partage collaboratif n’existe plus ou a été révoqué.'}</p>
          </div>
          <button type='button' onClick={onExitShare} className='inline-flex items-center gap-1.5 rounded-xl cp-accent-btn px-4 py-2 text-xs font-semibold cursor-pointer'>
            <ArrowLeft className='w-3.5 h-3.5' />
            <span>Ouvrir E-audit</span>
          </button>
        </div>
      </div>
    );
  }

  const onlineCount = Math.max(1, participants.length);

  return (
    <div className='h-screen w-screen flex flex-col overflow-hidden bg-[var(--cp-canvas-bg)] text-[var(--cp-text-primary)]'>
      {/* Header */}
      <header className='h-14 shrink-0 border-b border-[var(--cp-border-subtle)] bg-[var(--cp-topbar-bg)] px-3 sm:px-5 flex items-center justify-between gap-2'>
        <div className='flex items-center gap-2.5 min-w-0'>
          <img src='/logo.png' alt='E-audit' className='w-7 h-7 rounded object-contain shrink-0' />
          <div className='min-w-0'>
            <div className='flex items-center gap-2'>
              <h1 className='text-sm font-semibold truncate'>{mission.title}</h1>
              <span className='hidden sm:inline-flex items-center gap-1 rounded-md bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-300 shrink-0'>
                <Radio className={`w-3 h-3 ${streamStatus === 'live' ? 'animate-pulse' : ''}`} />
                <span>{streamStatus === 'live' ? 'En direct' : 'Synchro'}</span>
              </span>

              {/* Live multi-user presence dropdown */}
              <div className='relative hidden md:block shrink-0'>
                <button
                  type='button'
                  onClick={() => setParticipantsMenuOpen((v) => !v)}
                  className='inline-flex items-center gap-1 rounded-md border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-2 py-0.5 text-[10.5px] font-medium text-[var(--cp-text-secondary)] hover:text-[var(--cp-text-primary)] cursor-pointer'
                  title='Voir les participants connectés en direct'
                >
                  <Users className='w-3 h-3 text-emerald-500' />
                  <span>{onlineCount} connecté{onlineCount > 1 ? 's' : ''}</span>
                </button>
                {participantsMenuOpen && (
                  <div className='absolute left-0 top-full mt-1.5 z-50 w-56 rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] shadow-xl p-2.5 space-y-1.5'>
                    <div className='flex items-center justify-between text-[11px] font-semibold text-[var(--cp-text-primary)] pb-1 border-b border-[var(--cp-border-subtle)]'>
                      <span>Participants en ligne ({onlineCount})</span>
                      <button type='button' onClick={() => setParticipantsMenuOpen(false)} className='p-0.5 rounded hover:bg-[var(--cp-sidebar-hover)] cursor-pointer'>
                        <X className='w-3 h-3' />
                      </button>
                    </div>
                    {participants.length === 0 ? (
                      <p className='text-[11px] text-[var(--cp-text-muted)]'>Vous êtes connecté à cette session.</p>
                    ) : (
                      participants.map((p) => (
                        <div key={p.clientId} className='flex items-center justify-between gap-2 text-[11px]'>
                          <span className='inline-flex items-center gap-1.5 truncate text-[var(--cp-text-primary)]'>
                            <span className='w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0' />
                            <span className='truncate'>{p.displayName}</span>
                          </span>
                          <span className='text-[10px] text-[var(--cp-text-muted)] shrink-0'>{p.role === 'owner' ? 'Propriétaire' : 'Reviseur'}</span>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            </div>
            <p className='text-[11px] text-[var(--cp-text-muted)] truncate'>
              Partagé par {mission.ownerDisplayName} · {uniqueMessages.length} échange(s) · Multi-utilisateurs en direct
            </p>
          </div>
        </div>

        <div className='flex items-center gap-1.5 shrink-0'>
          {actionNotice && (
            <span className='hidden xl:inline-flex items-center rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--cp-text-primary)]'>
              {actionNotice}
            </span>
          )}

          <button type='button' onClick={() => void fetchSnapshot(false)} className='inline-flex items-center gap-1.5 px-2 py-1.5 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] hover:bg-[var(--cp-sidebar-hover)] text-xs font-medium cursor-pointer' title='Actualiser la mission'>
            <RefreshCw className='w-3.5 h-3.5' />
          </button>

          <button type='button' onClick={() => void handleExportSharedJson()} disabled={exportingJson} className='inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] hover:bg-[var(--cp-sidebar-hover)] text-xs font-medium cursor-pointer disabled:opacity-50' title='Télécharger cette mission partagée au format JSON standard'>
            {exportingJson ? <Loader2 className='w-3.5 h-3.5 animate-spin' /> : <Download className='w-3.5 h-3.5' />}
            <span className='hidden xl:inline'>JSON</span>
          </button>

          {isAuthenticated && onDuplicateToMyWorkspace && (
            <button type='button' onClick={() => void handleCopyToMyWorkspace()} disabled={duplicatingToWorkspace} className='inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] hover:bg-[var(--cp-sidebar-hover)] text-xs font-medium cursor-pointer disabled:opacity-50' title='Créer une copie indépendante dans vos missions'>
              {duplicatingToWorkspace ? <Loader2 className='w-3.5 h-3.5 animate-spin' /> : <CopyPlus className='w-3.5 h-3.5' />}
              <span className='hidden xl:inline'>Importer</span>
            </button>
          )}

          <button
            type='button'
            onClick={() => setVoiceCallOpen((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
              voiceCallOpen
                ? 'border-emerald-500 bg-emerald-600 text-white shadow-sm shadow-emerald-600/25'
                : voiceCallParticipants.length > 0
                  ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/25'
                  : 'border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] hover:bg-[var(--cp-sidebar-hover)] text-[var(--cp-text-primary)]'
            }`}
            title={
              voiceCallOpen
                ? 'Appel vocal en direct actif'
                : voiceCallParticipants.length > 0
                  ? `Rejoindre l’appel vocal en direct (${voiceCallParticipants.length} connecté${voiceCallParticipants.length > 1 ? 's' : ''})`
                  : 'Démarrer un appel vocal en direct (façon WhatsApp / Zoom)'
            }
          >
            {voiceCallParticipants.length > 0 && !voiceCallOpen && (
              <span className='w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping shrink-0' />
            )}
            <PhoneCall className='w-3.5 h-3.5' />
            <span className='hidden sm:inline'>
              {voiceCallOpen
                ? 'En appel'
                : voiceCallParticipants.length > 0
                  ? `Rejoindre (${voiceCallParticipants.length})`
                  : 'Appel vocal'}
            </span>
          </button>

          <button type='button' onClick={() => void handleCopyShareUrl()} className='inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] hover:bg-[var(--cp-sidebar-hover)] text-xs font-medium cursor-pointer' title='Copier le lien de partage'>
            {copiedLink ? <Check className='w-3.5 h-3.5 text-emerald-600' /> : <Copy className='w-3.5 h-3.5' />}
            <span className='hidden lg:inline'>{copiedLink ? 'Copié' : 'Lien'}</span>
          </button>

          <button
            type='button'
            onClick={() => {
              if (drawerOpen && drawerTab === 'comments') setDrawerOpen(false);
              else {
                setDrawerTab('comments');
                setDrawerOpen(true);
              }
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${drawerOpen && drawerTab === 'comments' ? 'border-[var(--cp-accent-bg)] bg-[var(--cp-accent-soft-bg)] text-[var(--cp-text-primary)]' : 'border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] hover:bg-[var(--cp-sidebar-hover)]'}`}
            title='Messages & Notes vocales'
          >
            <MessageSquare className='w-3.5 h-3.5' />
            <span className='hidden sm:inline'>Chat & Vocal</span>
            <span>({mission.comments.length})</span>
          </button>

          <button
            type='button'
            onClick={() => {
              if (drawerOpen && drawerTab === 'review_points') setDrawerOpen(false);
              else {
                setDrawerTab('review_points');
                setDrawerOpen(true);
              }
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${drawerOpen && drawerTab === 'review_points' ? 'border-[var(--cp-accent-bg)] bg-[var(--cp-accent-soft-bg)] text-[var(--cp-text-primary)]' : 'border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] hover:bg-[var(--cp-sidebar-hover)]'}`}
            title='Menu Points de revue à lever'
          >
            <ClipboardCheck className='w-3.5 h-3.5' />
            <span className='hidden sm:inline'>Points de revue</span>
            <span className={`px-1.5 py-0.2 rounded-md text-[10.5px] font-semibold ${openReviewPointsCount > 0 ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300' : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'}`}>
              {openReviewPointsCount}
            </span>
          </button>

          <button type='button' onClick={() => void handleToggleFullscreen()} className={`inline-flex items-center gap-1.5 px-2 py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${isFullscreen ? 'border-[var(--cp-accent-bg)] bg-[var(--cp-accent-soft-bg)] text-[var(--cp-text-primary)]' : 'border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] hover:bg-[var(--cp-sidebar-hover)]'}`} title={isFullscreen ? 'Quitter le plein écran' : 'Mettre en plein écran'}>
            {isFullscreen ? <Minimize2 className='w-3.5 h-3.5' /> : <Maximize2 className='w-3.5 h-3.5' />}
          </button>

          <button type='button' onClick={onExitShare} className='inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg cp-accent-btn text-xs font-semibold cursor-pointer'>
            <ArrowLeft className='w-3.5 h-3.5' />
            <span className='hidden sm:inline'>{isAuthenticated ? 'Revenir au chat' : 'Ouvrir E-audit'}</span>
          </button>
        </div>
      </header>

      {/* Active Incoming Live Voice Call Banner (WhatsApp / Zoom style) */}
      {!voiceCallOpen && voiceCallParticipants.length > 0 && (
        <div className='shrink-0 px-4 py-2 bg-emerald-600/15 border-b border-emerald-500/30 flex flex-wrap items-center justify-between gap-2 text-xs'>
          <div className='flex items-center gap-2 text-emerald-800 dark:text-emerald-200 min-w-0'>
            <span className='relative flex h-2.5 w-2.5 shrink-0'>
              <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75' />
              <span className='relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500' />
            </span>
            <span className='font-semibold'>Appel vocal en cours</span>
            <span className='text-[11px] opacity-85 truncate'>
              · {voiceCallParticipants.map((p) => p.displayName).join(', ')} ({voiceCallParticipants.length})
            </span>
          </div>
          <button
            type='button'
            onClick={() => setVoiceCallOpen(true)}
            className='inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1 text-[11px] font-semibold cursor-pointer shrink-0'
          >
            <PhoneCall className='w-3 h-3' />
            <span>Rejoindre l’appel</span>
          </button>
        </div>
      )}

      {/* Main Split Area */}
      <div className='flex-1 flex min-h-0 overflow-hidden'>
        {/* Live Read-Only Mission Chat & Tables */}
        <main className='flex-1 overflow-y-auto px-4 sm:px-8 py-6'>
          <div className='max-w-4xl mx-auto space-y-6'>
            {uniqueMessages.length === 0 ? (
              <div className='py-16 text-center space-y-3'>
                <LogoShootingStar size='lg' className='mx-auto' />
                <p className='text-sm font-medium text-[var(--cp-text-primary)]'>Session collaborative prête</p>
                <p className='text-xs text-[var(--cp-text-muted)] max-w-md mx-auto'>Les commandes et tableaux d’audit exécutés par {mission.ownerDisplayName} apparaîtront ici automatiquement en temps réel.</p>
              </div>
            ) : (
              uniqueMessages.map((msg) => {
                const isUser = msg.role === 'user';
                const timeStr = new Date(msg.createdAt).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
                const linkedPointsCount = reviewPoints.filter((p) => p.messageId === msg.id && p.status !== 'resolved').length;
                if (isUser) {
                  const msgAttachments = Array.isArray(msg.metadata?.attachments) ? msg.metadata.attachments : [];
                  return (
                    <div key={msg.id} className='flex flex-col items-end gap-1.5'>
                      {msgAttachments.length > 0 && (
                        <div className='flex flex-wrap justify-end gap-1.5 max-w-xl'>
                          {msgAttachments.map((att, attIdx) => (
                            <span key={att.id || `${msg.id}_att_${attIdx}`} className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] text-[11.5px] font-medium max-w-[200px]'>
                              <OfficeFileIcon fileName={att.name} fileType={att.type} size={14} />
                              <span className='truncate'>{att.name}</span>
                            </span>
                          ))}
                        </div>
                      )}
                      <div
                        className='max-w-xl rounded-2xl rounded-tr-sm px-4 py-2.5 text-sm whitespace-pre-wrap border shadow-xs'
                        style={{
                          backgroundColor: 'var(--cp-user-bubble-bg)',
                          color: 'var(--cp-user-bubble-text)',
                          borderColor: 'var(--cp-user-bubble-border)',
                        }}
                      >
                        {msg.content}
                      </div>
                    </div>
                  );
                }

                const isSpeakingMsg = voice.speakingId === msg.id;

                return (
                  <div key={msg.id} id={`shared-msg-${msg.id}`} className='flex gap-3 sm:gap-4 items-start'>
                    <LogoShootingStar size='sm' className='mt-0.5' />
                    <div className='flex-1 min-w-0 rounded-2xl rounded-tl-sm border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)]/50 p-4 sm:p-5'>
                      <MessageRenderer message={msg} isDark={isDark} />
                      <div className='mt-3 pt-2.5 border-t border-[var(--cp-border-subtle)] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--cp-text-muted)]'>
                        <span>
                          {timeStr}
                          {msg.metadata?.caseName ? ` · ${msg.metadata.caseName}` : ''}
                        </span>
                        <div className='flex items-center gap-3'>
                          <button
                            type='button'
                            onClick={() => voice.toggleSpeakText(msg.id, msg.content || '')}
                            className={`inline-flex items-center gap-1 hover:text-[var(--cp-text-primary)] cursor-pointer ${isSpeakingMsg ? 'text-[var(--cp-accent-bg)] font-semibold' : ''}`}
                            title={isSpeakingMsg ? 'Arrêter la lecture vocale' : 'Écouter ce message à voix haute'}
                          >
                            {isSpeakingMsg ? <VolumeX className='w-3.5 h-3.5' /> : <Volume2 className='w-3.5 h-3.5' />}
                            <span>{isSpeakingMsg ? 'Stop' : 'Écouter'}</span>
                          </button>

                          {mission.allowComments && (
                            <button
                              type='button'
                              onClick={() => handleOpenReviewForMessage(msg)}
                              className='inline-flex items-center gap-1 hover:text-[var(--cp-text-primary)] cursor-pointer'
                              title='Créer un point de revue à lever sur cet échange'
                            >
                              <Flag className='w-3.5 h-3.5 text-amber-500' />
                              <span>Point de revue{linkedPointsCount > 0 ? ` (${linkedPointsCount})` : ''}</span>
                            </button>
                          )}

                          <button type='button' onClick={() => void handleCopyMessage(msg)} className='inline-flex items-center gap-1 hover:text-[var(--cp-text-primary)] cursor-pointer'>
                            {copiedMsgId === msg.id ? <Check className='w-3.5 h-3.5 text-emerald-600' /> : <Copy className='w-3.5 h-3.5' />}
                            <span>{copiedMsgId === msg.id ? 'Copié' : 'Copier'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
            <div ref={messagesBottomRef} />
          </div>
        </main>

        {/* Right Collaboration Drawer: Chat & Vocal + Points de revue à lever */}
        {drawerOpen && (
          <aside className='w-full sm:w-96 shrink-0 border-l border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] flex flex-col min-h-0'>
            {/* Drawer Tabs */}
            <div className='px-3 py-2.5 border-b border-[var(--cp-border-subtle)] flex items-center gap-1.5 bg-[var(--cp-canvas-bg)]/40'>
              <button
                type='button'
                onClick={() => setDrawerTab('comments')}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${drawerTab === 'comments' ? 'cp-accent-btn' : 'text-[var(--cp-text-secondary)] hover:bg-[var(--cp-sidebar-hover)]'}`}
              >
                <MessageSquare className='w-3.5 h-3.5' />
                <span>Chat & Vocal ({mission.comments.length})</span>
              </button>
              <button
                type='button'
                onClick={() => setDrawerTab('review_points')}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${drawerTab === 'review_points' ? 'cp-accent-btn' : 'text-[var(--cp-text-secondary)] hover:bg-[var(--cp-sidebar-hover)]'}`}
              >
                <ClipboardCheck className='w-3.5 h-3.5' />
                <span>Points à lever ({openReviewPointsCount})</span>
              </button>
            </div>

            {/* Reviewer identity bar (shared across both tabs) */}
            {mission.allowComments && (
              <div className='px-3.5 py-2 border-b border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)]/20 flex items-center gap-2'>
                <User className='w-3.5 h-3.5 text-[var(--cp-text-muted)] shrink-0' />
                <input
                  type='text'
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder='Votre nom / rôle (ex. Manager Audit)'
                  className='flex-1 bg-transparent text-xs text-[var(--cp-text-primary)] focus:outline-none'
                />
                <span className='text-[10.5px] text-emerald-600 dark:text-emerald-400 shrink-0'>{onlineCount} en ligne</span>
              </div>
            )}

            {drawerTab === 'comments' ? (
              <>
                <div className='flex-1 overflow-y-auto p-3.5 space-y-2.5'>
                  {mission.comments.length === 0 ? (
                    <div className='rounded-xl border border-dashed border-[var(--cp-border-subtle)] p-4 text-center text-xs text-[var(--cp-text-muted)] space-y-1'>
                      <p>Échangez par texte ou par note vocale en direct avec tous les participants connectés.</p>
                    </div>
                  ) : (
                    mission.comments.map((comment) => {
                      const isOwner = comment.authorRole === 'owner';
                      const timeLabel = new Date(comment.createdAt).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
                      const isSpeakingComment = voice.speakingId === comment.id;
                      return (
                        <div key={comment.id} className={`rounded-xl border px-3 py-2 text-xs space-y-1.5 ${isOwner ? 'border-[var(--cp-accent-bg)]/40 bg-[var(--cp-accent-soft-bg)]/40' : 'border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)]/60'}`}>
                          <div className='flex items-center justify-between gap-2'>
                            <span className='font-semibold text-[var(--cp-text-primary)] truncate'>
                              {comment.authorName}
                              {isOwner ? ' (Propriétaire)' : ''}
                            </span>
                            <div className='flex items-center gap-1.5 shrink-0'>
                              {!comment.audioDataUrl && comment.content && (
                                <button
                                  type='button'
                                  onClick={() => voice.toggleSpeakText(comment.id, comment.content)}
                                  className='p-0.5 rounded hover:bg-[var(--cp-sidebar-hover)] text-[var(--cp-text-muted)] hover:text-[var(--cp-text-primary)] cursor-pointer'
                                  title={isSpeakingComment ? 'Arrêter la lecture' : 'Écouter ce commentaire'}
                                >
                                  {isSpeakingComment ? <VolumeX className='w-3 h-3 text-[var(--cp-accent-bg)]' /> : <Volume2 className='w-3 h-3' />}
                                </button>
                              )}
                              <span className='text-[10px] text-[var(--cp-text-muted)]'>{timeLabel}</span>
                            </div>
                          </div>

                          {comment.audioDataUrl ? (
                            <div className='space-y-1.5'>
                              <div className='flex items-center gap-1.5 text-[11px] text-[var(--cp-text-secondary)]'>
                                <Mic className='w-3 h-3 text-[var(--cp-accent-bg)] shrink-0' />
                                <span>Note vocale {comment.audioDurationSec ? `· ${formatVoiceDuration(comment.audioDurationSec)}` : ''}</span>
                              </div>
                              <audio controls preload='metadata' src={comment.audioDataUrl} className='w-full h-8' />
                              {comment.content && !/^Note vocale|^Message vocal$/i.test(comment.content.trim()) && (
                                <p className='text-[var(--cp-text-secondary)] whitespace-pre-wrap break-words'>{comment.content}</p>
                              )}
                            </div>
                          ) : (
                            <p className='text-[var(--cp-text-secondary)] whitespace-pre-wrap break-words'>{comment.content}</p>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>

                {mission.allowComments ? (
                  <div className='p-3.5 border-t border-[var(--cp-border-subtle)] space-y-2 bg-[var(--cp-canvas-bg)]/40'>
                    {(commentError || voice.voiceError) && (
                      <div className='text-[11px] text-red-600 dark:text-red-300'>{commentError || voice.voiceError}</div>
                    )}

                    {voice.isRecording ? (
                      <div className='rounded-xl border border-red-500/40 bg-red-500/10 px-3 py-2.5 flex items-center justify-between gap-2'>
                        <div className='flex items-center gap-2 text-xs font-medium text-red-600 dark:text-red-300'>
                          <span className='w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse' />
                          <span>Enregistrement vocal · {formatVoiceDuration(voice.recordingSec)}</span>
                        </div>
                        <div className='flex items-center gap-1.5'>
                          <button
                            type='button'
                            onClick={voice.cancelRecording}
                            className='rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-2 py-1 text-[11px] font-medium hover:bg-[var(--cp-sidebar-hover)] cursor-pointer'
                          >
                            Annuler
                          </button>
                          <button
                            type='button'
                            onClick={() => void handleStopAndSendVoiceNote()}
                            disabled={submittingComment}
                            className='inline-flex items-center gap-1 rounded-lg bg-red-600 hover:bg-red-700 text-white px-2.5 py-1 text-[11px] font-semibold cursor-pointer disabled:opacity-50'
                          >
                            <Square className='w-3 h-3 fill-current' />
                            <span>Envoyer vocal</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={(e) => void handleSubmitComment(e)} className='space-y-2'>
                        <div className='flex items-center gap-1.5'>
                          <input
                            type='text'
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            placeholder='Message ou légende de note vocale...'
                            className='flex-1 min-w-0 rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-3 py-2 text-xs text-[var(--cp-text-primary)] focus:outline-none focus:border-[var(--cp-accent-bg)]'
                          />
                          <button
                            type='button'
                            onClick={() => void voice.startRecording()}
                            disabled={submittingComment}
                            className='inline-flex items-center justify-center rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] hover:bg-[var(--cp-sidebar-hover)] p-2 text-[var(--cp-text-primary)] cursor-pointer disabled:opacity-45'
                            title='Enregistrer un message vocal'
                          >
                            <Mic className='w-4 h-4 text-red-500' />
                          </button>
                          <button
                            type='submit'
                            disabled={!commentText.trim() || submittingComment}
                            className='inline-flex items-center justify-center rounded-xl cp-accent-btn p-2 disabled:opacity-45 cursor-pointer'
                            title='Envoyer le message'
                          >
                            {submittingComment ? <Loader2 className='w-4 h-4 animate-spin' /> : <Send className='w-4 h-4' />}
                          </button>
                        </div>
                        {voice.supportsDictation && (
                          <div className='flex items-center justify-between text-[10.5px] text-[var(--cp-text-muted)]'>
                            <button
                              type='button'
                              onClick={() => voice.toggleDictation((txt) => setCommentText((prev) => (prev ? `${prev} ${txt}` : txt)))}
                              className={`inline-flex items-center gap-1 hover:text-[var(--cp-text-primary)] cursor-pointer ${voice.isDictating ? 'text-red-500 font-semibold' : ''}`}
                            >
                              <Mic className='w-3 h-3' />
                              <span>{voice.isDictating ? 'Dictée en cours (cliquez pour arrêter)...' : 'Dicter en texte (FR)'}</span>
                            </button>
                            <span>Audio max 90 s</span>
                          </div>
                        )}
                      </form>
                    )}
                  </div>
                ) : (
                  <div className='p-3.5 border-t border-[var(--cp-border-subtle)] text-[11px] text-[var(--cp-text-muted)] text-center'>
                    Mode lecture seule : les commentaires et notes vocales sont désactivés pour ce lien.
                  </div>
                )}
              </>
            ) : (
              /* Points de revue à lever Tab */
              <>
                <div className='px-3.5 py-2 border-b border-[var(--cp-border-subtle)] flex items-center gap-1 flex-wrap'>
                  {(
                    [
                      { id: 'all', label: `Tous (${reviewPoints.length})` },
                      { id: 'open', label: `À lever (${reviewPoints.filter((p) => p.status === 'open').length})` },
                      { id: 'in_progress', label: `En cours (${reviewPoints.filter((p) => p.status === 'in_progress').length})` },
                      { id: 'resolved', label: `Levés (${reviewPoints.filter((p) => p.status === 'resolved').length})` },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type='button'
                      onClick={() => setReviewFilter(f.id)}
                      className={`px-2 py-1 rounded-lg text-[10.5px] font-medium border cursor-pointer ${reviewFilter === f.id ? 'border-[var(--cp-accent-bg)] bg-[var(--cp-accent-soft-bg)] text-[var(--cp-text-primary)]' : 'border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)]/50 text-[var(--cp-text-secondary)] hover:bg-[var(--cp-sidebar-hover)]'}`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <div className='flex-1 overflow-y-auto p-3.5 space-y-2.5'>
                  {reviewError && <div className='rounded-lg border border-red-500/30 bg-red-500/10 px-2.5 py-1.5 text-[11px] text-red-600 dark:text-red-300'>{reviewError}</div>}

                  {filteredReviewPoints.length === 0 ? (
                    <div className='rounded-xl border border-dashed border-[var(--cp-border-subtle)] p-4 text-center text-xs text-[var(--cp-text-muted)]'>
                      Aucun point de revue dans cette vue. Créez un point ci-dessous ou cliquez sur « Point de revue » sous un échange.
                    </div>
                  ) : (
                    filteredReviewPoints.map((pt) => {
                      const prio = PRIORITY_META[pt.priority] || PRIORITY_META.medium;
                      const st = STATUS_META[pt.status] || STATUS_META.open;
                      const isBusy = updatingPointId === pt.id;
                      const noteValue = resolutionDrafts[pt.id] !== undefined ? resolutionDrafts[pt.id] : pt.resolutionNote || '';
                      return (
                        <div key={pt.id} className='rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)]/60 p-3 space-y-2 text-xs'>
                          <div className='flex items-start justify-between gap-2'>
                            <div className='min-w-0'>
                              <div className='flex items-center gap-1.5 flex-wrap mb-0.5'>
                                <span className='font-mono text-[10.5px] font-bold text-[var(--cp-accent-bg)]'>{pt.code}</span>
                                <span className={`px-1.5 py-0.5 rounded border text-[10px] font-semibold ${prio.cls}`}>{prio.label}</span>
                                <span className={`px-1.5 py-0.5 rounded border text-[10px] font-semibold ${st.cls}`}>{st.label}</span>
                              </div>
                              <p className='font-semibold text-[var(--cp-text-primary)] break-words'>{pt.title}</p>
                            </div>
                          </div>

                          {pt.description && <p className='text-[11.5px] text-[var(--cp-text-secondary)] whitespace-pre-wrap break-words'>{pt.description}</p>}

                          <div className='text-[10.5px] text-[var(--cp-text-muted)] flex flex-wrap items-center gap-x-2 gap-y-0.5'>
                            <span>Émis par {pt.authorName}</span>
                            {pt.assigneeName && <span>· Assigné à {pt.assigneeName}</span>}
                            {pt.messageId && (
                              <button
                                type='button'
                                onClick={() => document.getElementById(`shared-msg-${pt.messageId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
                                className='underline hover:text-[var(--cp-text-primary)] cursor-pointer'
                              >
                                Voir l’échange
                              </button>
                            )}
                          </div>

                          {pt.status === 'resolved' && pt.resolvedBy && (
                            <div className='rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1.5 text-[11px] text-emerald-700 dark:text-emerald-300 space-y-0.5'>
                              <div className='font-semibold'>Levé par {pt.resolvedBy}</div>
                              {pt.resolutionNote && <p className='whitespace-pre-wrap'>{pt.resolutionNote}</p>}
                            </div>
                          )}

                          {mission.allowComments && (
                            <div className='space-y-1.5 pt-1 border-t border-[var(--cp-border-subtle)]'>
                              {pt.status !== 'resolved' && (
                                <input
                                  type='text'
                                  value={noteValue}
                                  onChange={(e) => setResolutionDrafts((prev) => ({ ...prev, [pt.id]: e.target.value }))}
                                  placeholder='Réponse / justificatif de levée...'
                                  className='w-full rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-2.5 py-1.5 text-[11px] text-[var(--cp-text-primary)] focus:outline-none focus:border-[var(--cp-accent-bg)]'
                                />
                              )}
                              <div className='flex items-center gap-1.5 flex-wrap'>
                                {pt.status !== 'in_progress' && pt.status !== 'resolved' && (
                                  <button
                                    type='button'
                                    disabled={isBusy}
                                    onClick={() => void handleUpdateReviewPointStatus(pt, 'in_progress')}
                                    className='px-2 py-1 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] hover:bg-[var(--cp-sidebar-hover)] text-[11px] font-medium cursor-pointer disabled:opacity-50'
                                  >
                                    En cours
                                  </button>
                                )}
                                {pt.status !== 'resolved' ? (
                                  <button
                                    type='button'
                                    disabled={isBusy}
                                    onClick={() => void handleUpdateReviewPointStatus(pt, 'resolved')}
                                    className='inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold cursor-pointer disabled:opacity-50'
                                  >
                                    <CheckCircle2 className='w-3 h-3' />
                                    <span>Lever le point</span>
                                  </button>
                                ) : (
                                  <button
                                    type='button'
                                    disabled={isBusy}
                                    onClick={() => void handleUpdateReviewPointStatus(pt, 'open')}
                                    className='inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] hover:bg-[var(--cp-sidebar-hover)] text-[11px] font-medium cursor-pointer disabled:opacity-50'
                                  >
                                    <RotateCcw className='w-3 h-3' />
                                    <span>Réouvrir</span>
                                  </button>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>

                {mission.allowComments ? (
                  <form onSubmit={(e) => void handleCreateReviewPoint(e)} className='p-3.5 border-t border-[var(--cp-border-subtle)] space-y-2 bg-[var(--cp-canvas-bg)]/40'>
                    <div className='flex items-center justify-between text-[11px] font-semibold text-[var(--cp-text-primary)]'>
                      <span>Nouveau point de revue à lever</span>
                      {newPointMessageId && (
                        <button type='button' onClick={() => setNewPointMessageId(undefined)} className='text-[10.5px] text-amber-600 dark:text-amber-300 underline cursor-pointer'>
                          Lié à un échange (retirer)
                        </button>
                      )}
                    </div>
                    <input
                      type='text'
                      value={newPointTitle}
                      onChange={(e) => setNewPointTitle(e.target.value)}
                      placeholder='Intitulé du point à lever (ex. Justifier écart rappro.)'
                      className='w-full rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-3 py-1.5 text-xs text-[var(--cp-text-primary)] focus:outline-none focus:border-[var(--cp-accent-bg)]'
                    />
                    <textarea
                      rows={2}
                      value={newPointDesc}
                      onChange={(e) => setNewPointDesc(e.target.value)}
                      placeholder='Précisions / pièces justificatives attendues...'
                      className='w-full rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-3 py-1.5 text-xs text-[var(--cp-text-primary)] focus:outline-none focus:border-[var(--cp-accent-bg)] resize-none'
                    />
                    <div className='flex items-center gap-1.5'>
                      <select
                        value={newPointPriority}
                        onChange={(e) => setNewPointPriority(e.target.value as ReviewPointPriority)}
                        className='rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-2 py-1.5 text-xs text-[var(--cp-text-primary)] focus:outline-none'
                      >
                        <option value='critical'>Critique</option>
                        <option value='high'>Élevée</option>
                        <option value='medium'>Moyenne</option>
                        <option value='low'>Faible</option>
                      </select>
                      <input
                        type='text'
                        value={newPointAssignee}
                        onChange={(e) => setNewPointAssignee(e.target.value)}
                        placeholder='Responsable (optionnel)'
                        className='flex-1 min-w-0 rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-2.5 py-1.5 text-xs text-[var(--cp-text-primary)] focus:outline-none'
                      />
                      <button
                        type='submit'
                        disabled={!newPointTitle.trim() || submittingPoint}
                        className='inline-flex items-center gap-1 rounded-xl cp-accent-btn px-3 py-1.5 text-xs font-semibold disabled:opacity-45 cursor-pointer shrink-0'
                      >
                        {submittingPoint ? <Loader2 className='w-3.5 h-3.5 animate-spin' /> : <Plus className='w-3.5 h-3.5' />}
                        <span>Ajouter</span>
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className='p-3.5 border-t border-[var(--cp-border-subtle)] text-[11px] text-[var(--cp-text-muted)] text-center'>
                    Mode lecture seule : la saisie de points de revue est désactivée sur ce lien.
                  </div>
                )}
              </>
            )}
          </aside>
        )}
      </div>

      {voiceCallOpen && (
        <LiveVoiceCallPanel
          missionTitle={mission.title}
          shareToken={shareToken}
          displayName={authorName.trim() || 'Collaborateur'}
          autoJoin
          onClose={() => setVoiceCallOpen(false)}
        />
      )}
    </div>
  );
};

export default SharedMissionViewer;
