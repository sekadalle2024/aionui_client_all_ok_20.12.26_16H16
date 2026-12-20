import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Code2,
  Copy,
  FilePlus2,
  FolderOpen,
  FolderTree,
  Loader2,
  MessageSquarePlus,
  Paperclip,
  Send,
  Sparkles,
  Target,
  Upload,
  Workflow,
  X,
} from 'lucide-react';
import {
  clientApi,
  commandModelerApi,
  type DynamicModelerSection,
  type RecommendedModelerDocument,
  type SavedChatDocumentSummary,
} from '../api';
import type { ClaraAttachmentPayload, ClientUser } from '../types';
import type { ClientIntegratedCommand } from '../types/clientWorkflow';
import type { ClientSessionConfig } from '../types/workflow';
import {
  buildTreeFromGeneratedCommand,
  generateCollaborativeReference,
  loadClientWorkflowsLocal,
  saveClientWorkflowsLocal,
} from '../utils/clientWorkflowEngine';
import type { DocumentSourceCategory, UploadedDocumentHistoryItem } from '../utils/documentHistory';
import { claraAttachmentService } from '../utils/claraAttachmentService';
import Case52AccordionRenderer, { type Case52AccordionPayload } from './Case52AccordionRenderer';
import DocumentPickerModal from './DocumentPickerModal';
import LogoShootingStar from './LogoShootingStar';
import OfficeFileIcon from './OfficeFileIcon';
import OnboardingSnapshotAccordion, {
  buildOnboardingContextSummary,
} from './OnboardingSnapshotAccordion';

export interface CommandModelerSession {
  id: string;
  softwareId?: string;
  logiciel: string;
  phase?: string;
  etape: string;
  normalCommand: string;
  attachedDocuments?: ClaraAttachmentPayload[];
}

export interface CommandModelerSlideChatProps {
  user: ClientUser;
  session: CommandModelerSession;
  isDark?: boolean;
  userSession?: ClientSessionConfig;
  documentHistory?: UploadedDocumentHistoryItem[];
  onDocumentsAddedToHistory?: (docs: ClaraAttachmentPayload[], category?: DocumentSourceCategory) => void;
  onRemoveFromDocumentHistory?: (key: string) => void;
  onForwardCase61ToChat?: (content: string, label: string, payloadJson?: Record<string, unknown>) => void;
  onReturnToChat: () => void;
  onOpenWorkflowBuilder?: () => void;
}

interface ModelerChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  modeledCommand?: string;
  changesSummary?: string[];
  createdAt: number;
}

interface Case61ResultState {
  rawContent: string;
  accordionData: Case52AccordionPayload;
  payloadJson?: Record<string, unknown>;
  caseName?: string;
  createdAt: number;
}

const QUICK_IMPROVEMENT_CHIPS = [
  'Ajoute une [Directive] adaptée à mon secteur',
  'Enrichis avec un [Modele] structuré et détaillé',
  'Passe [Nb de lignes] = 40 et ajoute [Extension] risques',
  'Adapte la commande aux documents de ma box',
];

function serializeSavedDocsForMcp(items: UploadedDocumentHistoryItem[]): SavedChatDocumentSummary[] {
  return items.slice(0, 20).map((item) => {
    const att = item.attachment;
    const sheetNames =
      att.sheets && typeof att.sheets === 'object' ? Object.keys(att.sheets) : [];
    return {
      key: item.key,
      name: att.name || att.filename || 'Document',
      type: att.type || 'document',
      size: att.size,
      uploadedAt: item.uploadedAt,
      category: item.category,
      extractedTextPreview: (att.extractedText || '').slice(0, 600),
      tableCount: att.tableCount,
      pageCount: att.pageCount,
      sheetNames,
    };
  });
}

function parseCase61AccordionPayload(
  rawContent: string,
  etapeFallback: string,
  logicielFallback: string
): Case52AccordionPayload {
  const prefix = '__CASE52_ACCORDION__';
  if (rawContent.startsWith(prefix)) {
    try {
      const parsed = JSON.parse(rawContent.slice(prefix.length)) as Partial<Case52AccordionPayload>;
      if (parsed && Array.isArray(parsed.sections) && parsed.sections.length > 0) {
        const normalizedSections = parsed.sections.map((sec, idx) => {
          const seq = idx + 1;
          const baseEtape = (sec.etapeName || sec.title || etapeFallback || `Étape ${seq}`)
            .replace(/^\d+\.\s*/, '')
            .trim();
          return {
            ...sec,
            index: seq,
            etapeName: baseEtape,
            title: `${seq}. ${baseEtape}`,
          };
        });
        return {
          title: parsed.title || `Modèle automatiseur de commandes (${normalizedSections.length} étape${normalizedSections.length > 1 ? 's' : ''})`,
          sections: normalizedSections,
        };
      }
    } catch {
      // Fallback to single-section wrapper below
    }
  }

  return {
    title: `Modèle automatiseur de commandes — ${logicielFallback} (1 étape)`,
    sections: [
      {
        index: 1,
        title: `1. ${etapeFallback || 'Étape modélisée'}`,
        etapeName: etapeFallback || 'Étape modélisée',
        commandeNo: 1,
        content: rawContent || 'Réponse vide reçue du Case 61.',
        format: rawContent.startsWith('__') ? 'special_widget' : 'markdown',
      },
    ],
  };
}

function getCategoryMeta(category: DynamicModelerSection['category']) {
  switch (category) {
    case 'objectifs':
      return { label: 'Objectifs', Icon: Target };
    case 'informations_processus':
      return { label: 'Processus', Icon: Workflow };
    case 'resultats_attendus':
      return { label: 'Résultats attendus', Icon: Sparkles };
    case 'documents':
      return { label: 'Documents', Icon: Paperclip };
    default:
      return { label: 'Complément', Icon: FolderOpen };
  }
}

