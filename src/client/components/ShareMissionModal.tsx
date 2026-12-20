import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  ExternalLink,
  Eye,
  Globe,
  Link2,
  Loader2,
  MessageSquare,
  Mic,
  PhoneCall,
  Plus,
  RefreshCw,
  RotateCcw,
  Send,
  Share2,
  ShieldCheck,
  Square,
  Trash2,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { getStoredToken, shareApi } from '../api';
import { formatVoiceDuration, useShareVoiceTools } from '../hooks/useShareVoiceTools';
import type {
  ClientUser,
  MissionReviewPoint,
  MissionShareComment,
  MissionShareParticipant,
  MissionShareSummary,
  ReviewPointPriority,
  ReviewPointStatus,
  StoredConversation,
  VoiceCallParticipant,
} from '../types';
import {
  buildMissionShareUrl,
  getSavedPublicShareBaseUrl,
  isAiStudioDevPreviewOrigin,
  savePublicShareBaseUrl,
} from '../utils/shareUrl';

export interface ShareMissionModalProps {
  isOpen: boolean;
  conversation: StoredConversation | null;
  user: ClientUser;
  isVoiceCallActive?: boolean;
  onStartVoiceCall?: (conversationId: string, title: string) => void;
  onClose: () => void;
  onShareStatusChange?: (conversationId: string, isActive: boolean) => void;
  onPreviewShare?: (shareToken: string) => void;
}