export const CommandModelerSlideChat: React.FC<CommandModelerSlideChatProps> = ({
  user,
  session,
  isDark = false,
  userSession,
  documentHistory = [],
  onDocumentsAddedToHistory,
  onRemoveFromDocumentHistory,
  onForwardCase61ToChat,
  onReturnToChat,
  onOpenWorkflowBuilder,
}) => {
  const [messages, setMessages] = useState<ModelerChatMessage[]>([]);
  const [modeledCommand, setModeledCommand] = useState<string>(session.normalCommand);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [queuedRefCode, setQueuedRefCode] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Dynamic accordion sections generated by the agent
  const [dynamicSections, setDynamicSections] = useState<DynamicModelerSection[]>([]);
  const [openSectionIds, setOpenSectionIds] = useState<Record<string, boolean>>({});

  // MCP saved chat documents box integration
  const [attachedDocs, setAttachedDocs] = useState<ClaraAttachmentPayload[]>(session.attachedDocuments || []);
  const [recommendedDocs, setRecommendedDocs] = useState<RecommendedModelerDocument[]>([]);
  const [docPickerOpen, setDocPickerOpen] = useState(false);
  const [uploadingFiles, setUploadingFiles] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [docsPanelOpen, setDocsPanelOpen] = useState(true);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const pendingUploadCategoryRef = useRef<DocumentSourceCategory>('computer');

  // Case 61 execution state
  const [sendingCase61, setSendingCase61] = useState(false);
  const [case61Error, setCase61Error] = useState<string | null>(null);
  const [case61Result, setCase61Result] = useState<Case61ResultState | null>(null);
  const [showJsonPreview, setShowJsonPreview] = useState(false);
  const [forwardedFeedback, setForwardedFeedback] = useState(false);

  const pendingCmdIdRef = useRef<string>(`client_cmd_intel_${session.id}`);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const case61ResultRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const initializedSessionRef = useRef<string | null>(null);

  const onboardingContextText = useMemo(() => buildOnboardingContextSummary(user), [user]);
  const savedDocsForMcp = useMemo(() => serializeSavedDocsForMcp(documentHistory), [documentHistory]);

  const jsonPreviewPayload = useMemo(() => {
    const sectionsObj: Record<string, Record<string, string>> = {};
    for (const sec of dynamicSections) {
      const kv: Record<string, string> = {};
      for (const f of sec.fields) {
        kv[f.label || f.id] = f.value || '';
      }
      sectionsObj[sec.title] = kv;
    }
    return {
      user_message: 'Modele automatiseur de commandes',
      logiciel: session.logiciel,
      phase: session.phase || '',
      etape_de_mission: session.etape,
      commande_normal_origine: session.normalCommand,
      commande_modelisee: modeledCommand,
      sections_collectees: sectionsObj,
      documents_joints: attachedDocs.map((d) => ({ name: d.name, type: d.type, size: d.size || 0 })),
      documents_box_chat: savedDocsForMcp.map((d) => d.name),
    };
  }, [attachedDocs, dynamicSections, modeledCommand, savedDocsForMcp, session]);

  const queueCommandPendingValidation = useCallback(
    (nextCommandText: string) => {
      const cleanCmdText = (nextCommandText || session.normalCommand || '').trim();
      if (!cleanCmdText) return;

      const existingList = loadClientWorkflowsLocal(user.id);
      const targetId = pendingCmdIdRef.current;
      const idx = existingList.findIndex((c) => c.id === targetId);
      const phaseName = session.phase || 'Phase X';
      const etapeName = session.etape || 'Étape modélisée';
      const categoryName = session.logiciel ? `Modélisé · ${session.logiciel}` : 'Modélisation Intelligente';

      const newTree = buildTreeFromGeneratedCommand(
        {
          stepId: `intel_${session.softwareId || 'cmd'}`,
          title: etapeName,
          commandText: cleanCmdText,
          rationale: `Commande modélisée depuis ${session.logiciel} (${etapeName}) via le mode Intelligent.`,
          phase: phaseName,
        },
        phaseName,
        etapeName
      );

      const procMatch = cleanCmdText.match(/\[Processus\]\s*[:=]\s*([^\n]+)/i);
      const processus = procMatch?.[1]?.trim() || session.phase || 'Processus client';

      let nextList: ClientIntegratedCommand[];
      let refCode: string;

      if (idx >= 0) {
        const prev = existingList[idx];
        refCode = prev.referenceCode;
        const updatedItem: ClientIntegratedCommand = {
          ...prev,
          categoryName,
          activite: session.phase || prev.activite || '',
          etapeName,
          phaseName,
          nom: etapeName,
          processus,
          tree: newTree,
          updatedAt: Date.now(),
          applied: false,
          validationStatus: 'en_attente_validation',
          sourceMode: 'intelligent_modeler',
          sourceSoftwareId: session.softwareId,
          sourceSoftwareLabel: session.logiciel,
          sourceNormalCommand: session.normalCommand,
        };
        nextList = existingList.map((item, i) => (i === idx ? updatedItem : item));
      } else {
        const genRef = generateCollaborativeReference();
        refCode = genRef.reference;
        const createdItem: ClientIntegratedCommand = {
          id: targetId,
          sectionName: 'Modélisation client',
          subSectionName: 'Workflow client',
          categoryName,
          activite: session.phase || '',
          etapeName,
          phaseName,
          referenceCode: refCode,
          nom: etapeName,
          norme: `Mode Intelligent · ${session.logiciel}`,
          processus,
          tree: newTree,
          createdAt: genRef.dateHeure,
          updatedAt: Date.now(),
          applied: false,
          validationStatus: 'en_attente_validation',
          sourceMode: 'intelligent_modeler',
          sourceSoftwareId: session.softwareId,
          sourceSoftwareLabel: session.logiciel,
          sourceNormalCommand: session.normalCommand,
        };
        nextList = [createdItem, ...existingList];
      }

      setQueuedRefCode(refCode);
      saveClientWorkflowsLocal(user.id, nextList);
      void clientApi.saveCustomWorkflows(nextList).catch(() => undefined);
    },
    [session, user.id]
  );

  const applyReturnedSections = useCallback((nextSections?: DynamicModelerSection[]) => {
    if (!Array.isArray(nextSections) || nextSections.length === 0) return;
    setDynamicSections(nextSections);
    setOpenSectionIds((prev) => {
      if (Object.keys(prev).length > 0) {
        const merged = { ...prev };
        for (const sec of nextSections) {
          if (merged[sec.id] === undefined) {
            merged[sec.id] = Boolean(sec.defaultOpen);
          }
        }
        return merged;
      }
      const initial: Record<string, boolean> = {};
      nextSections.forEach((sec, idx) => {
        initial[sec.id] = sec.defaultOpen !== undefined ? sec.defaultOpen : idx < 2;
      });
      return initial;
    });
  }, []);

  // Reset & auto-send Normal command + MCP box snapshot on session start
  useEffect(() => {
    if (initializedSessionRef.current === session.id) return;
    initializedSessionRef.current = session.id;
    pendingCmdIdRef.current = `client_cmd_intel_${session.id}`;
    setModeledCommand(session.normalCommand);
    setAttachedDocs(session.attachedDocuments || []);
    setCase61Result(null);
    setCase61Error(null);

    const initialUserMsg: ModelerChatMessage = {
      id: `m_init_${Date.now()}`,
      role: 'user',
      content: `Voici la commande Normal de l'étape « ${session.etape} » (${session.logiciel}${session.phase ? ` · ${session.phase}` : ''}) à analyser et modéliser :\n\n${session.normalCommand}`,
      createdAt: Date.now(),
    };
    setMessages([initialUserMsg]);
    queueCommandPendingValidation(session.normalCommand);

    let cancelled = false;
    setSending(true);
    commandModelerApi
      .chat({
        normalCommand: session.normalCommand,
        currentModeledCommand: session.normalCommand,
        logiciel: session.logiciel,
        phase: session.phase,
        etape: session.etape,
        onboardingContext: onboardingContextText,
        message: `Analyse et modélise la commande Normal de l'étape « ${session.etape} » en générant les sections accordéons dynamiques (objectifs, informations disponibles sur le processus, résultats attendus) et en vérifiant les documents de la box du chat.`,
        history: [],
        savedChatDocuments: savedDocsForMcp,
        attachedDocuments: (session.attachedDocuments || []).map((d) => ({
          id: d.id,
          name: d.name,
          type: d.type,
          size: d.size,
          extractedText: (d.extractedText || '').slice(0, 800),
        })),
      })
      .then((res) => {
        if (cancelled) return;
        const nextCmd = (res.modeledCommand || session.normalCommand).trim();
        setModeledCommand(nextCmd);
        queueCommandPendingValidation(nextCmd);
        applyReturnedSections(res.dynamicSections);
        if (Array.isArray(res.recommendedDocuments)) {
          setRecommendedDocs(res.recommendedDocuments);
        }
        setMessages((prev) => [
          ...prev,
          {
            id: `m_bot_${Date.now()}`,
            role: 'assistant',
            content: res.reply,
            modeledCommand: nextCmd,
            changesSummary: res.changesSummary,
            createdAt: Date.now(),
          },
        ]);
      })
      .catch(() => {
        if (cancelled) return;
        setMessages((prev) => [
          ...prev,
          {
            id: `m_bot_err_${Date.now()}`,
            role: 'assistant',
            content: `J'ai chargé la commande Normal de « ${session.etape} » avec votre contexte onboarding. Complétez les sections dynamiques, sélectionnez vos documents dans « Documents importés » puis envoyez vers l'automatiseur (Case 61).`,
            modeledCommand: session.normalCommand,
            createdAt: Date.now(),
          },
        ]);
      })
      .finally(() => {
        if (!cancelled) setSending(false);
      });

    return () => {
      cancelled = true;
    };
  }, [applyReturnedSections, onboardingContextText, queueCommandPendingValidation, savedDocsForMcp, session]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, sending]);

  const handleFieldValueChange = (sectionId: string, fieldId: string, nextValue: string) => {
    setDynamicSections((prev) =>
      prev.map((sec) => {
        if (sec.id !== sectionId) return sec;
        return {
          ...sec,
          fields: sec.fields.map((f) => (f.id === fieldId ? { ...f, value: nextValue, prefilledFromOnboarding: false } : f)),
        };
      })
    );
  };

  const handleAttachDocs = (docs: ClaraAttachmentPayload[]) => {
    if (!docs || docs.length === 0) return;
    setAttachedDocs((prev) => {
      const next = [...prev];
      for (const doc of docs) {
        const exists = next.some((item) => (item.id && doc.id ? item.id === doc.id : item.name === doc.name && item.size === doc.size));
        if (!exists) next.push(doc);
      }
      return next;
    });
    if (onDocumentsAddedToHistory) {
      onDocumentsAddedToHistory(docs);
    }
  };

  const handleAttachRecommendedFromBox = (key?: string) => {
    if (!key) return;
    const hit = documentHistory.find((item) => item.key === key);
    if (!hit) return;
    handleAttachDocs([hit.attachment]);
  };

  const handleRemoveAttachedDoc = (idx: number) => {
    setAttachedDocs((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleOpenFilePicker = (category: DocumentSourceCategory = 'computer') => {
    pendingUploadCategoryRef.current = category;
    setDocPickerOpen(false);
    fileInputRef.current?.click();
  };

  const handlePickedFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (files.length === 0) return;
    const category = pendingUploadCategoryRef.current || 'computer';
    pendingUploadCategoryRef.current = 'computer';
    setUploadError(null);
    setUploadingFiles(true);
    try {
      const { attachments: extracted, errors } = await claraAttachmentService.processFileAttachments(files);
      if (extracted.length > 0) {
        handleAttachDocs(extracted);
        if (onDocumentsAddedToHistory) {
          onDocumentsAddedToHistory(extracted, category);
        }
      }
      if (errors.length > 0) {
        setUploadError(errors.join(' · '));
      }
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Impossible de lire les fichiers sélectionnés.');
    } finally {
      setUploadingFiles(false);
    }
  };

  const handleSendMessage = async (overrideText?: string) => {
    const text = (overrideText ?? input).trim();
    if (!text || sending) return;

    const userMsg: ModelerChatMessage = {
      id: `m_u_${Date.now()}`,
      role: 'user',
      content: text,
      createdAt: Date.now(),
    };
    const nextHistory = [...messages, userMsg].map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setMessages((prev) => [...prev, userMsg]);
    if (!overrideText) setInput('');
    setSending(true);

    try {
      const res = await commandModelerApi.chat({
        normalCommand: session.normalCommand,
        currentModeledCommand: modeledCommand,
        logiciel: session.logiciel,
        phase: session.phase,
        etape: session.etape,
        onboardingContext: onboardingContextText,
        message: text,
        history: nextHistory,
        dynamicSections,
        savedChatDocuments: savedDocsForMcp,
        attachedDocuments: attachedDocs.map((d) => ({
          id: d.id,
          name: d.name,
          type: d.type,
          size: d.size,
          extractedText: (d.extractedText || '').slice(0, 800),
        })),
      });

      const nextCmd = (res.modeledCommand || modeledCommand).trim();
      setModeledCommand(nextCmd);
      queueCommandPendingValidation(nextCmd);
      applyReturnedSections(res.dynamicSections);
      if (Array.isArray(res.recommendedDocuments)) {
        setRecommendedDocs(res.recommendedDocuments);
      }
      setMessages((prev) => [
        ...prev,
        {
          id: `m_a_${Date.now()}`,
          role: 'assistant',
          content: res.reply,
          modeledCommand: nextCmd,
          changesSummary: res.changesSummary,
          createdAt: Date.now(),
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `m_a_err_${Date.now()}`,
          role: 'assistant',
          content:
            err instanceof Error
              ? `Impossible de contacter l'agent Modélisateur (${err.message}). La version précédente reste enregistrée en attente de validation.`
              : 'Erreur réseau temporaire. La commande reste en attente de validation.',
          createdAt: Date.now(),
        },
      ]);
    } finally {
      setSending(false);
      window.setTimeout(() => textareaRef.current?.focus(), 40);
    }
  };

  const handleSendToCase61 = async () => {
    if (sendingCase61) return;
    setCase61Error(null);
    setSendingCase61(true);
    queueCommandPendingValidation(modeledCommand);
    try {
      const res = await commandModelerApi.sendToCase61({
        logiciel: session.logiciel,
        phase: session.phase,
        etape: session.etape,
        normalCommand: session.normalCommand,
        modeledCommand,
        onboardingContext: onboardingContextText,
        dynamicSections,
        attachedDocuments: attachedDocs,
        savedChatDocumentNames: savedDocsForMcp.map((d) => d.name),
      });

      if (!res.ok) {
        setCase61Error(res.error || "Le workflow n8n Case 61 n'a pas répondu correctement.");
        return;
      }

      const rawContent = res.content || '';
      const accordionData = parseCase61AccordionPayload(rawContent, session.etape, session.logiciel);
      setCase61Result({
        rawContent,
        accordionData,
        payloadJson: res.payloadJson,
        caseName: res.metadata?.caseName || 'Case 61',
        createdAt: Date.now(),
      });
      setMessages((prev) => [
        ...prev,
        {
          id: `m_c61_${Date.now()}`,
          role: 'assistant',
          content: `Les informations collectées (${dynamicSections.length} sections dynamiques et ${attachedDocs.length} document(s) joint(s)) ont été transmises en JSON à l'agent n8n **Modele automatiseur de commandes (Case 61)**. Le résultat s'affiche ci-dessous en menu accordéon (${accordionData.sections.length} étape${accordionData.sections.length > 1 ? 's' : ''}).`,
          createdAt: Date.now(),
        },
      ]);
      window.setTimeout(() => {
        case61ResultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } catch (err) {
      setCase61Error(
        err instanceof Error
          ? err.message
          : "Erreur réseau lors de l'envoi vers le Case 61 (Modele automatiseur de commandes)."
      );
    } finally {
      setSendingCase61(false);
    }
  };

  const handleCopyText = (key: string, text: string) => {
    void navigator.clipboard.writeText(text);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1500);
  };

  const isDocAttached = (docKey?: string, docName?: string) => {
    if (!docName && !docKey) return false;
    const matchHistory = docKey ? documentHistory.find((it) => it.key === docKey) : undefined;
    const targetName = (matchHistory?.attachment.name || docName || '').toLowerCase();
    return attachedDocs.some((d) => (d.name || '').toLowerCase() === targetName);
  };

  return (
    <div className='flex-1 flex flex-col min-h-0 overflow-hidden bg-[var(--cp-canvas-bg)]'>
      {/* Hidden File Input for direct upload from slide chat */}
      <input
        ref={fileInputRef}
        type='file'
        multiple
        accept='.pdf,.doc,.docx,.xls,.xlsx,.xlsm,.xlsb,.ods,.csv,.txt,.md,.json,.rtf,.pptx,.ppt'
        className='hidden'
        onChange={(e) => void handlePickedFiles(e)}
      />

      {/* Agent Banner + Return to Chat CTA */}
      <div className='px-4 sm:px-6 py-3 bg-[var(--cp-accent-bg)] text-[var(--cp-accent-text)] flex flex-wrap items-center justify-between gap-3 shrink-0'>
        <div className='flex items-center gap-3 min-w-0 flex-1'>
          <span className='w-8 h-8 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0'>
            <Sparkles className='w-4 h-4' />
          </span>
          <div className='min-w-0'>
            <div className='flex items-center gap-2 flex-wrap'>
              <span className='text-sm font-bold truncate'>Agent Modélisateur de commande</span>
              <span className='px-2 py-0.5 rounded-md bg-white/20 text-[10.5px] font-semibold whitespace-nowrap'>
                Mode Intelligent · MCP &amp; Case 61
              </span>
            </div>
            <div className='text-[11px] opacity-90 truncate'>
              {session.logiciel}
              {session.phase ? ` · ${session.phase}` : ''} → {session.etape}
            </div>
          </div>
        </div>

        <div className='flex items-center gap-2 flex-wrap shrink-0'>
          <span className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-400/20 border border-amber-200/40 text-[11px] font-semibold whitespace-nowrap'>
            <Clock className='w-3.5 h-3.5' />
            <span>
              En attente de validation{queuedRefCode ? ` (${queuedRefCode})` : ''}
            </span>
          </span>

          {onOpenWorkflowBuilder && (
            <button
              type='button'
              onClick={() => {
                queueCommandPendingValidation(modeledCommand);
                onOpenWorkflowBuilder();
              }}
              className='inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap'
              title='Ouvrir Workflow Command Builder pour valider cette commande'
            >
              <FolderTree className='w-3.5 h-3.5' />
              <span>Workflow Builder</span>
            </button>
          )}

          <button
            type='button'
            data-demo-id='btn-modeler-return-to-chat'
            onClick={() => {
              queueCommandPendingValidation(modeledCommand);
              onReturnToChat();
            }}
            className='inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white text-[#1e1b18] hover:bg-white/90 text-xs font-bold shadow-xs transition-colors cursor-pointer whitespace-nowrap'
          >
            <ArrowLeft className='w-3.5 h-3.5' />
            <span>Retourner dans le chat</span>
          </button>
        </div>
      </div>

      {/* Main Chat Conversation Body */}
      <div className='flex-1 overflow-y-auto px-4 sm:px-6 py-5'>
        <div className='mx-auto max-w-4xl space-y-5'>
          {/* 1. Snapshot Accordion of already-entered Onboarding information */}
          <OnboardingSnapshotAccordion
            user={user}
            attachedDocuments={attachedDocs}
          />

          {/* 2. Dynamic Accordion Sections created by the agent (Objectifs, Processus, Résultats attendus) */}
          {dynamicSections.length > 0 && (
            <section className='rounded-2xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] overflow-hidden shadow-2xs'>
              <div className='px-4 py-3 border-b border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)]/70 flex flex-wrap items-center justify-between gap-2'>
                <div className='flex items-center gap-2 min-w-0'>
                  <Sparkles className='w-4 h-4 text-[var(--cp-accent-bg)] shrink-0' />
                  <div className='min-w-0'>
                    <h3 className='text-xs sm:text-[13px] font-bold text-[var(--cp-text-primary)] truncate'>
                      Informations dynamiques à renseigner
                    </h3>
                    <p className='text-[11px] text-[var(--cp-text-muted)]'>
                      Sections adaptées à « {session.etape} » selon votre onboarding — complétez avant l’envoi au Case 61
                    </p>
                  </div>
                </div>
                <span className='px-2 py-0.5 rounded-md bg-[var(--cp-accent-soft-bg)] text-[var(--cp-accent-soft-text)] border border-[var(--cp-border-subtle)] text-[10.5px] font-semibold whitespace-nowrap'>
                  {dynamicSections.length} section{dynamicSections.length > 1 ? 's' : ''}
                </span>
              </div>

              <div className='divide-y divide-[var(--cp-border-subtle)]'>
                {dynamicSections.map((sec) => {
                  const isOpen = Boolean(openSectionIds[sec.id]);
                  const filledCount = sec.fields.filter((f) => f.value.trim().length > 0).length;
                  const { label: catLabel, Icon: CatIcon } = getCategoryMeta(sec.category);
                  return (
                    <div key={sec.id}>
                      <button
                        type='button'
                        onClick={() => setOpenSectionIds((prev) => ({ ...prev, [sec.id]: !isOpen }))}
                        className='w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-[var(--cp-sidebar-hover)]/60 transition-colors cursor-pointer'
                        aria-expanded={isOpen}
                      >
                        <div className='flex items-center gap-2.5 min-w-0 flex-1'>
                          {isOpen ? (
                            <ChevronDown className='w-4 h-4 text-[var(--cp-text-muted)] shrink-0' />
                          ) : (
                            <ChevronRight className='w-4 h-4 text-[var(--cp-text-muted)] shrink-0' />
                          )}
                          <CatIcon className='w-4 h-4 text-[var(--cp-accent-bg)] shrink-0' />
                          <div className='min-w-0'>
                            <div className='flex items-center gap-2 flex-wrap'>
                              <span className='text-xs sm:text-[13px] font-semibold text-[var(--cp-text-primary)]'>
                                {sec.title}
                              </span>
                              <span className='text-[10px] font-semibold uppercase tracking-wide text-[var(--cp-text-muted)]'>
                                {catLabel}
                              </span>
                            </div>
                            {sec.description && (
                              <div className='text-[11px] text-[var(--cp-text-muted)] truncate'>
                                {sec.description}
                              </div>
                            )}
                          </div>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10.5px] font-semibold shrink-0 whitespace-nowrap ${
                            filledCount === sec.fields.length && sec.fields.length > 0
                              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                              : 'bg-[var(--cp-canvas-bg)] text-[var(--cp-text-secondary)] border border-[var(--cp-border-subtle)]'
                          }`}
                        >
                          {filledCount}/{sec.fields.length}
                        </span>
                      </button>

                      {isOpen && (
                        <div className='px-4 pb-4 pt-2 bg-[var(--cp-canvas-bg)]/35 grid grid-cols-1 sm:grid-cols-2 gap-3.5'>
                          {sec.fields.map((field) => (
                            <div
                              key={field.id}
                              className={field.type === 'textarea' ? 'sm:col-span-2 space-y-1.5' : 'space-y-1.5'}
                            >
                              <div className='flex items-center justify-between gap-2'>
                                <label
                                  htmlFor={`dyn_${sec.id}_${field.id}`}
                                  className='text-[11.5px] font-semibold text-[var(--cp-text-primary)]'
                                >
                                  {field.label}
                                </label>
                                {field.prefilledFromOnboarding && (
                                  <span className='text-[10px] font-medium text-[var(--cp-accent-bg)] shrink-0'>
                                    Pré-rempli onboarding
                                  </span>
                                )}
                              </div>
                              {field.type === 'textarea' ? (
                                <textarea
                                  id={`dyn_${sec.id}_${field.id}`}
                                  rows={2}
                                  value={field.value}
                                  onChange={(e) => handleFieldValueChange(sec.id, field.id, e.target.value)}
                                  placeholder={field.placeholder || 'Renseignez ce champ…'}
                                  className='w-full rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-3 py-2 text-xs text-[var(--cp-text-primary)] placeholder:text-[var(--cp-text-muted)] focus:outline-none focus:border-[var(--cp-accent-bg)] resize-y'
                                />
                              ) : field.type === 'select' && Array.isArray(field.options) && field.options.length > 0 ? (
                                <select
                                  id={`dyn_${sec.id}_${field.id}`}
                                  value={field.value}
                                  onChange={(e) => handleFieldValueChange(sec.id, field.id, e.target.value)}
                                  className='w-full rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-3 py-2 text-xs text-[var(--cp-text-primary)] focus:outline-none focus:border-[var(--cp-accent-bg)]'
                                >
                                  {field.options.map((opt) => (
                                    <option key={opt} value={opt}>
                                      {opt}
                                    </option>
                                  ))}
                                </select>
                              ) : (
                                <input
                                  id={`dyn_${sec.id}_${field.id}`}
                                  type='text'
                                  value={field.value}
                                  onChange={(e) => handleFieldValueChange(sec.id, field.id, e.target.value)}
                                  placeholder={field.placeholder || 'Renseignez ce champ…'}
                                  className='w-full rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-3 py-2 text-xs text-[var(--cp-text-primary)] placeholder:text-[var(--cp-text-muted)] focus:outline-none focus:border-[var(--cp-accent-bg)]'
                                />
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* 3. MCP Saved Chat Documents Box ("Documents importés" — DocumentPickerModal) */}
          <section className='rounded-2xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] overflow-hidden shadow-2xs'>
            <button
              type='button'
              onClick={() => setDocsPanelOpen((v) => !v)}
              className='w-full px-4 py-3 border-b border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)]/70 flex flex-wrap items-center justify-between gap-2 text-left cursor-pointer'
            >
              <div className='flex items-center gap-2 min-w-0'>
                {docsPanelOpen ? (
                  <ChevronDown className='w-4 h-4 text-[var(--cp-text-muted)] shrink-0' />
                ) : (
                  <ChevronRight className='w-4 h-4 text-[var(--cp-text-muted)] shrink-0' />
                )}
                <Paperclip className='w-4 h-4 text-[var(--cp-accent-bg)] shrink-0' />
                <span className='text-xs sm:text-[13px] font-bold text-[var(--cp-text-primary)] truncate'>
                  Documents pour la tâche · Box MCP « Documents importés »
                </span>
              </div>
              <div className='flex items-center gap-2 shrink-0'>
                <span className='px-2 py-0.5 rounded-md bg-[var(--cp-surface-bg)] border border-[var(--cp-border-subtle)] text-[10.5px] font-medium text-[var(--cp-text-secondary)]'>
                  Box : {documentHistory.length}/20
                </span>
                <span className='px-2 py-0.5 rounded-md bg-[var(--cp-accent-soft-bg)] text-[var(--cp-accent-soft-text)] border border-[var(--cp-border-subtle)] text-[10.5px] font-semibold'>
                  Joints : {attachedDocs.length}
                </span>
              </div>
            </button>

            {docsPanelOpen && (
              <div className='p-4 space-y-3.5'>
                <div className='flex flex-wrap items-center gap-2'>
                  <button
                    type='button'
                    onClick={() => setDocPickerOpen(true)}
                    className='inline-flex items-center gap-1.5 rounded-xl cp-accent-btn px-3 py-1.5 text-xs font-semibold cursor-pointer'
                  >
                    <FolderOpen className='w-3.5 h-3.5' />
                    <span>Choisir dans Documents importés ({documentHistory.length})</span>
                  </button>
                  <button
                    type='button'
                    disabled={uploadingFiles}
                    onClick={() => handleOpenFilePicker('computer')}
                    className='inline-flex items-center gap-1.5 rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] hover:bg-[var(--cp-sidebar-hover)] px-3 py-1.5 text-xs font-semibold text-[var(--cp-text-primary)] cursor-pointer disabled:opacity-50'
                  >
                    {uploadingFiles ? <Loader2 className='w-3.5 h-3.5 animate-spin' /> : <Upload className='w-3.5 h-3.5' />}
                    <span>Importer depuis l’ordinateur</span>
                  </button>
                </div>

                {uploadError && (
                  <div className='rounded-xl border border-red-500/35 bg-red-500/10 px-3 py-2 text-[11.5px] text-red-700 dark:text-red-300'>
                    {uploadError}
                  </div>
                )}

                {attachedDocs.length > 0 && (
                  <div className='space-y-1.5'>
                    <div className='text-[11px] font-semibold text-[var(--cp-text-muted)]'>
                      Documents joints à envoyer au Case 61
                    </div>
                    <div className='flex flex-wrap gap-2'>
                      {attachedDocs.map((doc, idx) => (
                        <div
                          key={`${doc.id || doc.name}_${idx}`}
                          className='inline-flex items-center gap-1.5 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] px-2.5 py-1 text-[11.5px] text-[var(--cp-text-primary)] max-w-[260px]'
                        >
                          <OfficeFileIcon fileName={doc.name} fileType={doc.type} size={14} />
                          <span className='truncate'>{doc.name}</span>
                          <button
                            type='button'
                            onClick={() => handleRemoveAttachedDoc(idx)}
                            className='p-0.5 rounded hover:bg-[var(--cp-sidebar-hover)] text-[var(--cp-text-muted)] hover:text-[var(--cp-text-primary)] cursor-pointer'
                            title='Retirer'
                          >
                            <X className='w-3 h-3' />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {recommendedDocs.length > 0 && (
                  <div className='space-y-1.5'>
                    <div className='text-[11px] font-semibold text-[var(--cp-text-muted)]'>
                      Suggestions de documents identifiés par l’agent MCP
                    </div>
                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-2'>
                      {recommendedDocs.map((rec, idx) => {
                        const alreadyAdded = isDocAttached(rec.key, rec.name);
                        return (
                          <div
                            key={`${rec.key || rec.name}_${idx}`}
                            className='rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)]/60 px-3 py-2 flex items-start justify-between gap-2'
                          >
                            <div className='min-w-0'>
                              <div className='flex items-center gap-1.5 flex-wrap'>
                                <span className='text-[11.5px] font-semibold text-[var(--cp-text-primary)] truncate'>
                                  {rec.name}
                                </span>
                                <span
                                  className={`px-1.5 py-0.5 rounded text-[9.5px] font-semibold shrink-0 ${
                                    rec.matchedInBox
                                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                      : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                                  }`}
                                >
                                  {rec.matchedInBox ? 'Présent dans la box' : 'À importer'}
                                </span>
                              </div>
                              <p className='text-[10.5px] text-[var(--cp-text-muted)] mt-0.5 leading-snug'>
                                {rec.reason}
                              </p>
                            </div>
                            {rec.matchedInBox && rec.key && (
                              <button
                                type='button'
                                disabled={alreadyAdded}
                                onClick={() => handleAttachRecommendedFromBox(rec.key)}
                                className='shrink-0 inline-flex items-center gap-1 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] hover:bg-[var(--cp-sidebar-hover)] px-2 py-1 text-[10.5px] font-semibold text-[var(--cp-text-primary)] cursor-pointer disabled:opacity-55'
                              >
                                {alreadyAdded ? <Check className='w-3 h-3 text-emerald-600' /> : <FilePlus2 className='w-3 h-3' />}
                                <span>{alreadyAdded ? 'Joint' : 'Joindre'}</span>
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>

          {/* 4. Case 61 Action Bar — Send collected JSON to "Modele automatiseur de commandes" */}
          <section className='rounded-2xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] p-4 shadow-2xs space-y-3'>
            <div className='flex flex-wrap items-center justify-between gap-3'>
              <div className='min-w-0 flex-1'>
                <div className='flex items-center gap-2 flex-wrap'>
                  <Sparkles className='w-4 h-4 text-[var(--cp-accent-bg)]' />
                  <h3 className='text-xs sm:text-[13px] font-bold text-[var(--cp-text-primary)]'>
                    Envoyer vers « Modele automatiseur de commandes » (Case 61)
                  </h3>
                </div>
                <p className='text-[11px] text-[var(--cp-text-muted)] mt-0.5'>
                  Transmet en JSON vos sections dynamiques, la commande modélisée et les documents sélectionnés au workflow n8n Case 61. Les livrables reçus s’afficheront en menu accordéon séquentiel.
                </p>
              </div>
              <div className='flex items-center gap-2 shrink-0 flex-wrap'>
                <button
                  type='button'
                  onClick={() => setShowJsonPreview((v) => !v)}
                  className='inline-flex items-center gap-1.5 rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] hover:bg-[var(--cp-sidebar-hover)] px-3 py-2 text-xs font-semibold text-[var(--cp-text-primary)] cursor-pointer'
                >
                  <Code2 className='w-3.5 h-3.5' />
                  <span>{showJsonPreview ? 'Masquer JSON' : 'Aperçu JSON'}</span>
                </button>
                <button
                  type='button'
                  data-demo-id='btn-send-case61'
                  disabled={sendingCase61}
                  onClick={() => void handleSendToCase61()}
                  className='inline-flex items-center gap-1.5 rounded-xl cp-accent-btn px-4 py-2 text-xs font-bold shadow-xs cursor-pointer disabled:opacity-55 whitespace-nowrap'
                >
                  {sendingCase61 ? (
                    <>
                      <Loader2 className='w-3.5 h-3.5 animate-spin' />
                      <span>Exécution Case 61…</span>
                    </>
                  ) : (
                    <>
                      <Send className='w-3.5 h-3.5' />
                      <span>Envoyer à l’automatiseur (Case 61)</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {showJsonPreview && (
              <pre className='rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] p-3 font-mono text-[11px] text-[var(--cp-text-primary)] overflow-x-auto max-h-60 whitespace-pre-wrap'>
                {JSON.stringify(jsonPreviewPayload, null, 2)}
              </pre>
            )}

            {case61Error && (
              <div className='rounded-xl border border-red-500/35 bg-red-500/10 px-3 py-2 text-xs text-red-700 dark:text-red-300'>
                {case61Error}
              </div>
            )}
          </section>

          {/* 5. Case 61 Accordion Response (identical Case 50 / Case 52 multi-deliverable accordion) */}
          {case61Result && (
            <section
              ref={case61ResultRef}
              className='rounded-2xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] p-4 shadow-2xs space-y-3'
            >
              <div className='flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--cp-border-subtle)]'>
                <div className='flex items-center gap-2 min-w-0'>
                  <Sparkles className='w-4 h-4 text-[var(--cp-accent-bg)] shrink-0' />
                  <span className='text-xs sm:text-[13px] font-bold text-[var(--cp-text-primary)] truncate'>
                    Résultat {case61Result.caseName || 'Case 61'} — Affichage accordéon par étape
                  </span>
                </div>
                <div className='flex items-center gap-2 shrink-0'>
                  {onForwardCase61ToChat && (
                    <button
                      type='button'
                      onClick={() => {
                        onForwardCase61ToChat(
                          case61Result.rawContent,
                          `${session.logiciel} · ${session.etape}`,
                          case61Result.payloadJson
                        );
                        setForwardedFeedback(true);
                        window.setTimeout(() => setForwardedFeedback(false), 1800);
                      }}
                      className='inline-flex items-center gap-1.5 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] hover:bg-[var(--cp-sidebar-hover)] px-2.5 py-1 text-[11px] font-semibold text-[var(--cp-text-primary)] cursor-pointer'
                    >
                      {forwardedFeedback ? (
                        <>
                          <Check className='w-3.5 h-3.5 text-emerald-600' />
                          <span>Envoyé au chat</span>
                        </>
                      ) : (
                        <>
                          <MessageSquarePlus className='w-3.5 h-3.5' />
                          <span>Afficher dans le chat principal</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>

              <Case52AccordionRenderer
                data={case61Result.accordionData}
                isDark={isDark}
                messageId={`case61_${case61Result.createdAt}`}
                userSession={userSession}
              />
            </section>
          )}

          {/* 6. Conversation Thread with Modélisateur de commande */}
          <div className='space-y-4 pt-1'>
            {messages.map((msg) => {
              if (msg.role === 'user') {
                return (
                  <div key={msg.id} className='flex justify-end'>
                    <div
                      className='rounded-2xl rounded-tr-sm border px-4 py-3 text-xs sm:text-[13px] whitespace-pre-wrap max-w-2xl leading-relaxed'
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

              return (
                <div key={msg.id} className='flex items-start gap-3'>
                  <LogoShootingStar size='sm' className='mt-0.5 shrink-0' />
                  <div className='min-w-0 flex-1 space-y-2.5 max-w-3xl'>
                    <div className='rounded-2xl rounded-tl-sm border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-4 py-3 text-xs sm:text-[13px] text-[var(--cp-text-primary)] whitespace-pre-wrap leading-relaxed shadow-2xs'>
                      <div className='flex items-center gap-2 mb-1.5 text-[11px] font-semibold text-[var(--cp-accent-bg)]'>
                        <span>Modélisateur de commande</span>
                        {msg.changesSummary && msg.changesSummary.length > 0 && (
                          <span className='text-[var(--cp-text-muted)] font-normal truncate'>
                            · {msg.changesSummary.join(' · ')}
                          </span>
                        )}
                      </div>
                      {msg.content}
                    </div>

                    {msg.modeledCommand && (
                      <div className='rounded-2xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] overflow-hidden shadow-2xs'>
                        <div className='flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-b border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)]/60'>
                          <div className='flex items-center gap-2 text-[11px] font-semibold text-[var(--cp-text-primary)]'>
                            <Sparkles className='w-3.5 h-3.5 text-[var(--cp-accent-bg)]' />
                            <span>Commande modélisée</span>
                            <span className='rounded-md bg-amber-500/15 border border-amber-500/35 px-2 py-0.5 text-[10px] text-amber-700 dark:text-amber-300'>
                              En attente de validation dans Workflow Builder
                            </span>
                          </div>
                          <button
                            type='button'
                            onClick={() => handleCopyText(msg.id, msg.modeledCommand || '')}
                            className='inline-flex items-center gap-1 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] hover:bg-[var(--cp-sidebar-hover)] px-2.5 py-1 text-[11px] font-medium text-[var(--cp-text-primary)] cursor-pointer'
                          >
                            {copiedKey === msg.id ? (
                              <>
                                <Check className='w-3 h-3 text-emerald-600' />
                                <span>Copié</span>
                              </>
                            ) : (
                              <>
                                <Copy className='w-3 h-3' />
                                <span>Copier</span>
                              </>
                            )}
                          </button>
                        </div>
                        <pre className='px-4 py-3 font-mono text-[11.5px] leading-relaxed text-[var(--cp-text-primary)] whitespace-pre-wrap overflow-x-auto'>
                          {msg.modeledCommand}
                        </pre>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {sending && (
              <div className='flex items-start gap-3'>
                <LogoShootingStar size='sm' className='mt-0.5 shrink-0' />
                <div className='inline-flex items-center gap-2.5 rounded-2xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-4 py-2.5 text-xs text-[var(--cp-text-secondary)]'>
                  <Loader2 className='w-4 h-4 animate-spin text-[var(--cp-accent-bg)]' />
                  <span>Analyse onboarding, MCP box &amp; modélisation en cours…</span>
                </div>
              </div>
            )}

            <div ref={scrollEndRef} />
          </div>
        </div>
      </div>

      {/* Bottom Chat Composer + Suggestions */}
      <div className='shrink-0 border-t border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-4 sm:px-6 py-3'>
        <div className='mx-auto max-w-4xl space-y-2.5'>
          <div className='flex items-center gap-1.5 overflow-x-auto pb-0.5'>
            {QUICK_IMPROVEMENT_CHIPS.map((chip) => (
              <button
                key={chip}
                type='button'
                disabled={sending}
                onClick={() => void handleSendMessage(chip)}
                className='shrink-0 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] hover:bg-[var(--cp-sidebar-hover)] px-2.5 py-1 text-[11px] font-medium text-[var(--cp-text-secondary)] hover:text-[var(--cp-text-primary)] transition-colors cursor-pointer disabled:opacity-45'
              >
                {chip}
              </button>
            ))}
          </div>

          <div className='flex items-end gap-2 rounded-2xl border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] p-2'>
            <button
              type='button'
              onClick={() => setDocPickerOpen(true)}
              className='p-2 rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] hover:bg-[var(--cp-sidebar-hover)] text-[var(--cp-text-secondary)] hover:text-[var(--cp-text-primary)] cursor-pointer shrink-0'
              title='Ouvrir la box Documents importés (MCP)'
            >
              <Paperclip className='w-4 h-4' />
            </button>
            <textarea
              ref={textareaRef}
              rows={2}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  void handleSendMessage();
                }
              }}
              placeholder='Échangez avec le Modélisateur (objectifs, processus, documents, format attendu)...'
              className='flex-1 resize-none bg-transparent px-2 py-1 text-xs sm:text-[13px] text-[var(--cp-text-primary)] placeholder:text-[var(--cp-text-muted)] focus:outline-none'
            />
            <button
              type='button'
              disabled={!input.trim() || sending}
              onClick={() => void handleSendMessage()}
              className='inline-flex items-center gap-1.5 rounded-xl cp-accent-btn px-3.5 py-2 text-xs font-semibold disabled:opacity-45 cursor-pointer shrink-0 whitespace-nowrap'
            >
              <Send className='w-3.5 h-3.5' />
              <span>Envoyer</span>
            </button>
          </div>
        </div>
      </div>

      {/* Exact same Documents importés Modal used in chat (serveur_5c3a6cca.png) */}
      <DocumentPickerModal
        open={docPickerOpen}
        history={documentHistory}
        currentAttachments={attachedDocs}
        onClose={() => setDocPickerOpen(false)}
        onTriggerUploadFromComputer={() => handleOpenFilePicker('computer')}
        onTriggerUploadWorkflowService={() => handleOpenFilePicker('workflow_service')}
        onTriggerUploadWorkflowIntelligent={() => handleOpenFilePicker('workflow_intelligent')}
        onAttachSelected={handleAttachDocs}
        onRemoveFromHistory={(key) => onRemoveFromDocumentHistory?.(key)}
      />
    </div>
  );
};

export default CommandModelerSlideChat;