const PRIORITY_BADGE: Record<ReviewPointPriority, { label: string; cls: string }> = {
  critical: { label: 'Critique', cls: 'bg-red-500/15 text-red-600 dark:text-red-300 border-red-500/30' },
  high: { label: 'Élevée', cls: 'bg-orange-500/15 text-orange-600 dark:text-orange-300 border-orange-500/30' },
  medium: { label: 'Moyenne', cls: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30' },
  low: { label: 'Faible', cls: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30' },
};

const STATUS_BADGE: Record<ReviewPointStatus, { label: string; cls: string }> = {
  open: { label: 'À lever', cls: 'bg-red-500/10 text-red-600 dark:text-red-300 border-red-500/25' },
  in_progress: { label: 'En cours', cls: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25' },
  resolved: { label: 'Levé', cls: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30' },
};

export const ShareMissionModal: React.FC<ShareMissionModalProps> = ({
  isOpen,
  conversation,
  user,
  isVoiceCallActive = false,
  onStartVoiceCall,
  onClose,
  onShareStatusChange,
  onPreviewShare,
}) => {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [revoking, setRevoking] = useState(false);
  const [sendingComment, setSendingComment] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [share, setShare] = useState<MissionShareSummary | null>(null);
  const [comments, setComments] = useState<MissionShareComment[]>([]);
  const [reviewPoints, setReviewPoints] = useState<MissionReviewPoint[]>([]);
  const [participants, setParticipants] = useState<MissionShareParticipant[]>([]);
  const [voiceCallParticipants, setVoiceCallParticipants] = useState<VoiceCallParticipant[]>([]);
  const [activeTab, setActiveTab] = useState<'comments' | 'review_points'>('comments');

  const [titleInput, setTitleInput] = useState('');
  const [allowComments, setAllowComments] = useState(true);
  const [replyText, setReplyText] = useState('');
  const [copied, setCopied] = useState(false);
  const [streamConnected, setStreamConnected] = useState(false);

  // Optional custom public domain override (defaults to active window.location.origin)
  const isDevOrigin = useMemo(() => isAiStudioDevPreviewOrigin(), []);
  const [publicBaseUrl, setPublicBaseUrl] = useState<string>(() => getSavedPublicShareBaseUrl());
  const [baseUrlEditorOpen, setBaseUrlEditorOpen] = useState(false);
  const [baseUrlDraft, setBaseUrlDraft] = useState<string>(() => getSavedPublicShareBaseUrl());

  // Review point form state
  const [pointTitle, setPointTitle] = useState('');
  const [pointDesc, setPointDesc] = useState('');
  const [pointPriority, setPointPriority] = useState<ReviewPointPriority>('high');
  const [pointAssignee, setPointAssignee] = useState('');
  const [submittingPoint, setSubmittingPoint] = useState(false);
  const [resolutionDrafts, setResolutionDrafts] = useState<Record<string, string>>({});
  const [updatingPointId, setUpdatingPointId] = useState<string | null>(null);

  const eventSourceRef = useRef<EventSource | null>(null);
  const onShareStatusChangeRef = useRef(onShareStatusChange);
  onShareStatusChangeRef.current = onShareStatusChange;

  const voice = useShareVoiceTools();

  const conversationId = conversation?.id ?? null;
  const conversationName = conversation?.name ?? '';

  const shareUrl = useMemo(() => {
    if (!share?.shareToken) return '';
    return buildMissionShareUrl(share.shareToken, publicBaseUrl);
  }, [share?.shareToken, publicBaseUrl]);

  const openPointsCount = useMemo(() => reviewPoints.filter((p) => p.status !== 'resolved').length, [reviewPoints]);

  const loadShareState = useCallback(
    async (silent = false) => {
      if (!conversationId) return;
      if (!silent) {
        setLoading(true);
        setError(null);
      }
      try {
        const res = await shareApi.getConversationShare(conversationId);
        const nextShare = res.share;
        const nextComments = Array.isArray(res.comments) ? res.comments : [];
        const nextPoints = Array.isArray(res.reviewPoints) ? res.reviewPoints : [];
        const nextParticipants = Array.isArray(res.activeParticipants) ? res.activeParticipants : [];
        const nextVoiceParticipants = Array.isArray(res.voiceCallParticipants) ? res.voiceCallParticipants : [];
        setShare(nextShare);
        setComments(nextComments);
        setReviewPoints(nextPoints);
        setParticipants(nextParticipants);
        setVoiceCallParticipants(nextVoiceParticipants);
        if (!silent) {
          if (nextShare) {
            setTitleInput(nextShare.title || conversationName || 'Mission E-audit partagée');
            setAllowComments(nextShare.allowComments);
          } else {
            setTitleInput(conversationName || 'Mission E-audit partagée');
            setAllowComments(true);
          }
        }
        onShareStatusChangeRef.current?.(conversationId, Boolean(nextShare?.isActive));
      } catch (err) {
        if (!silent) {
          setError(err instanceof Error ? err.message : 'Impossible de charger les paramètres de partage.');
        }
      } finally {
        if (!silent) setLoading(false);
      }
    },
    [conversationId, conversationName]
  );

  const loadShareStateRef = useRef(loadShareState);
  loadShareStateRef.current = loadShareState;

  useEffect(() => {
    if (!isOpen || !conversationId) {
      setLoading(false);
      return;
    }
    setError(null);
    setTitleInput(conversationName || 'Mission E-audit partagée');
    void loadShareStateRef.current(false);
  }, [isOpen, conversationId]);

  // Real-time SSE listener for incoming collaborator comments, review points, and presence
  useEffect(() => {
    if (!isOpen || !conversationId || !share?.isActive) {
      setStreamConnected(false);
      return;
    }

    const authToken = getStoredToken();
    const qs = new URLSearchParams();
    if (authToken) qs.set('token', authToken);
    qs.set('clientId', `owner_${user.id}`);
    const streamUrl = `/api/conversations/${encodeURIComponent(conversationId)}/share/stream?${qs.toString()}`;
    let es: EventSource | null = null;
    try {
      es = new EventSource(streamUrl, { withCredentials: true });
      eventSourceRef.current = es;

      es.addEventListener('connected', (evt) => {
        setStreamConnected(true);
        try {
          const payload = JSON.parse((evt as MessageEvent).data) as {
            participants?: MissionShareParticipant[];
            voiceCallParticipants?: VoiceCallParticipant[];
          };
          if (Array.isArray(payload.participants)) setParticipants(payload.participants);
          if (Array.isArray(payload.voiceCallParticipants)) setVoiceCallParticipants(payload.voiceCallParticipants);
        } catch {
          // ignore
        }
      });

      es.addEventListener('presence:updated', (evt) => {
        try {
          const payload = JSON.parse((evt as MessageEvent).data) as { participants?: MissionShareParticipant[] };
          if (Array.isArray(payload.participants)) setParticipants(payload.participants);
        } catch {
          // ignore
        }
      });

      es.addEventListener('voice-call:updated', (evt) => {
        try {
          const payload = JSON.parse((evt as MessageEvent).data) as { participants?: VoiceCallParticipant[] };
          if (Array.isArray(payload.participants)) setVoiceCallParticipants(payload.participants);
        } catch {
          // ignore
        }
      });

      es.addEventListener('comment:created', (evt) => {
        try {
          const payload = JSON.parse((evt as MessageEvent).data) as { comment?: MissionShareComment };
          const incoming = payload.comment;
          if (!incoming) return;
          setComments((prev) => (prev.some((c) => c.id === incoming.id) ? prev : [...prev, incoming]));
        } catch {
          // ignore malformed event
        }
      });

      es.addEventListener('review-point:created', (evt) => {
        try {
          const payload = JSON.parse((evt as MessageEvent).data) as { reviewPoint?: MissionReviewPoint };
          const incoming = payload.reviewPoint;
          if (!incoming) return;
          setReviewPoints((prev) => (prev.some((p) => p.id === incoming.id) ? prev : [...prev, incoming]));
        } catch {
          // ignore
        }
      });

      es.addEventListener('review-point:updated', (evt) => {
        try {
          const payload = JSON.parse((evt as MessageEvent).data) as { reviewPoint?: MissionReviewPoint };
          const updated = payload.reviewPoint;
          if (!updated) return;
          setReviewPoints((prev) => (prev.some((p) => p.id === updated.id) ? prev.map((p) => (p.id === updated.id ? updated : p)) : [...prev, updated]));
        } catch {
          // ignore
        }
      });

      es.addEventListener('review-point:deleted', (evt) => {
        try {
          const payload = JSON.parse((evt as MessageEvent).data) as { pointId?: string };
          if (!payload.pointId) return;
          setReviewPoints((prev) => prev.filter((p) => p.id !== payload.pointId));
        } catch {
          // ignore
        }
      });

      es.addEventListener('share:revoked', () => {
        setShare(null);
        setComments([]);
        setReviewPoints([]);
        setParticipants([]);
        onShareStatusChangeRef.current?.(conversationId, false);
      });

      es.onerror = () => {
        setStreamConnected(false);
      };
    } catch {
      setStreamConnected(false);
    }

    const fallbackPoll = window.setInterval(() => {
      void loadShareStateRef.current(true);
    }, 10000);

    return () => {
      window.clearInterval(fallbackPoll);
      if (es) {
        es.close();
      }
      eventSourceRef.current = null;
      setStreamConnected(false);
    };
  }, [isOpen, conversationId, share?.isActive, user.id]);

  if (!isOpen || !conversation) return null;

  const handleActivateOrUpdate = async (rotateToken = false) => {
    setSaving(true);
    setError(null);
    try {
      const res = await shareApi.createOrUpdateConversationShare(conversation.id, {
        title: titleInput.trim() || conversation.name,
        allowComments,
        rotateToken,
      });
      setShare(res.share);
      setComments(Array.isArray(res.comments) ? res.comments : []);
      setReviewPoints(Array.isArray(res.reviewPoints) ? res.reviewPoints : []);
      if (Array.isArray(res.activeParticipants)) setParticipants(res.activeParticipants);
      if (Array.isArray(res.voiceCallParticipants)) setVoiceCallParticipants(res.voiceCallParticipants);
      onShareStatusChangeRef.current?.(conversation.id, true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de la création du lien de partage.');
    } finally {
      setSaving(false);
    }
  };

  const handleRevoke = async () => {
    setRevoking(true);
    setError(null);
    try {
      await shareApi.revokeConversationShare(conversation.id);
      setShare(null);
      setComments([]);
      setReviewPoints([]);
      setParticipants([]);
      setVoiceCallParticipants([]);
      onShareStatusChangeRef.current?.(conversation.id, false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Impossible de révoquer le partage.');
    } finally {
      setRevoking(false);
    }
  };

  const handleCopyUrl = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setError('Copie automatique refusée par le navigateur. Sélectionnez le lien manuellement.');
    }
  };

  const handleSavePublicBase = () => {
    const saved = savePublicShareBaseUrl(baseUrlDraft);
    setPublicBaseUrl(saved);
    setBaseUrlEditorOpen(false);
  };

  const handleOpenPreview = () => {
    if (!share?.shareToken) return;
    if (onPreviewShare) {
      onClose();
      onPreviewShare(share.shareToken);
    }
  };

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    const content = replyText.trim();
    if (!content || !share?.isActive) return;
    setSendingComment(true);
    setError(null);
    try {
      const res = await shareApi.postOwnerComment(conversation.id, { content });
      setComments((prev) => (prev.some((c) => c.id === res.comment.id) ? prev : [...prev, res.comment]));
      setReplyText('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de l’envoi de votre réponse.');
    } finally {
      setSendingComment(false);
    }
  };

  const handleSendOwnerVoiceNote = async () => {
    if (!share?.isActive) return;
    const note = await voice.stopRecording();
    if (!note) return;
    setSendingComment(true);
    setError(null);
    try {
      const caption = replyText.trim();
      const res = await shareApi.postOwnerComment(conversation.id, {
        content: caption || `Note vocale (${formatVoiceDuration(note.durationSec)})`,
        audioDataUrl: note.audioDataUrl,
        audioDurationSec: note.durationSec,
      });
      setComments((prev) => (prev.some((c) => c.id === res.comment.id) ? prev : [...prev, res.comment]));
      if (caption) setReplyText('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de l’envoi du message vocal.');
    } finally {
      setSendingComment(false);
    }
  };

  const handleCreateOwnerReviewPoint = async (e: React.FormEvent) => {
    e.preventDefault();
    const title = pointTitle.trim();
    if (!title || !share?.isActive) return;
    setSubmittingPoint(true);
    setError(null);
    try {
      const res = await shareApi.createOwnerReviewPoint(conversation.id, {
        title,
        description: pointDesc.trim(),
        priority: pointPriority,
        assigneeName: pointAssignee.trim() || undefined,
      });
      setReviewPoints((prev) => (prev.some((p) => p.id === res.reviewPoint.id) ? prev : [...prev, res.reviewPoint]));
      setPointTitle('');
      setPointDesc('');
      setPointAssignee('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de l’ajout du point de revue.');
    } finally {
      setSubmittingPoint(false);
    }
  };

  const handleUpdateOwnerReviewPoint = async (pt: MissionReviewPoint, nextStatus: ReviewPointStatus) => {
    setUpdatingPointId(pt.id);
    setError(null);
    try {
      const draftNote = resolutionDrafts[pt.id];
      const res = await shareApi.updateOwnerReviewPoint(conversation.id, pt.id, {
        status: nextStatus,
        resolutionNote: draftNote !== undefined ? draftNote : pt.resolutionNote,
      });
      setReviewPoints((prev) => prev.map((item) => (item.id === res.reviewPoint.id ? res.reviewPoint : item)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Impossible de mettre à jour ce point de revue.');
    } finally {
      setUpdatingPointId(null);
    }
  };

  const handleDeleteOwnerReviewPoint = async (pointId: string) => {
    setUpdatingPointId(pointId);
    setError(null);
    try {
      await shareApi.deleteOwnerReviewPoint(conversation.id, pointId);
      setReviewPoints((prev) => prev.filter((item) => item.id !== pointId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Impossible de supprimer ce point de revue.');
    } finally {
      setUpdatingPointId(null);
    }
  };

  const ownerDisplay = `${user.prenom || ''} ${user.nom || ''}`.trim() || user.username;

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-3 sm:p-5' role='dialog' aria-modal='true' aria-label='Partage collaboratif en direct'>
      <div className='w-full max-w-2xl max-h-[92vh] flex flex-col rounded-2xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] shadow-2xl overflow-hidden text-[var(--cp-text-primary)]'>
        {/* Header */}
        <div className='px-5 py-4 border-b border-[var(--cp-border-subtle)] flex items-center justify-between gap-3 bg-[var(--cp-canvas-bg)]/50 shrink-0'>
          <div className='flex items-center gap-2.5 min-w-0'>
            <div className='w-9 h-9 rounded-xl bg-[var(--cp-accent-soft-bg)] text-[var(--cp-accent-bg)] flex items-center justify-center shrink-0'>
              <Share2 className='w-4 h-4' />
            </div>
            <div className='min-w-0'>
              <div className='flex items-center gap-2'>
                <h2 className='text-sm sm:text-base font-semibold truncate'>Partage collaboratif multi-utilisateurs</h2>
                {share?.isActive && (
                  <span className='inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-300 shrink-0'>
                    <Users className='w-3 h-3' />
                    <span>{Math.max(1, participants.length)} connecté{participants.length > 1 ? 's' : ''}</span>
                  </span>
                )}
              </div>
              <p className='text-[11px] text-[var(--cp-text-muted)] truncate'>
                Mission : {conversation.name} · Propriétaire : {ownerDisplay}
              </p>
            </div>
          </div>

          <button type='button' onClick={onClose} className='p-1.5 rounded-lg text-[var(--cp-text-secondary)] hover:bg-[var(--cp-sidebar-hover)] hover:text-[var(--cp-text-primary)] cursor-pointer' aria-label='Fermer'>
            <X className='w-4 h-4' />
          </button>
        </div>

        {/* Body */}
        <div className='flex-1 overflow-y-auto p-5 space-y-5'>
          {(error || voice.voiceError) && (
            <div className='rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-600 dark:text-red-300'>
              {error || voice.voiceError}
            </div>
          )}

          {loading ? (
            <div className='py-12 flex flex-col items-center justify-center gap-2 text-xs text-[var(--cp-text-muted)]'>
              <Loader2 className='w-5 h-5 animate-spin text-[var(--cp-accent-bg)]' />
              <span>Chargement des paramètres de partage...</span>
            </div>
          ) : (
            <>
              {/* Configuration Form */}
              <div className='rounded-2xl border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)]/50 p-4 space-y-3.5'>
                <div>
                  <label className='block text-[11px] font-medium text-[var(--cp-text-secondary)] mb-1'>Titre affiché aux collaborateurs</label>
                  <input type='text' value={titleInput} onChange={(e) => setTitleInput(e.target.value)} placeholder='Ex. : Revue Audit Achats & Fournisseurs' className='w-full rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-3 py-2 text-xs text-[var(--cp-text-primary)] focus:outline-none focus:border-[var(--cp-accent-bg)]' />
                </div>

                <label className='flex items-center justify-between gap-3 rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-3.5 py-2.5 cursor-pointer'>
                  <div className='min-w-0'>
                    <div className='text-xs font-medium text-[var(--cp-text-primary)]'>Autoriser commentaires, notes vocales et points de revue</div>
                    <div className='text-[11px] text-[var(--cp-text-muted)]'>Plusieurs managers et clients peuvent se connecter en même temps, envoyer des messages vocaux et créer/lever des points de revue en direct.</div>
                  </div>
                  <input type='checkbox' checked={allowComments} onChange={(e) => setAllowComments(e.target.checked)} className='w-4 h-4 accent-[var(--cp-accent-bg)] shrink-0 cursor-pointer' />
                </label>

                <div className='flex flex-wrap items-center justify-between gap-2 pt-1'>
                  <span className='inline-flex items-center gap-1.5 text-[11px] text-[var(--cp-text-muted)]'>
                    <ShieldCheck className='w-3.5 h-3.5 text-emerald-600' />
                    <span>Multi-utilisateurs temps réel · Texte, vocal & points de revue</span>
                  </span>

                  <button type='button' disabled={saving} onClick={() => void handleActivateOrUpdate(false)} className='inline-flex items-center gap-1.5 rounded-xl cp-accent-btn px-4 py-2 text-xs font-semibold disabled:opacity-50 cursor-pointer'>
                    {saving ? <Loader2 className='w-3.5 h-3.5 animate-spin' /> : <Link2 className='w-3.5 h-3.5' />}
                    <span>{share?.isActive ? 'Mettre à jour les options' : 'Générer un lien de partage en direct'}</span>
                  </button>
                </div>
              </div>

              {/* Active Share Link Box */}
              {share?.isActive && (
                <div className='rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-4 space-y-3'>
                  <div className='flex flex-wrap items-center justify-between gap-2'>
                    <div className='flex items-center gap-2'>
                      <span className='w-2 h-2 rounded-full bg-emerald-500 animate-pulse' />
                      <span className='text-xs font-semibold text-emerald-700 dark:text-emerald-300'>Lien collaboratif actif {streamConnected ? '· Flux direct connecté' : ''}</span>
                    </div>

                    <div className='flex items-center gap-1.5'>
                      <button
                        type='button'
                        onClick={() => setBaseUrlEditorOpen((v) => !v)}
                        className='inline-flex items-center gap-1 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--cp-text-secondary)] hover:text-[var(--cp-text-primary)] cursor-pointer'
                        title='Configurer l’adresse publique utilisée dans le lien'
                      >
                        <Globe className='w-3 h-3' />
                        <span>Domaine</span>
                      </button>
                      <button type='button' disabled={saving} onClick={() => void handleActivateOrUpdate(true)} className='inline-flex items-center gap-1 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--cp-text-secondary)] hover:text-[var(--cp-text-primary)] cursor-pointer' title='Invalider l’ancien lien et en créer un nouveau'>
                        <RefreshCw className='w-3 h-3' />
                        <span>Régénérer</span>
                      </button>
                      <button type='button' disabled={revoking} onClick={() => void handleRevoke()} className='inline-flex items-center gap-1 rounded-lg border border-red-500/30 bg-red-500/10 px-2.5 py-1 text-[11px] font-medium text-red-600 dark:text-red-300 hover:bg-red-500/20 cursor-pointer' title='Couper immédiatement l’accès au lien'>
                        <Trash2 className='w-3 h-3' />
                        <span>Révoquer</span>
                      </button>
                    </div>
                  </div>

                  {isDevOrigin && (
                    <div className='rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-800 dark:text-amber-200 flex items-start gap-2'>
                      <AlertTriangle className='w-3.5 h-3.5 shrink-0 mt-0.5' />
                      <div className='space-y-0.5'>
                        <p className='font-semibold'>Mode aperçu développeur (privé à votre compte Google)</p>
                        <p className='opacity-90'>
                          Ce lien fonctionne immédiatement dans votre navigateur (et via « Aperçu »). L’environnement d’aperçu (<code className='font-mono'>ais-dev-…</code>) restant bloqué par Google (403) pour les personnes externes, publiez l’application puis créez/partagez le lien depuis votre URL publiée pour un accès ouvert à tout détenteur.
                        </p>
                      </div>
                    </div>
                  )}

                  {baseUrlEditorOpen && (
                    <div className='rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] p-3 space-y-2'>
                      <label className='block text-[11px] font-medium text-[var(--cp-text-secondary)]'>URL publique personnalisée (optionnel, par défaut l’adresse active)</label>
                      <div className='flex items-center gap-2'>
                        <input
                          type='url'
                          value={baseUrlDraft}
                          onChange={(e) => setBaseUrlDraft(e.target.value)}
                          placeholder='https://votre-app-publiee.run.app'
                          className='flex-1 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--cp-text-primary)] focus:outline-none focus:border-[var(--cp-accent-bg)]'
                        />
                        <button type='button' onClick={handleSavePublicBase} className='rounded-lg cp-accent-btn px-3 py-1.5 text-[11px] font-semibold cursor-pointer'>
                          Appliquer
                        </button>
                        <button
                          type='button'
                          onClick={() => {
                            savePublicShareBaseUrl('');
                            setPublicBaseUrl('');
                            setBaseUrlDraft('');
                            setBaseUrlEditorOpen(false);
                          }}
                          className='rounded-lg border border-[var(--cp-border-subtle)] px-2.5 py-1.5 text-[11px] hover:bg-[var(--cp-sidebar-hover)] cursor-pointer'
                        >
                          Réinitialiser
                        </button>
                      </div>
                    </div>
                  )}

                  <div className='flex flex-wrap items-center gap-2'>
                    <input type='text' readOnly value={shareUrl} onFocus={(e) => e.target.select()} className='flex-1 min-w-[180px] rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-3 py-2 font-mono text-[11px] text-[var(--cp-text-primary)] focus:outline-none' />
                    <button type='button' onClick={() => void handleCopyUrl()} className='inline-flex items-center gap-1.5 rounded-xl cp-accent-btn px-3.5 py-2 text-xs font-semibold cursor-pointer shrink-0'>
                      {copied ? <Check className='w-3.5 h-3.5' /> : <Copy className='w-3.5 h-3.5' />}
                      <span>{copied ? 'Copié' : 'Copier'}</span>
                    </button>
                    {onPreviewShare && (
                      <button type='button' onClick={handleOpenPreview} className='inline-flex items-center gap-1.5 rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-3 py-2 text-xs font-medium text-[var(--cp-text-primary)] hover:bg-[var(--cp-sidebar-hover)] cursor-pointer shrink-0' title='Ouvrir la vue collaborateur directement'>
                        <Eye className='w-3.5 h-3.5' />
                        <span>Aperçu</span>
                      </button>
                    )}
                    <a href={shareUrl} target='_blank' rel='noopener noreferrer' className='inline-flex items-center gap-1 rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-3 py-2 text-xs font-medium text-[var(--cp-text-primary)] hover:bg-[var(--cp-sidebar-hover)] shrink-0' title='Ouvrir la vue collaborateur dans un nouvel onglet'>
                      <ExternalLink className='w-3.5 h-3.5' />
                    </a>
                  </div>

                  {participants.length > 0 && (
                    <div className='flex items-center gap-1.5 flex-wrap text-[11px] text-[var(--cp-text-muted)]'>
                      <Users className='w-3.5 h-3.5 text-emerald-500 shrink-0' />
                      <span>En ligne :</span>
                      {participants.map((p) => (
                        <span key={p.clientId} className='rounded-md border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-1.5 py-0.5 text-[10.5px] text-[var(--cp-text-primary)]'>
                          {p.displayName}
                        </span>
                      ))}
                    </div>
                  )}

                  {onStartVoiceCall && (
                    <div className='rounded-xl border border-emerald-500/30 bg-[var(--cp-surface-bg)] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5'>
                      <div className='min-w-0'>
                        <div className='text-xs font-semibold text-[var(--cp-text-primary)] flex items-center gap-1.5'>
                          <PhoneCall className='w-3.5 h-3.5 text-emerald-500 shrink-0' />
                          <span>Appel vocal en direct (façon WhatsApp / Zoom)</span>
                        </div>
                        <p className='text-[11px] text-[var(--cp-text-muted)]'>
                          {voiceCallParticipants.length > 0
                            ? `${voiceCallParticipants.length} participant${voiceCallParticipants.length > 1 ? 's' : ''} en ligne : ${voiceCallParticipants.map((p) => p.displayName).join(', ')}`
                            : 'Parlez en audio temps réel avec tous les collaborateurs connectés au lien, même en fermant cette fenêtre.'}
                        </p>
                      </div>
                      <button
                        type='button'
                        onClick={() => {
                          onStartVoiceCall(conversation.id, share.title || conversation.name);
                          onClose();
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer shrink-0 transition-colors ${
                          isVoiceCallActive
                            ? 'bg-emerald-600/15 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                            : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                        }`}
                      >
                        <PhoneCall className='w-3.5 h-3.5' />
                        <span>
                          {isVoiceCallActive
                            ? 'Appel en cours'
                            : voiceCallParticipants.length > 0
                              ? `Rejoindre l’appel (${voiceCallParticipants.length})`
                              : 'Démarrer un appel vocal'}
                        </span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Live Collaboration Tabs: Chat & Vocal | Points de revue à lever */}
              {share?.isActive && (
                <div className='rounded-2xl border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)]/40 overflow-hidden'>
                  <div className='px-3 py-2 border-b border-[var(--cp-border-subtle)] flex items-center gap-2 bg-[var(--cp-surface-bg)]'>
                    <button
                      type='button'
                      onClick={() => setActiveTab('comments')}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${activeTab === 'comments' ? 'cp-accent-btn' : 'text-[var(--cp-text-secondary)] hover:bg-[var(--cp-sidebar-hover)]'}`}
                    >
                      <MessageSquare className='w-3.5 h-3.5' />
                      <span>Chat & Vocal ({comments.length})</span>
                    </button>
                    <button
                      type='button'
                      onClick={() => setActiveTab('review_points')}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${activeTab === 'review_points' ? 'cp-accent-btn' : 'text-[var(--cp-text-secondary)] hover:bg-[var(--cp-sidebar-hover)]'}`}
                    >
                      <ClipboardCheck className='w-3.5 h-3.5' />
                      <span>Points de revue à lever ({openPointsCount}/{reviewPoints.length})</span>
                    </button>
                  </div>

                  {activeTab === 'comments' ? (
                    <>
                      <div className='max-h-60 overflow-y-auto p-3.5 space-y-2.5'>
                        {comments.length === 0 ? (
                          <p className='text-xs text-[var(--cp-text-muted)] text-center py-4'>Aucun message ou note vocale pour le moment.</p>
                        ) : (
                          comments.map((comment) => {
                            const isOwner = comment.authorRole === 'owner';
                            const timeLabel = new Date(comment.createdAt).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
                            const isSpeaking = voice.speakingId === comment.id;
                            return (
                              <div key={comment.id} className={`rounded-xl border px-3 py-2 text-xs space-y-1.5 ${isOwner ? 'border-[var(--cp-accent-bg)]/40 bg-[var(--cp-accent-soft-bg)]/40 ml-6' : 'border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] mr-6'}`}>
                                <div className='flex items-center justify-between gap-2'>
                                  <span className='font-semibold text-[var(--cp-text-primary)]'>
                                    {comment.authorName}
                                    {isOwner ? ' (Propriétaire)' : ''}
                                  </span>
                                  <div className='flex items-center gap-1.5'>
                                    {!comment.audioDataUrl && comment.content && (
                                      <button
                                        type='button'
                                        onClick={() => voice.toggleSpeakText(comment.id, comment.content)}
                                        className='p-0.5 rounded hover:bg-[var(--cp-sidebar-hover)] text-[var(--cp-text-muted)] hover:text-[var(--cp-text-primary)] cursor-pointer'
                                        title={isSpeaking ? 'Arrêter la lecture' : 'Écouter'}
                                      >
                                        {isSpeaking ? <VolumeX className='w-3 h-3 text-[var(--cp-accent-bg)]' /> : <Volume2 className='w-3 h-3' />}
                                      </button>
                                    )}
                                    <span className='text-[10.5px] text-[var(--cp-text-muted)]'>{timeLabel}</span>
                                  </div>
                                </div>

                                {comment.audioDataUrl ? (
                                  <div className='space-y-1'>
                                    <div className='flex items-center gap-1.5 text-[11px] text-[var(--cp-text-secondary)]'>
                                      <Mic className='w-3 h-3 text-[var(--cp-accent-bg)]' />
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

                      <div className='p-3 border-t border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)]'>
                        {voice.isRecording ? (
                          <div className='rounded-xl border border-red-500/40 bg-red-500/10 px-3 py-2 flex items-center justify-between gap-2'>
                            <div className='flex items-center gap-2 text-xs font-medium text-red-600 dark:text-red-300'>
                              <span className='w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse' />
                              <span>Enregistrement vocal · {formatVoiceDuration(voice.recordingSec)}</span>
                            </div>
                            <div className='flex items-center gap-1.5'>
                              <button type='button' onClick={voice.cancelRecording} className='rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-2 py-1 text-[11px] font-medium cursor-pointer'>
                                Annuler
                              </button>
                              <button type='button' onClick={() => void handleSendOwnerVoiceNote()} disabled={sendingComment} className='inline-flex items-center gap-1 rounded-lg bg-red-600 hover:bg-red-700 text-white px-2.5 py-1 text-[11px] font-semibold cursor-pointer disabled:opacity-50'>
                                <Square className='w-3 h-3 fill-current' />
                                <span>Envoyer vocal</span>
                              </button>
                            </div>
                          </div>
                        ) : (
                          <form onSubmit={(e) => void handleSendReply(e)} className='flex items-center gap-2'>
                            <input type='text' value={replyText} onChange={(e) => setReplyText(e.target.value)} placeholder='Répondre en texte ou enregistrer une note vocale...' className='flex-1 rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] px-3 py-1.5 text-xs text-[var(--cp-text-primary)] focus:outline-none focus:border-[var(--cp-accent-bg)]' />
                            <button type='button' onClick={() => void voice.startRecording()} disabled={sendingComment} className='inline-flex items-center justify-center rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] hover:bg-[var(--cp-sidebar-hover)] p-2 cursor-pointer disabled:opacity-45' title='Enregistrer une note vocale'>
                              <Mic className='w-3.5 h-3.5 text-red-500' />
                            </button>
                            <button type='submit' disabled={!replyText.trim() || sendingComment} className='inline-flex items-center gap-1 rounded-xl cp-accent-btn px-3 py-1.5 text-xs font-semibold disabled:opacity-45 cursor-pointer'>
                              {sendingComment ? <Loader2 className='w-3.5 h-3.5 animate-spin' /> : <Send className='w-3.5 h-3.5' />}
                              <span>Envoyer</span>
                            </button>
                          </form>
                        )}
                      </div>
                    </>
                  ) : (
                    /* Points de revue à lever tab */
                    <>
                      <div className='max-h-64 overflow-y-auto p-3.5 space-y-2.5'>
                        {reviewPoints.length === 0 ? (
                          <p className='text-xs text-[var(--cp-text-muted)] text-center py-4'>Aucun point de revue à lever pour le moment.</p>
                        ) : (
                          reviewPoints.map((pt) => {
                            const prio = PRIORITY_BADGE[pt.priority] || PRIORITY_BADGE.medium;
                            const st = STATUS_BADGE[pt.status] || STATUS_BADGE.open;
                            const isBusy = updatingPointId === pt.id;
                            const noteVal = resolutionDrafts[pt.id] !== undefined ? resolutionDrafts[pt.id] : pt.resolutionNote || '';
                            return (
                              <div key={pt.id} className='rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] p-3 space-y-2 text-xs'>
                                <div className='flex items-start justify-between gap-2'>
                                  <div className='min-w-0'>
                                    <div className='flex items-center gap-1.5 flex-wrap mb-0.5'>
                                      <span className='font-mono text-[10.5px] font-bold text-[var(--cp-accent-bg)]'>{pt.code}</span>
                                      <span className={`px-1.5 py-0.5 rounded border text-[10px] font-semibold ${prio.cls}`}>{prio.label}</span>
                                      <span className={`px-1.5 py-0.5 rounded border text-[10px] font-semibold ${st.cls}`}>{st.label}</span>
                                    </div>
                                    <p className='font-semibold text-[var(--cp-text-primary)]'>{pt.title}</p>
                                  </div>
                                  <button type='button' disabled={isBusy} onClick={() => void handleDeleteOwnerReviewPoint(pt.id)} className='p-1 rounded-lg text-[var(--cp-text-muted)] hover:text-red-500 hover:bg-red-500/10 cursor-pointer' title='Supprimer ce point'>
                                    <Trash2 className='w-3.5 h-3.5' />
                                  </button>
                                </div>

                                {pt.description && <p className='text-[11.5px] text-[var(--cp-text-secondary)] whitespace-pre-wrap'>{pt.description}</p>}
                                <div className='text-[10.5px] text-[var(--cp-text-muted)]'>
                                  Émis par {pt.authorName}
                                  {pt.assigneeName ? ` · Assigné à ${pt.assigneeName}` : ''}
                                  {pt.resolvedBy ? ` · Levé par ${pt.resolvedBy}` : ''}
                                </div>

                                <div className='flex items-center gap-2 pt-1 border-t border-[var(--cp-border-subtle)]'>
                                  {pt.status !== 'resolved' && (
                                    <input
                                      type='text'
                                      value={noteVal}
                                      onChange={(e) => setResolutionDrafts((prev) => ({ ...prev, [pt.id]: e.target.value }))}
                                      placeholder='Justificatif / réponse de levée...'
                                      className='flex-1 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] px-2.5 py-1 text-[11px] focus:outline-none focus:border-[var(--cp-accent-bg)]'
                                    />
                                  )}
                                  {pt.status !== 'resolved' ? (
                                    <button type='button' disabled={isBusy} onClick={() => void handleUpdateOwnerReviewPoint(pt, 'resolved')} className='inline-flex items-center gap-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white px-2.5 py-1 text-[11px] font-semibold cursor-pointer shrink-0 disabled:opacity-50'>
                                      <CheckCircle2 className='w-3 h-3' />
                                      <span>Lever</span>
                                    </button>
                                  ) : (
                                    <button type='button' disabled={isBusy} onClick={() => void handleUpdateOwnerReviewPoint(pt, 'open')} className='inline-flex items-center gap-1 rounded-lg border border-[var(--cp-border-subtle)] px-2.5 py-1 text-[11px] font-medium hover:bg-[var(--cp-sidebar-hover)] cursor-pointer shrink-0 disabled:opacity-50'>
                                      <RotateCcw className='w-3 h-3' />
                                      <span>Réouvrir</span>
                                    </button>
                                  )}
                                </div>
                              </div>
                            );
                          })
                        )}
                      </div>

                      <form onSubmit={(e) => void handleCreateOwnerReviewPoint(e)} className='p-3 border-t border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] space-y-2'>
                        <input
                          type='text'
                          value={pointTitle}
                          onChange={(e) => setPointTitle(e.target.value)}
                          placeholder='Ajouter un point de revue à lever...'
                          className='w-full rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] px-3 py-1.5 text-xs focus:outline-none focus:border-[var(--cp-accent-bg)]'
                        />
                        <div className='flex items-center gap-2'>
                          <input
                            type='text'
                            value={pointDesc}
                            onChange={(e) => setPointDesc(e.target.value)}
                            placeholder='Détail / justificatif attendu (optionnel)'
                            className='flex-1 rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] px-2.5 py-1.5 text-xs focus:outline-none'
                          />
                          <select value={pointPriority} onChange={(e) => setPointPriority(e.target.value as ReviewPointPriority)} className='rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] px-2 py-1.5 text-xs focus:outline-none'>
                            <option value='critical'>Critique</option>
                            <option value='high'>Élevée</option>
                            <option value='medium'>Moyenne</option>
                            <option value='low'>Faible</option>
                          </select>
                          <input
                            type='text'
                            value={pointAssignee}
                            onChange={(e) => setPointAssignee(e.target.value)}
                            placeholder='Assigné'
                            className='w-28 rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] px-2 py-1.5 text-xs focus:outline-none'
                          />
                          <button type='submit' disabled={!pointTitle.trim() || submittingPoint} className='inline-flex items-center gap-1 rounded-xl cp-accent-btn px-3 py-1.5 text-xs font-semibold disabled:opacity-45 cursor-pointer shrink-0'>
                            {submittingPoint ? <Loader2 className='w-3.5 h-3.5 animate-spin' /> : <Plus className='w-3.5 h-3.5' />}
                            <span>Ajouter</span>
                          </button>
                        </div>
                      </form>
                    </>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShareMissionModal;
