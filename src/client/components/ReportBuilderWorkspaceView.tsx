import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  FileText,
  FolderTree,
  GitBranch,
  Layers,
  ListTree,
  Maximize2,
  MessageSquare,
  Minimize2,
  Radio,
  Shield,
  Sliders,
  Workflow,
} from 'lucide-react';
import { agentApi } from '../api';
import { DEFAULT_ONBOARDING_ROUTING_CONFIG } from '../data/onboardingRouting';
import ManualPipelineAccordionTree from '../features/report-tree/components/ManualPipelineAccordionTree';
import {
  AUDIT_FRAP_LIBRARY,
  AUDIT_FRAP_REPORT_PRESET,
  AUDIT_MANUAL_PIPELINE_GROUPS,
  DASHBOARD_LIBRARY,
  DASHBOARD_REPORT_PRESET,
} from '../features/report-tree/defaultPresets';
import ReportTreeBuilder, {
  type ReportChapterNavItem,
  type ReportModelerSnapshotData,
  type ReportTreeMutationRequest,
} from '../features/report-tree/ReportTreeBuilder';
import { allNodes } from '../features/report-tree/treeOps';
import type { ManualPipelineTreeItem, ReportPanelKey } from '../features/report-tree/types';
import type { ClientUser } from '../types';
import type {
  AgentChatExpansionLevel,
  AgentMcpUiAction,
  AgentSettingsConfig,
  AgentWorkspaceMessage,
  ClientIntegratedCommand,
  ReportModelerContextSnapshot,
  SequentialNodeExecutionResult,
  SequentialWorkflowDefinition,
  SequentialWorkflowNode,
} from '../types/clientWorkflow';
import type { ClientSessionConfig } from '../types/workflow';
import {
  AGENT_MESSAGES_SYNC_EVENT,
  appendMessageAndSync,
  executeAgentMcpUiAction,
  extractAccordionsFromUiActions,
  sendSharedAgentWorkspaceChat,
  syncAgentMessagesAcrossViews,
  type AgentMessagesSyncPayload,
} from '../utils/agentMcpDispatcher';
import {
  createInitialAgentMessages,
  loadAgentChatMessages,
  loadAgentSettings,
  saveAgentSettings,
  stripMarkdownForSpeech,
} from '../utils/agentWorkspaceEngine';
import { loadClientWorkflowsLocal, nextWorkflowNodeId } from '../utils/clientWorkflowEngine';
import {
  buildTreeFromRawCommandText,
  createNodeFromCommandUser,
  summarizeExecutionResultForContext,
} from '../utils/sequentialWorkflowEngine';
import { getPreintegratedCommandUsers } from './DemarrerMenu';
import type { CacPanelKey } from '../types/cacReport';
import CacReportModelerView, { type CacModelerContextData } from './CacReportModelerView';
import ReportModelerAgentSlides from './ReportModelerAgentSlides';
import SequentialWorkflowBuilderView, {
  type SequentialAutomationRequest,
  type SequentialSnapshotData,
} from './SequentialWorkflowBuilderView';

export type ReportWorkspaceMode = 'dashboard' | 'audit' | 'cac';
export type AuditReportSubMode = 'doc' | 'slides';

export interface ReportBuilderWorkspaceViewProps {
  user: ClientUser;
  isDark: boolean;
  userSession?: ClientSessionConfig;
  mode: ReportWorkspaceMode;
  auditSubMode: AuditReportSubMode;
  onChangeMode: (mode: ReportWorkspaceMode, subMode?: AuditReportSubMode) => void;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void | Promise<void>;
  onBackToChat: () => void;
  onOpenAdmin?: () => void;
  onOpenCommandIntegration?: () => void;
}

const REPORT_PANEL_LABELS: Array<{ id: ReportPanelKey; label: string }> = [
  { id: 'A', label: 'Composants (A)' },
  { id: 'B', label: 'Commentaires (B)' },
  { id: 'P', label: 'Aperçu en direct (P)' },
  { id: 'C', label: 'Couverture (C)' },
  { id: 'S', label: 'Sommaire (S)' },
  { id: 'E', label: 'Export JSON (E)' },
];

const CAC_PANEL_LABELS: Array<{ id: CacPanelKey; label: string }> = [
  { id: 'A', label: 'Recommandations (A)' },
  { id: 'B', label: 'Cabinet et client (B)' },
  { id: 'M', label: 'Plan du rapport (M)' },
  { id: 'D', label: 'Détail de la sélection (D)' },
  { id: 'P', label: 'Aperçu du rapport (P)' },
  { id: 'E', label: 'Synthèse et export (E)' },
];

export const ReportBuilderWorkspaceView: React.FC<ReportBuilderWorkspaceViewProps> = ({
  user,
  isDark,
  userSession,
  mode,
  auditSubMode,
  onChangeMode,
  isFullscreen,
  onToggleFullscreen,
  onBackToChat,
  onOpenAdmin,
  onOpenCommandIntegration,
}) => {
  const [navMenuOpen, setNavMenuOpen] = useState(false);
  const [sectionMenuOpen, setSectionMenuOpen] = useState(false);
  const [manualSlideOpen, setManualSlideOpen] = useState(true);
  const [chapters, setChapters] = useState<ReportChapterNavItem[]>([]);
  const [panelStates, setPanelStates] = useState<Record<ReportPanelKey, boolean>>({
    A: false,
    B: true,
    P: false,
    C: true,
    S: true,
    E: true,
  });

  // Modeler Agent slide states
  const [chatLevel, setChatLevel] = useState<AgentChatExpansionLevel>('single');
  const [activeDoubleLeafEntryId, setActiveDoubleLeafEntryId] = useState<string | null>(null);
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [agentSettings, setAgentSettings] = useState<AgentSettingsConfig>(() =>
    loadAgentSettings(user.id, 'modeler', DEFAULT_ONBOARDING_ROUTING_CONFIG)
  );
  const [messages, setMessages] = useState<AgentWorkspaceMessage[]>(() =>
    loadAgentChatMessages(user.id, 'modeler')
  );
  const [serverGeminiConfigured, setServerGeminiConfigured] = useState<boolean | undefined>(undefined);
  const [isSendingAgent, setIsSendingAgent] = useState(false);
  const [isSavingSettings, setIsSavingSettings] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);

  // Live workspace state snapshots for MCP grounding
  const [docSnapshot, setDocSnapshot] = useState<ReportModelerSnapshotData | null>(null);
  const [seqSnapshot, setSeqSnapshot] = useState<SequentialSnapshotData | null>(null);
  const [cacSnapshot, setCacSnapshot] = useState<CacModelerContextData | null>(null);
  const [cacPanels, setCacPanels] = useState<Record<CacPanelKey, boolean>>({
    M: false,
    A: true,
    B: true,
    D: false,
    P: false,
    E: true,
  });

  // Dispatch channels toward ReportTreeBuilder, CacReportModelerView & SequentialWorkflowBuilderView
  const [requestedDocAction, setRequestedDocAction] = useState<{
    nonce: number;
    type: 'focus_node' | 'toggle_panel' | 'open_panel';
    nodeId?: string;
    panelId?: ReportPanelKey;
  } | null>(null);

  const [requestedCacAction, setRequestedCacAction] = useState<{
    nonce: number;
    type: 'open_panel' | 'toggle_panel' | 'focus_node';
    panelId?: CacPanelKey;
    nodeId?: string;
  } | null>(null);

  const [externalTreeMutation, setExternalTreeMutation] = useState<ReportTreeMutationRequest | null>(null);
  const [pendingTreeMutation, setPendingTreeMutation] = useState<ReportTreeMutationRequest | null>(null);

  const [externalAppendPayload, setExternalAppendPayload] = useState<{
    nonce: number;
    chapterTitle?: string;
    nodes: Array<{ title: string; text: string; ref?: string }>;
  } | null>(null);

  const [externalSlideInsertReq, setExternalSlideInsertReq] = useState<{
    nonce: number;
    nodes: SequentialWorkflowNode[];
  } | null>(null);

  const [externalSlideAutomation, setExternalSlideAutomation] = useState<SequentialAutomationRequest | null>(null);
  const [pendingSlideAutomation, setPendingSlideAutomation] = useState<SequentialAutomationRequest | null>(null);

  const [integratedCommands] = useState<ClientIntegratedCommand[]>(() => loadClientWorkflowsLocal(user.id));

  const navMenuRef = useRef<HTMLDivElement | null>(null);
  const sectionMenuRef = useRef<HTMLDivElement | null>(null);
  const horizontalTrackRef = useRef<HTMLDivElement | null>(null);

  // Hydrate Modeler Agent settings & messages on mount or user change
  useEffect(() => {
    const localSettings = loadAgentSettings(user.id, 'modeler', DEFAULT_ONBOARDING_ROUTING_CONFIG);
    setAgentSettings(localSettings);
    setMessages(loadAgentChatMessages(user.id, 'modeler'));

    let cancelled = false;
    agentApi
      .getSettings('modeler')
      .then((res) => {
        if (cancelled || !res.success) return;
        setServerGeminiConfigured(res.serverGeminiConfigured);
        if (res.settings) {
          const merged: AgentSettingsConfig = {
            ...localSettings,
            ...res.settings,
            systemPrompt: res.settings.systemPrompt || localSettings.systemPrompt,
          };
          setAgentSettings(merged);
          saveAgentSettings(user.id, 'modeler', merged);
        }
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
    };
  }, [user.id]);

  // Listen to cross-view chat message sync events
  useEffect(() => {
    const onSync = (ev: Event) => {
      const detail = (ev as CustomEvent<AgentMessagesSyncPayload>).detail;
      if (detail && detail.userId === user.id && detail.mode === 'modeler') {
        setMessages(detail.messages);
      }
    };
    window.addEventListener(AGENT_MESSAGES_SYNC_EVENT, onSync);
    return () => window.removeEventListener(AGENT_MESSAGES_SYNC_EVENT, onSync);
  }, [user.id]);

  // Flush queued mutations/automations once target view mounts
  useEffect(() => {
    if (pendingTreeMutation && (mode === 'dashboard' || (mode === 'audit' && auditSubMode === 'doc'))) {
      const req = pendingTreeMutation;
      setPendingTreeMutation(null);
      const timer = window.setTimeout(() => {
        setExternalTreeMutation({ ...req, nonce: Date.now() + Math.random() });
      }, 60);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [auditSubMode, mode, pendingTreeMutation]);

  useEffect(() => {
    if (pendingSlideAutomation && mode === 'audit' && auditSubMode === 'slides') {
      const req = pendingSlideAutomation;
      setPendingSlideAutomation(null);
      const timer = window.setTimeout(() => {
        setExternalSlideAutomation({ ...req, nonce: Date.now() + Math.random() });
      }, 60);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [auditSubMode, mode, pendingSlideAutomation]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (navMenuOpen && navMenuRef.current && !navMenuRef.current.contains(target)) {
        setNavMenuOpen(false);
      }
      if (sectionMenuOpen && sectionMenuRef.current && !sectionMenuRef.current.contains(target)) {
        setSectionMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setNavMenuOpen(false);
        setSectionMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [navMenuOpen, sectionMenuOpen]);

  const handleChaptersChange = useCallback(
    (nextChapters: ReportChapterNavItem[], nextPanels: Record<ReportPanelKey, boolean>) => {
      setChapters(nextChapters);
      setPanelStates(nextPanels);
    },
    []
  );

  // Horizontal scroll helpers for slide navigation bar & extremities
  const scrollSlideIntoView = useCallback((slideId: string) => {
    window.requestAnimationFrame(() => {
      const container = horizontalTrackRef.current;
      if (!container) return;
      const target = container.querySelector<HTMLElement>(`[data-report-slide-id="${slideId}"]`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });
  }, []);

  const scrollTrackBy = useCallback((deltaPx: number) => {
    const el = horizontalTrackRef.current;
    if (!el) return;
    el.scrollBy({ left: deltaPx, behavior: 'smooth' });
  }, []);

  const scrollToExtremity = useCallback((edge: 'start' | 'end') => {
    const el = horizontalTrackRef.current;
    if (!el) return;
    el.scrollTo({ left: edge === 'start' ? 0 : el.scrollWidth, behavior: 'smooth' });
  }, []);

  // Build seed sequential workflow for Audit FRAP (01 Frap -> 02 Synthèse des Frap -> 03 Rapport provisoire)
  const createAuditFrapSeedWorkflow = useCallback((): SequentialWorkflowDefinition => {
    const presets = getPreintegratedCommandUsers();
    const frapPreset = presets.find((p) => p.logicielId === 'e-audit-pro' && p.label.toLowerCase() === 'frap');
    const synthesePreset = presets.find(
      (p) => p.logicielId === 'e-audit-pro' && p.label.toLowerCase().includes('synthèse des frap')
    );
    const rapportProvPreset = presets.find(
      (p) => p.logicielId === 'e-audit-pro' && p.label.toLowerCase().includes('rapport provisoire')
    );

    const nodes: SequentialWorkflowNode[] = [];
    if (frapPreset) {
      nodes.push(createNodeFromCommandUser(frapPreset));
    } else {
      const cmd = `[Command] = /Frap\n[Processus] = Elaboration des rapprochement bancaires\n[Assertion] = validité, formalisation`;
      nodes.push({
        id: nextWorkflowNodeId('seq_frap'),
        name: 'Frap',
        sourceKind: 'command_user',
        mode: 'normal',
        softwareId: 'e-audit-pro',
        categoryLabel: 'E-audit pro › Phase de conclusion',
        referenceCode: 'FRAP',
        commandText: cmd,
        tree: buildTreeFromRawCommandText('Frap', 'Phase de conclusion', cmd, false),
        enabled: true,
        waitPreviousContext: true,
      });
    }

    if (synthesePreset) {
      nodes.push(createNodeFromCommandUser(synthesePreset));
    }
    if (rapportProvPreset) {
      nodes.push(createNodeFromCommandUser(rapportProvPreset));
    }

    const now = new Date();
    const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}`;
    return {
      id: 'seq_wf_audit_frap_default',
      sectionName: 'Modélisation client',
      subSectionName: 'Workflow séquentiel',
      nom: 'Rapport Audit · FRAP & Synthèse',
      description: 'Chaîne séquentielle dédiée aux nodes FRAP et au modélisateur de rapport d’audit.',
      referenceCode: `FRAP-${stamp}`,
      codeAlpha: 'FRAP',
      codeNumerique: '01',
      dateHeure: stamp,
      nodes,
      createdAt: stamp,
      updatedAt: Date.now(),
      applied: true,
      validationStatus: 'valide',
    };
  }, []);

  const toSequentialNode = useCallback((item: ManualPipelineTreeItem): SequentialWorkflowNode => {
    const cmdText =
      item.commandText ||
      `[Command] = /Modeliseur_Rapport\n[Bloc] = ${item.label}\n[Ref] = ${item.ref || item.id}\n[Contenu] = ${item.defaultText || item.description}`;
    return {
      id: nextWorkflowNodeId('seq_mp'),
      name: item.label,
      sourceKind: item.kind === 'frap_command' ? 'command_user' : 'command_builder',
      mode: 'normal',
      softwareId: 'e-audit-pro',
      categoryLabel:
        item.kind === 'frap_command' ? 'Pipeline manuel · FRAP' : 'Pipeline manuel · Modélisateur rapport',
      referenceCode: item.ref || 'RAPP',
      commandText: cmdText,
      tree: buildTreeFromRawCommandText(item.label, 'Rapport Audit & FRAP', cmdText, false),
      enabled: true,
      waitPreviousContext: true,
    };
  }, []);

  const handleInjectSingleToSlides = useCallback(
    (item: ManualPipelineTreeItem) => {
      setExternalSlideInsertReq({
        nonce: Date.now() + Math.random(),
        nodes: [toSequentialNode(item)],
      });
    },
    [toSequentialNode]
  );

  const handleInjectManyToSlides = useCallback(
    (items: ManualPipelineTreeItem[]) => {
      if (items.length === 0) return;
      setExternalSlideInsertReq({
        nonce: Date.now() + Math.random(),
        nodes: items.map(toSequentialNode),
      });
    },
    [toSequentialNode]
  );

  const handleTransferResultsToDoc = useCallback(
    (payload: { workflowName: string; results: SequentialNodeExecutionResult[] }) => {
      const docNodes = payload.results.map((r) => ({
        title: r.label,
        ref: r.mode ? `FRAP-${r.mode.toUpperCase()}` : 'FRAP',
        text: summarizeExecutionResultForContext(r.content) || r.content || 'Résultat généré',
      }));
      setExternalAppendPayload({
        nonce: Date.now() + Math.random(),
        chapterTitle: `${payload.workflowName} · Constats exécutés`,
        nodes: docNodes,
      });
      onChangeMode('audit', 'doc');
    },
    [onChangeMode]
  );

  // Build rich ReportModelerContextSnapshot sent to /api/agent/workspace-chat & Live WS
  const modelerContextSnapshot = useMemo<ReportModelerContextSnapshot>(() => {
    if (mode === 'cac') {
      return {
        workspaceMode: 'cac',
        presetId: 'rapport-cac',
        presetTitle: 'Modélisateur de rapport du commissaire aux comptes',
        selectedNodeId: cacSnapshot?.selectedId || null,
        ...(cacSnapshot
          ? {
              cacSummary: {
                cabinetNom: cacSnapshot.cabinetNom,
                clientNom: cacSnapshot.clientNom,
                exercice: cacSnapshot.exercice,
                opinion: cacSnapshot.opinion,
                seuilMontant: cacSnapshot.seuilMontant,
                unadjustedImpact: cacSnapshot.unadjustedImpact,
                includedSectionsCount: cacSnapshot.includedSectionsCount,
                ccCount: cacSnapshot.ccCount,
                cicCount: cacSnapshot.cicCount,
                warningsCount: cacSnapshot.warningsCount,
              },
            }
          : {}),
      };
    }
    const activeLib = mode === 'dashboard' ? DASHBOARD_LIBRARY : AUDIT_FRAP_LIBRARY;
    const flatNodesList = docSnapshot ? allNodes(docSnapshot.tree).slice(0, 45) : [];
    return {
      workspaceMode: mode,
      ...(mode === 'audit' ? { auditSubMode } : {}),
      presetId: docSnapshot?.presetId || (mode === 'dashboard' ? 'dashboard' : 'audit-frap'),
      presetTitle: docSnapshot?.presetTitle || (mode === 'dashboard' ? 'Modélisateur Dashboard' : 'Modélisateur Rapport d’Audit'),
      selectedNodeId: docSnapshot?.selectedNodeId || null,
      ...(docSnapshot
        ? {
            coverSummary: {
              titre: docSnapshot.cover.titre,
              sous: docSnapshot.cover.sous,
              entite: docSnapshot.cover.entite,
              ligne: docSnapshot.cover.ligne,
              conf: docSnapshot.cover.conf,
              statutRow: docSnapshot.cover.rows.find((r) => r[0].toLowerCase().includes('statut'))?.[1],
              fiche: docSnapshot.cover.opts.fiche,
              sommaire: docSnapshot.cover.opts.sommaire,
            },
            stats: docSnapshot.stats,
            nodes: flatNodesList.map((n) => ({
              id: n.id,
              type: n.type,
              numero: docSnapshot.numbering.get(n.id),
              title: n.title,
              ref: n.ref,
              textPreview: n.text ? n.text.slice(0, 120) : undefined,
              childrenCount: n.children?.length || 0,
            })),
          }
        : {}),
      libraryItems: activeLib.map((l) => ({
        ref: l.ref,
        kind: l.kind,
        title: l.title,
        tag: l.tag,
      })),
      manualPipelineItems: AUDIT_MANUAL_PIPELINE_GROUPS.flatMap((g) =>
        g.items.map((it) => ({
          id: it.id,
          label: it.label,
          kind: it.kind,
          ref: it.ref,
        }))
      ),
      ...(seqSnapshot
        ? {
            sequentialState: {
              activeWorkflowId: seqSnapshot.activeWorkflowId,
              activeWorkflowName: seqSnapshot.activeWorkflowName,
              isExecuting: seqSnapshot.isExecuting,
              selectedNodeId: seqSnapshot.selectedNodeId,
              nodes: seqSnapshot.nodes.map((n) => ({
                id: n.id,
                name: n.name,
                sourceKind: n.sourceKind,
                mode: n.mode,
                referenceCode: n.referenceCode,
                enabled: n.enabled,
                commandPreview: n.commandText ? n.commandText.slice(0, 140) : undefined,
              })),
              completedCount: seqSnapshot.completedCount,
              hasExecutionResults: seqSnapshot.hasExecutionResults,
            },
          }
        : {}),
    };
  }, [auditSubMode, cacSnapshot, docSnapshot, mode, seqSnapshot]);

  const liveVoiceContextText = useMemo(() => {
    const parts = [
      `Page active : ${
        mode === 'dashboard'
          ? 'Rapport Dashboard'
          : mode === 'cac'
            ? 'Rapport CAC (Commissaire aux comptes)'
            : auditSubMode === 'doc'
              ? 'Rapport Audit (Doc FRAP)'
              : 'Rapport Audit (Slides FRAP)'
      }`,
    ];
    if (mode === 'cac' && cacSnapshot) {
      parts.push(`Cabinet : ${cacSnapshot.cabinetNom} | Client : ${cacSnapshot.clientNom} (${cacSnapshot.exercice})`);
      parts.push(
        `Opinion : ${cacSnapshot.opinion === 'avec' ? 'Avec réserve (ISA 705)' : 'Sans réserve'} | ${cacSnapshot.ccCount} recos CC, ${cacSnapshot.cicCount} FRAP CIC`
      );
    } else if (docSnapshot) {
      parts.push(`Couverture : ${docSnapshot.cover.titre}`);
      parts.push(
        `Arbre : ${docSnapshot.stats.chapters} chapitres, ${docSnapshot.stats.groups} groupes, ${docSnapshot.stats.components} composants, ${docSnapshot.stats.comments} commentaires`
      );
    }
    if (mode === 'audit' && seqSnapshot) {
      parts.push(
        `Pipeline séquentiel FRAP : ${seqSnapshot.activeWorkflowName} (${seqSnapshot.nodes.length} nodes, ${seqSnapshot.completedCount} exécutés)`
      );
    }
    return parts.join('\n');
  }, [auditSubMode, cacSnapshot, docSnapshot, mode, seqSnapshot]);

  // Execute MCP UI actions returned by chat/voice Modeler Agent
  const handleModelerUiAction = useCallback(
    (act: AgentMcpUiAction) => {
      if (act.kind === 'report_tree_mutate') {
        const req: ReportTreeMutationRequest = {
          nonce: Date.now() + Math.random(),
          action: act,
        };
        if (mode === 'audit' && auditSubMode === 'slides') {
          setPendingTreeMutation(req);
          onChangeMode('audit', 'doc');
        } else {
          setExternalTreeMutation(req);
          if (act.panelId && (act.operation === 'open_panel' || act.operation === 'toggle_panel')) {
            scrollSlideIntoView(act.panelId);
          } else {
            scrollSlideIntoView('structure');
          }
        }
        return;
      }

      if (act.kind === 'report_slides_action') {
        if (act.operation === 'switch_workspace_mode') {
          onChangeMode(act.targetWorkspaceMode || mode, act.targetAuditSubMode);
          return;
        }
        if (act.operation === 'focus_slide' && act.slideTarget) {
          if (act.slideTarget === 'agent_chat') {
            setChatLevel((lvl) => (lvl === 'retracted' ? 'single' : lvl));
            scrollSlideIntoView('agent_chat');
            return;
          }
          if (act.slideTarget === 'agent_voice') {
            setVoiceOpen(true);
            scrollSlideIntoView('agent_voice');
            return;
          }
          if (act.slideTarget === 'agent_settings') {
            setSettingsOpen(true);
            scrollSlideIntoView('agent_settings');
            return;
          }
          if (act.slideTarget === 'manual') {
            if (mode !== 'audit' || auditSubMode !== 'slides') {
              onChangeMode('audit', 'slides');
            }
            setManualSlideOpen(true);
            scrollSlideIntoView('manual');
            return;
          }
        }

        const req: SequentialAutomationRequest = {
          nonce: Date.now() + Math.random(),
          action: act,
        };
        if (mode !== 'audit' || auditSubMode !== 'slides') {
          if (act.operation === 'transfer_results_to_doc') {
            setExternalSlideAutomation(req);
          } else {
            setPendingSlideAutomation(req);
            onChangeMode('audit', 'slides');
          }
        } else {
          setExternalSlideAutomation(req);
          if (act.slideTarget) {
            window.setTimeout(() => scrollSlideIntoView(act.slideTarget!), 80);
          }
        }
        return;
      }

      if (act.kind === 'navigate_app_page' || act.kind === 'click_page_button') {
        executeAgentMcpUiAction(act, { mode: 'modeler', openGlobalDrawerOnNav: false });
      }
    },
    [auditSubMode, mode, onChangeMode, scrollSlideIntoView]
  );

  const handleSendAgentMessage = useCallback(
    async (text: string, source: 'chat' | 'voice' = 'chat'): Promise<string> => {
      const clean = text.trim();
      if (!clean) return '';

      const userMsg: AgentWorkspaceMessage = {
        id: `msg_u_mod_${Date.now()}`,
        role: 'user',
        content: clean,
        createdAt: Date.now(),
        source,
      };
      const withUser = appendMessageAndSync(user.id, 'modeler', userMsg);
      setMessages(withUser);
      setIsSendingAgent(true);

      try {
        const res = await sendSharedAgentWorkspaceChat({
          userId: user.id,
          mode: 'modeler',
          message: clean,
          history: withUser,
          reportModelerContext: modelerContextSnapshot,
        });

        const {
          onboardingAccordions,
          dynamicComponentAccordions,
          recommendedLevel,
          hasInChatContent,
        } = extractAccordionsFromUiActions(res.uiActions);

        const assistantMsg: AgentWorkspaceMessage = {
          id: `msg_a_mod_${Date.now()}`,
          role: 'assistant',
          content: res.reply || 'Modification appliquée sur le modélisateur.',
          createdAt: Date.now(),
          source,
          ragUsed: Array.isArray(res.toolCallsExecuted) && res.toolCallsExecuted.length > 0,
          onboardingAccordions: onboardingAccordions.length > 0 ? onboardingAccordions : undefined,
          dynamicComponentAccordions:
            dynamicComponentAccordions.length > 0 ? dynamicComponentAccordions : undefined,
          uiActionsApplied: res.uiActions,
        };

        const next = appendMessageAndSync(user.id, 'modeler', assistantMsg);
        setMessages(next);

        if (hasInChatContent) {
          const firstEntryId =
            onboardingAccordions[0]?.items[0]?.id || dynamicComponentAccordions[0]?.id || null;
          if (firstEntryId) setActiveDoubleLeafEntryId(firstEntryId);
          setChatLevel(recommendedLevel || 'double');
        }

        if (Array.isArray(res.uiActions)) {
          for (const act of res.uiActions) {
            handleModelerUiAction(act);
          }
        }

        return stripMarkdownForSpeech(res.reply || '');
      } catch (err) {
        const errMsg = err instanceof Error ? err.message : 'Erreur lors du dialogue avec l’agent modélisateur.';
        const next = appendMessageAndSync(user.id, 'modeler', {
          id: `msg_err_mod_${Date.now()}`,
          role: 'assistant',
          content: `⚠️ ${errMsg}`,
          createdAt: Date.now(),
          source,
        });
        setMessages(next);
        return errMsg;
      } finally {
        setIsSendingAgent(false);
      }
    },
    [handleModelerUiAction, modelerContextSnapshot, user.id]
  );

  const handleClearChat = useCallback(() => {
    const initial = createInitialAgentMessages('modeler');
    setMessages(initial);
    syncAgentMessagesAcrossViews(user.id, 'modeler', initial);
  }, [user.id]);

  const handleSaveSettings = useCallback(
    (nextOverride?: AgentSettingsConfig) => {
      const target = nextOverride || agentSettings;
      setAgentSettings(target);
      saveAgentSettings(user.id, 'modeler', target);
      setIsSavingSettings(true);
      agentApi
        .saveSettings('modeler', target)
        .then(() => {
          setSaveFeedback('Paramètres enregistrés');
          window.setTimeout(() => setSaveFeedback(null), 2000);
        })
        .catch(() => {
          setSaveFeedback('Enregistré localement');
          window.setTimeout(() => setSaveFeedback(null), 2000);
        })
        .finally(() => setIsSavingSettings(false));
    },
    [agentSettings, user.id]
  );

  // Slide navigation chips for the unified horizontal track
  const slideNavChips = useMemo(() => {
    if (mode === 'cac') {
      return CAC_PANEL_LABELS.map((p) => ({
        id: p.id,
        label: p.label,
        active: !cacPanels[p.id],
        onClick: () => {
          setRequestedCacAction({ nonce: Date.now() + Math.random(), type: 'open_panel', panelId: p.id });
          scrollSlideIntoView(p.id);
        },
      }));
    }
    if (mode === 'dashboard' || auditSubMode === 'doc') {
      return [
        { id: 'A', label: 'Composants (A)', active: !panelStates.A, onClick: () => {
          setRequestedDocAction({ nonce: Date.now() + Math.random(), type: 'open_panel', panelId: 'A' });
          scrollSlideIntoView('A');
        }},
        { id: 'B', label: 'Commentaires (B)', active: !panelStates.B, onClick: () => {
          setRequestedDocAction({ nonce: Date.now() + Math.random(), type: 'open_panel', panelId: 'B' });
          scrollSlideIntoView('B');
        }},
        { id: 'structure', label: 'Structure', active: true, onClick: () => scrollSlideIntoView('structure') },
        { id: 'P', label: 'Aperçu (P)', active: !panelStates.P, onClick: () => {
          setRequestedDocAction({ nonce: Date.now() + Math.random(), type: 'open_panel', panelId: 'P' });
          scrollSlideIntoView('P');
        }},
        { id: 'C', label: 'Couverture (C)', active: !panelStates.C, onClick: () => {
          setRequestedDocAction({ nonce: Date.now() + Math.random(), type: 'open_panel', panelId: 'C' });
          scrollSlideIntoView('C');
        }},
        { id: 'S', label: 'Sommaire (S)', active: !panelStates.S, onClick: () => {
          setRequestedDocAction({ nonce: Date.now() + Math.random(), type: 'open_panel', panelId: 'S' });
          scrollSlideIntoView('S');
        }},
        { id: 'E', label: 'JSON (E)', active: !panelStates.E, onClick: () => {
          setRequestedDocAction({ nonce: Date.now() + Math.random(), type: 'open_panel', panelId: 'E' });
          scrollSlideIntoView('E');
        }},
      ];
    }
    return [
      { id: 'manual', label: 'Pipeline manuel', active: manualSlideOpen, onClick: () => {
        setManualSlideOpen(true);
        scrollSlideIntoView('manual');
      }},
      { id: 'A', label: 'Séquentiel (A)', active: true, onClick: () => {
        setExternalSlideAutomation({ nonce: Date.now() + Math.random(), action: { kind: 'report_slides_action', operation: 'focus_slide', slideTarget: 'A' } });
        scrollSlideIntoView('A');
      }},
      { id: 'B', label: 'TreeView (B)', active: true, onClick: () => {
        setExternalSlideAutomation({ nonce: Date.now() + Math.random(), action: { kind: 'report_slides_action', operation: 'focus_slide', slideTarget: 'B' } });
        scrollSlideIntoView('B');
      }},
      { id: 'C', label: 'Exécution (C)', active: true, onClick: () => {
        setExternalSlideAutomation({ nonce: Date.now() + Math.random(), action: { kind: 'report_slides_action', operation: 'focus_slide', slideTarget: 'C' } });
        scrollSlideIntoView('C');
      }},
      { id: 'D', label: 'Docs (D)', active: false, onClick: () => {
        setExternalSlideAutomation({ nonce: Date.now() + Math.random(), action: { kind: 'report_slides_action', operation: 'focus_slide', slideTarget: 'D' } });
        scrollSlideIntoView('D');
      }},
      { id: 'E', label: 'Workflow (E)', active: false, onClick: () => {
        setExternalSlideAutomation({ nonce: Date.now() + Math.random(), action: { kind: 'report_slides_action', operation: 'focus_slide', slideTarget: 'E' } });
        scrollSlideIntoView('E');
      }},
    ];
  }, [auditSubMode, cacPanels, manualSlideOpen, mode, panelStates, scrollSlideIntoView]);

  const activeNavBadge =
    mode === 'dashboard'
      ? 'Rapport Dashboard'
      : mode === 'cac'
        ? 'Rapport CAC'
        : auditSubMode === 'doc'
          ? 'Rapport Audit · Doc FRAP'
          : 'Rapport Audit · Slides FRAP';

  const agentSlidesNode = (
    <ReportModelerAgentSlides
      workspaceMode={mode}
      auditSubMode={mode === 'audit' ? auditSubMode : undefined}
      isDark={isDark}
      userSession={userSession}
      isDemoAccount={user.accountType === 'demo'}
      chatLevel={chatLevel}
      onChangeChatLevel={(lvl) => {
        setChatLevel(lvl);
        if (lvl !== 'retracted') scrollSlideIntoView('agent_chat');
      }}
      activeDoubleLeafEntryId={activeDoubleLeafEntryId}
      onSelectDoubleLeafEntry={setActiveDoubleLeafEntryId}
      voiceOpen={voiceOpen}
      onToggleVoice={(open) => {
        setVoiceOpen(open);
        if (open) scrollSlideIntoView('agent_voice');
      }}
      settingsOpen={settingsOpen}
      onToggleSettings={(open) => {
        setSettingsOpen(open);
        if (open) scrollSlideIntoView('agent_settings');
      }}
      messages={messages}
      agentSettings={agentSettings}
      serverGeminiConfigured={serverGeminiConfigured}
      isSending={isSendingAgent}
      isSavingSettings={isSavingSettings}
      saveFeedback={saveFeedback}
      liveContextText={liveVoiceContextText}
      onSendMessage={handleSendAgentMessage}
      onClearChat={handleClearChat}
      onChangeSettings={setAgentSettings}
      onSaveSettings={handleSaveSettings}
      onMcpUiAction={handleModelerUiAction}
    />
  );

  return (
    <main className='flex-1 flex flex-col min-w-0 h-full overflow-hidden bg-[var(--cp-canvas-bg)]'>
      {/* Top Window Header (consistent with WorkflowCommandBuilderView) */}
      <header className='h-14 bg-[var(--cp-topbar-bg)] border-b border-[var(--cp-border-subtle)] px-4 sm:px-6 flex items-center justify-between gap-3 shrink-0'>
        <div className='flex items-center gap-3 min-w-0'>
          <button
            type='button'
            onClick={onBackToChat}
            className='inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] hover:bg-[var(--cp-sidebar-hover)] text-xs font-medium text-[var(--cp-text-primary)] transition-colors cursor-pointer shrink-0'
          >
            <ArrowLeft className='w-3.5 h-3.5' />
            <span>Revenir au chat</span>
          </button>

          <div className='flex items-center gap-1 bg-[var(--cp-surface-bg)] border border-[var(--cp-border-subtle)] rounded-xl p-0.5'>
            <button
              type='button'
              onClick={() => onChangeMode('dashboard')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                mode === 'dashboard'
                  ? 'bg-[var(--cp-sidebar-active)] text-[var(--cp-text-primary)]'
                  : 'text-[var(--cp-text-secondary)] hover:text-[var(--cp-text-primary)]'
              }`}
            >
              Rapport Dashboard
            </button>
            <button
              type='button'
              onClick={() => onChangeMode('audit', auditSubMode)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                mode === 'audit'
                  ? 'bg-[var(--cp-sidebar-active)] text-[var(--cp-text-primary)]'
                  : 'text-[var(--cp-text-secondary)] hover:text-[var(--cp-text-primary)]'
              }`}
            >
              Rapport Audit
            </button>
            <button
              type='button'
              onClick={() => onChangeMode('cac')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                mode === 'cac'
                  ? 'bg-[var(--cp-sidebar-active)] text-[var(--cp-text-primary)]'
                  : 'text-[var(--cp-text-secondary)] hover:text-[var(--cp-text-primary)]'
              }`}
            >
              Rapport CAC
            </button>
          </div>
        </div>

        <div className='flex items-center gap-2 shrink-0'>
          {onToggleFullscreen && (
            <button
              type='button'
              onClick={() => void onToggleFullscreen()}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                isFullscreen
                  ? 'border-[var(--cp-accent-bg)] bg-[var(--cp-accent-soft-bg)] text-[var(--cp-text-primary)]'
                  : 'border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] hover:bg-[var(--cp-sidebar-hover)] text-[var(--cp-text-secondary)]'
              }`}
            >
              {isFullscreen ? <Minimize2 className='w-3.5 h-3.5' /> : <Maximize2 className='w-3.5 h-3.5' />}
              <span className='hidden sm:inline'>{isFullscreen ? 'Quitter plein écran' : 'Plein écran'}</span>
            </button>
          )}

          {user.role === 'admin' && onOpenAdmin && (
            <button
              type='button'
              onClick={onOpenAdmin}
              className='inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] hover:bg-[var(--cp-sidebar-hover)] text-xs font-semibold text-[var(--cp-text-primary)] cursor-pointer transition-colors whitespace-nowrap'
            >
              <Shield className='w-3.5 h-3.5 text-[var(--cp-accent-bg)]' />
              <span>Admin</span>
            </button>
          )}
        </div>
      </header>

      {/* Frozen Segmented Navigation Sub-Bar */}
      <div className='shrink-0 bg-[var(--cp-canvas-bg)] border-b border-[var(--cp-border-subtle)] px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2 z-20'>
        <div className='flex flex-wrap items-center gap-2'>
          {/* Primary Navigation Dropdown */}
          <div
            ref={navMenuRef}
            className='relative inline-flex items-center rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] p-0.5 shadow-2xs'
          >
            <span className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--cp-sidebar-active)] text-xs font-semibold text-[var(--cp-text-primary)] whitespace-nowrap'>
              <BarChart3 className='w-3.5 h-3.5 text-[var(--cp-accent-bg)]' />
              <span>{activeNavBadge}</span>
            </span>
            <button
              type='button'
              onClick={() => {
                setNavMenuOpen((v) => !v);
                setSectionMenuOpen(false);
              }}
              className='inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[var(--cp-text-secondary)] hover:text-[var(--cp-text-primary)] cursor-pointer whitespace-nowrap'
            >
              <span>Navigation</span>
              <ChevronDown className='w-3.5 h-3.5' />
            </button>

            {navMenuOpen && (
              <div className='absolute left-0 top-full mt-1.5 w-80 max-w-[calc(100vw-2rem)] rounded-2xl cp-popover py-1.5 z-50 shadow-xl'>
                <div className='px-3.5 py-1.5 text-[11px] font-semibold text-[var(--cp-text-muted)] border-b border-[var(--cp-border-subtle)]'>
                  Aller au modélisateur de rapport
                </div>

                <button
                  type='button'
                  onClick={() => {
                    onChangeMode('dashboard');
                    setNavMenuOpen(false);
                  }}
                  className={`w-full px-3.5 py-2 text-left text-xs flex items-center justify-between gap-2 hover:bg-[var(--cp-sidebar-hover)] cursor-pointer ${
                    mode === 'dashboard'
                      ? 'font-semibold text-[var(--cp-text-primary)] bg-[var(--cp-sidebar-active)]/60'
                      : 'text-[var(--cp-text-secondary)]'
                  }`}
                >
                  <span className='truncate'>01. Rapport Dashboard — Plan annuel d’audit</span>
                  {mode === 'dashboard' && <Check className='w-3.5 h-3.5 shrink-0 text-[var(--cp-accent-bg)]' />}
                </button>

                <button
                  type='button'
                  onClick={() => {
                    onChangeMode('audit', 'doc');
                    setNavMenuOpen(false);
                  }}
                  className={`w-full px-3.5 py-2 text-left text-xs flex items-center justify-between gap-2 hover:bg-[var(--cp-sidebar-hover)] cursor-pointer ${
                    mode === 'audit' && auditSubMode === 'doc'
                      ? 'font-semibold text-[var(--cp-text-primary)] bg-[var(--cp-sidebar-active)]/60'
                      : 'text-[var(--cp-text-secondary)]'
                  }`}
                >
                  <span className='truncate'>02. Rapport Audit — Version Doc des FRAP</span>
                  {mode === 'audit' && auditSubMode === 'doc' && (
                    <Check className='w-3.5 h-3.5 shrink-0 text-[var(--cp-accent-bg)]' />
                  )}
                </button>

                <button
                  type='button'
                  onClick={() => {
                    onChangeMode('audit', 'slides');
                    setNavMenuOpen(false);
                  }}
                  className={`w-full px-3.5 py-2 text-left text-xs flex items-center justify-between gap-2 hover:bg-[var(--cp-sidebar-hover)] cursor-pointer ${
                    mode === 'audit' && auditSubMode === 'slides'
                      ? 'font-semibold text-[var(--cp-text-primary)] bg-[var(--cp-sidebar-active)]/60'
                      : 'text-[var(--cp-text-secondary)]'
                  }`}
                >
                  <span className='truncate'>03. Rapport Audit — Exécution Nodes FRAP &amp; Slides</span>
                  {mode === 'audit' && auditSubMode === 'slides' && (
                    <Check className='w-3.5 h-3.5 shrink-0 text-[var(--cp-accent-bg)]' />
                  )}
                </button>

                <button
                  type='button'
                  onClick={() => {
                    onChangeMode('cac');
                    setNavMenuOpen(false);
                  }}
                  className={`w-full px-3.5 py-2 text-left text-xs flex items-center justify-between gap-2 hover:bg-[var(--cp-sidebar-hover)] cursor-pointer ${
                    mode === 'cac'
                      ? 'font-semibold text-[var(--cp-text-primary)] bg-[var(--cp-sidebar-active)]/60'
                      : 'text-[var(--cp-text-secondary)]'
                  }`}
                >
                  <span className='truncate'>04. Rapport CAC — Commissaire aux comptes</span>
                  {mode === 'cac' && <Check className='w-3.5 h-3.5 shrink-0 text-[var(--cp-accent-bg)]' />}
                </button>
              </div>
            )}
          </div>

          {/* Secondary Contextual Navigation Dropdown */}
          {mode === 'cac' && (
            <div
              ref={sectionMenuRef}
              className='relative inline-flex items-center rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] p-0.5 shadow-2xs'
            >
              <span className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--cp-sidebar-active)] text-xs font-semibold text-[var(--cp-text-primary)] whitespace-nowrap'>
                <ListTree className='w-3.5 h-3.5 text-[var(--cp-accent-bg)]' />
                <span>Panneaux CAC</span>
              </span>
              <button
                type='button'
                onClick={() => {
                  setSectionMenuOpen((v) => !v);
                  setNavMenuOpen(false);
                }}
                className='inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[var(--cp-text-secondary)] hover:text-[var(--cp-text-primary)] cursor-pointer whitespace-nowrap'
              >
                <span>Afficher / masquer (6)</span>
                <ChevronDown className='w-3.5 h-3.5' />
              </button>

              {sectionMenuOpen && (
                <div className='absolute left-0 top-full mt-1.5 w-72 max-w-[calc(100vw-2rem)] rounded-2xl cp-popover py-1.5 z-50 shadow-xl'>
                  <div className='px-3.5 py-1.5 text-[11px] font-semibold text-[var(--cp-text-muted)] border-b border-[var(--cp-border-subtle)]'>
                    Panneaux du modélisateur CAC
                  </div>
                  {CAC_PANEL_LABELS.map((p) => {
                    const isOpen = !cacPanels[p.id];
                    return (
                      <button
                        key={p.id}
                        type='button'
                        onClick={() => {
                          setRequestedCacAction({
                            nonce: Date.now() + Math.random(),
                            type: 'toggle_panel',
                            panelId: p.id,
                          });
                        }}
                        className='w-full px-3.5 py-1.5 text-left text-xs text-[var(--cp-text-secondary)] hover:text-[var(--cp-text-primary)] hover:bg-[var(--cp-sidebar-hover)] flex items-center justify-between gap-2 cursor-pointer'
                      >
                        <span>{p.label}</span>
                        {isOpen && <Check className='w-3.5 h-3.5 text-[var(--cp-accent-bg)]' />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {(mode === 'dashboard' || (mode === 'audit' && auditSubMode === 'doc')) && (
            <div
              ref={sectionMenuRef}
              className='relative inline-flex items-center rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] p-0.5 shadow-2xs'
            >
              <span className='inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--cp-sidebar-active)] text-xs font-semibold text-[var(--cp-text-primary)] whitespace-nowrap'>
                <ListTree className='w-3.5 h-3.5 text-[var(--cp-accent-bg)]' />
                <span>Sections</span>
              </span>
              <button
                type='button'
                onClick={() => {
                  setSectionMenuOpen((v) => !v);
                  setNavMenuOpen(false);
                }}
                className='inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[var(--cp-text-secondary)] hover:text-[var(--cp-text-primary)] cursor-pointer whitespace-nowrap'
              >
                <span>Chapitres &amp; Panneaux ({chapters.length})</span>
                <ChevronDown className='w-3.5 h-3.5' />
              </button>

              {sectionMenuOpen && (
                <div className='absolute left-0 top-full mt-1.5 w-80 max-w-[calc(100vw-2rem)] max-h-[65vh] overflow-y-auto rounded-2xl cp-popover py-1.5 z-50 shadow-xl'>
                  <div className='px-3.5 py-1.5 text-[11px] font-semibold text-[var(--cp-text-muted)] border-b border-[var(--cp-border-subtle)]'>
                    Aller au chapitre
                  </div>
                  {chapters.length === 0 ? (
                    <div className='px-3.5 py-2 text-xs text-[var(--cp-text-muted)]'>Aucun chapitre défini</div>
                  ) : (
                    chapters.map((ch) => (
                      <button
                        key={ch.id}
                        type='button'
                        onClick={() => {
                          setRequestedDocAction({
                            nonce: Date.now() + Math.random(),
                            type: 'focus_node',
                            nodeId: ch.id,
                          });
                          setSectionMenuOpen(false);
                        }}
                        style={{ paddingLeft: `${14 + ch.depth * 12}px` }}
                        className='w-full pr-3.5 py-1.5 text-left text-xs text-[var(--cp-text-secondary)] hover:text-[var(--cp-text-primary)] hover:bg-[var(--cp-sidebar-hover)] flex items-center gap-2 cursor-pointer'
                      >
                        <strong className='text-[var(--cp-accent-bg)] tabular-nums shrink-0'>{ch.numero}</strong>
                        <span className='truncate'>{ch.title}</span>
                      </button>
                    ))
                  )}

                  <div className='mt-1 px-3.5 py-1.5 text-[11px] font-semibold text-[var(--cp-text-muted)] border-y border-[var(--cp-border-subtle)]'>
                    Afficher / masquer les panneaux
                  </div>
                  {REPORT_PANEL_LABELS.map((p) => {
                    const isOpen = !panelStates[p.id];
                    return (
                      <button
                        key={p.id}
                        type='button'
                        onClick={() => {
                          setRequestedDocAction({
                            nonce: Date.now() + Math.random(),
                            type: 'toggle_panel',
                            panelId: p.id,
                          });
                        }}
                        className='w-full px-3.5 py-1.5 text-left text-xs text-[var(--cp-text-secondary)] hover:text-[var(--cp-text-primary)] hover:bg-[var(--cp-sidebar-hover)] flex items-center justify-between gap-2 cursor-pointer'
                      >
                        <span>{p.label}</span>
                        {isOpen && <Check className='w-3.5 h-3.5 text-[var(--cp-accent-bg)]' />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Audit Mode Switcher */}
          {mode === 'audit' && (
            <div className='inline-flex items-center rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] p-0.5 shadow-2xs'>
              <button
                type='button'
                onClick={() => onChangeMode('audit', 'doc')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  auditSubMode === 'doc'
                    ? 'cp-accent-btn'
                    : 'text-[var(--cp-text-secondary)] hover:text-[var(--cp-text-primary)]'
                }`}
              >
                <FileText className='w-3.5 h-3.5' />
                <span>Version Doc des FRAP</span>
              </button>
              <button
                type='button'
                onClick={() => onChangeMode('audit', 'slides')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  auditSubMode === 'slides'
                    ? 'cp-accent-btn'
                    : 'text-[var(--cp-text-secondary)] hover:text-[var(--cp-text-primary)]'
                }`}
              >
                <Workflow className='w-3.5 h-3.5' />
                <span>Exécution Nodes FRAP &amp; Slides</span>
              </button>
            </div>
          )}
        </div>

        <div className='hidden 2xl:flex items-center gap-2 text-[11px] text-[var(--cp-text-muted)]'>
          <GitBranch className='w-3.5 h-3.5 text-[var(--cp-accent-bg)]' />
          <span>Co-édition Humain + Agent Modélisateur MCP</span>
        </div>
      </div>

      {/* Horizontal Slide Navigation & Extremity Control Strip (keeps edge slides reachable on narrow screens) */}
      <div className='shrink-0 bg-[var(--cp-surface-bg)]/85 border-b border-[var(--cp-border-subtle)] px-3 sm:px-5 py-1.5 flex items-center gap-1.5 min-w-0'>
        {/* Left Extremity Jump & Scroll */}
        <div className='flex items-center gap-1 shrink-0'>
          <button
            type='button'
            onClick={() => scrollToExtremity('start')}
            title='Aller au début de la barre horizontale (extrémité gauche)'
            aria-label='Aller à l’extrémité gauche des slides'
            className='p-1.5 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] hover:border-[var(--cp-accent-bg)] text-[var(--cp-text-secondary)] hover:text-[var(--cp-text-primary)] cursor-pointer'
          >
            <ChevronsLeft className='w-3.5 h-3.5' />
          </button>
          <button
            type='button'
            onClick={() => scrollTrackBy(-340)}
            title='Faire défiler les slides vers la gauche'
            aria-label='Défiler vers la gauche'
            className='p-1.5 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] hover:border-[var(--cp-accent-bg)] text-[var(--cp-text-secondary)] hover:text-[var(--cp-text-primary)] cursor-pointer'
          >
            <ChevronLeft className='w-3.5 h-3.5' />
          </button>
        </div>

        {/* Scrollable Slide Jump Pills + Dedicated Agent Slides */}
        <div className='flex-1 min-w-0 overflow-x-auto report-slides-scrollbar flex items-center gap-1 py-0.5'>
          {slideNavChips.map((chip) => (
            <button
              key={chip.id}
              type='button'
              onClick={chip.onClick}
              className={`px-2.5 py-1 rounded-lg border text-[11px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                chip.active
                  ? 'border-[var(--cp-accent-bg)]/45 bg-[var(--cp-sidebar-active)] text-[var(--cp-text-primary)] font-semibold'
                  : 'border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] text-[var(--cp-text-secondary)] hover:text-[var(--cp-text-primary)] hover:border-[var(--cp-accent-bg)]'
              }`}
            >
              {chip.label}
            </button>
          ))}

          <span className='mx-1 h-4 w-px bg-[var(--cp-border-strong)] shrink-0' />

          <button
            type='button'
            onClick={() => {
              const nextLvl = chatLevel === 'retracted' ? 'single' : chatLevel === 'single' ? 'double' : 'single';
              setChatLevel(nextLvl);
              scrollSlideIntoView('agent_chat');
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              chatLevel !== 'retracted'
                ? 'cp-accent-btn border-transparent'
                : 'border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] text-[var(--cp-text-primary)] hover:border-[var(--cp-accent-bg)]'
            }`}
          >
            <MessageSquare className='w-3 h-3' />
            <span>Chat Agent Modélisateur</span>
          </button>

          <button
            type='button'
            onClick={() => {
              const next = !voiceOpen;
              setVoiceOpen(next);
              if (next) scrollSlideIntoView('agent_voice');
            }}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              voiceOpen
                ? 'border-[var(--cp-accent-bg)] bg-[var(--cp-accent-soft-bg)] text-[var(--cp-text-primary)] font-semibold'
                : 'border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] text-[var(--cp-text-secondary)] hover:text-[var(--cp-text-primary)]'
            }`}
          >
            <Radio className='w-3 h-3' />
            <span>Voix</span>
          </button>

          <button
            type='button'
            onClick={() => {
              const next = !settingsOpen;
              setSettingsOpen(next);
              if (next) scrollSlideIntoView('agent_settings');
            }}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              settingsOpen
                ? 'border-[var(--cp-accent-bg)] bg-[var(--cp-accent-soft-bg)] text-[var(--cp-text-primary)] font-semibold'
                : 'border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] text-[var(--cp-text-secondary)] hover:text-[var(--cp-text-primary)]'
            }`}
          >
            <Sliders className='w-3 h-3' />
            <span>Paramètres Agent</span>
          </button>
        </div>

        {/* Right Extremity Scroll & Jump */}
        <div className='flex items-center gap-1 shrink-0'>
          <button
            type='button'
            onClick={() => scrollTrackBy(340)}
            title='Faire défiler les slides vers la droite'
            aria-label='Défiler vers la droite'
            className='p-1.5 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] hover:border-[var(--cp-accent-bg)] text-[var(--cp-text-secondary)] hover:text-[var(--cp-text-primary)] cursor-pointer'
          >
            <ChevronRight className='w-3.5 h-3.5' />
          </button>
          <button
            type='button'
            onClick={() => scrollToExtremity('end')}
            title='Aller à la fin de la barre horizontale (slides Agent Modélisateur)'
            aria-label='Aller à l’extrémité droite des slides'
            className='p-1.5 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] hover:border-[var(--cp-accent-bg)] text-[var(--cp-text-secondary)] hover:text-[var(--cp-text-primary)] cursor-pointer'
          >
            <ChevronsRight className='w-3.5 h-3.5' />
          </button>
        </div>
      </div>

      {/* Workspace Body */}
      {mode === 'cac' ? (
        <CacReportModelerView
          userId={user.id}
          isFullscreen={isFullscreen}
          onToggleFullscreen={onToggleFullscreen}
          requestedPanelAction={requestedCacAction}
          onPanelsStateChange={(nextPanels, snapshot) => {
            setCacPanels(nextPanels);
            setCacSnapshot(snapshot);
          }}
          onScrollContainerReady={(el) => {
            horizontalTrackRef.current = el;
          }}
          extraSlidesSlot={agentSlidesNode}
        />
      ) : mode === 'dashboard' ? (
        <ReportTreeBuilder
          key='report-dashboard'
          preset={DASHBOARD_REPORT_PRESET}
          userId={user.id}
          isFullscreen={isFullscreen}
          onToggleFullscreen={onToggleFullscreen}
          requestedAction={requestedDocAction}
          externalMutationRequest={externalTreeMutation}
          onChaptersChange={handleChaptersChange}
          onModelerSnapshotChange={setDocSnapshot}
          onScrollContainerReady={(el) => {
            horizontalTrackRef.current = el;
          }}
          extraSlidesSlot={agentSlidesNode}
        />
      ) : auditSubMode === 'doc' ? (
        <ReportTreeBuilder
          key='report-audit-doc'
          preset={AUDIT_FRAP_REPORT_PRESET}
          userId={user.id}
          isFullscreen={isFullscreen}
          onToggleFullscreen={onToggleFullscreen}
          showManualPipeline={true}
          externalAppendPayload={externalAppendPayload}
          requestedAction={requestedDocAction}
          externalMutationRequest={externalTreeMutation}
          onChaptersChange={handleChaptersChange}
          onModelerSnapshotChange={setDocSnapshot}
          onScrollContainerReady={(el) => {
            horizontalTrackRef.current = el;
          }}
          extraSlidesSlot={agentSlidesNode}
        />
      ) : (
        <div className='flex-1 flex min-h-0 overflow-hidden bg-[var(--cp-canvas-bg)]'>
          <SequentialWorkflowBuilderView
            user={user}
            isDark={isDark}
            userSession={userSession}
            integratedCommands={integratedCommands}
            onGoToIntegration={onOpenCommandIntegration}
            defaultSlideBOpen={true}
            initialSeedWorkflowFactory={createAuditFrapSeedWorkflow}
            externalNodeInsertRequest={externalSlideInsertReq}
            externalAutomationRequest={externalSlideAutomation}
            onSendResultsToReportDoc={handleTransferResultsToDoc}
            onSequentialSnapshotChange={setSeqSnapshot}
            onScrollContainerReady={(el) => {
              horizontalTrackRef.current = el;
            }}
            extraLeftSlidesSlot={
              !manualSlideOpen ? (
                <aside
                  data-report-slide-id='manual'
                  onClick={() => setManualSlideOpen(true)}
                  title='Déplier Pipeline manuel (Menu dépliant FRAP & Nodes Rapport)'
                  className='w-11 shrink-0 rounded-2xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] flex flex-col items-center justify-between py-2.5 select-none cursor-pointer hover:border-[var(--cp-accent-bg)]'
                >
                  <div className='flex flex-col items-center gap-3'>
                    <button
                      type='button'
                      onClick={(e) => {
                        e.stopPropagation();
                        setManualSlideOpen(true);
                      }}
                      aria-label='Déplier Pipeline manuel'
                      className='w-7 h-7 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] hover:bg-[var(--cp-sidebar-hover)] flex items-center justify-center text-[var(--cp-text-primary)] cursor-pointer'
                    >
                      <ChevronRight className='w-3.5 h-3.5' />
                    </button>
                    <FolderTree className='w-4 h-4 text-[var(--cp-accent-bg)]' />
                    <span
                      className='text-[11px] font-semibold text-[var(--cp-text-secondary)] tracking-wide whitespace-nowrap'
                      style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                    >
                      Pipeline manuel FRAP
                    </span>
                    <span className='w-6 h-6 rounded-full bg-[var(--cp-accent-soft-bg)] text-[var(--cp-accent-soft-text)] text-[11px] font-mono font-bold tabular-nums flex items-center justify-center'>
                      {AUDIT_MANUAL_PIPELINE_GROUPS.reduce((acc, g) => acc + g.items.length, 0)}
                    </span>
                  </div>
                </aside>
              ) : (
                <aside
                  data-report-slide-id='manual'
                  className='w-[310px] xl:w-[340px] shrink-0 rounded-2xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] flex flex-col min-h-0 overflow-hidden'
                >
                  <div className='shrink-0 px-3.5 py-2.5 border-b border-[var(--cp-border-subtle)] flex items-center justify-between gap-2'>
                    <div className='flex items-center gap-2 min-w-0'>
                      <Layers className='w-4 h-4 text-[var(--cp-accent-bg)] shrink-0' />
                      <div className='min-w-0'>
                        <div className='text-xs font-semibold text-[var(--cp-text-primary)] truncate'>
                          Pipeline manuel (Menu dépliant)
                        </div>
                        <div className='text-[11px] text-[var(--cp-text-muted)] truncate'>
                          Nodes FRAP &amp; Modélisateur de rapport
                        </div>
                      </div>
                    </div>
                    <button
                      type='button'
                      onClick={() => setManualSlideOpen(false)}
                      title='Replier Pipeline manuel'
                      aria-label='Replier Pipeline manuel'
                      className='p-1.5 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] hover:bg-[var(--cp-sidebar-hover)] text-[var(--cp-text-secondary)] cursor-pointer'
                    >
                      <ChevronLeft className='w-3.5 h-3.5' />
                    </button>
                  </div>

                  <div className='flex-1 overflow-y-auto p-2.5'>
                    <ManualPipelineAccordionTree
                      groups={AUDIT_MANUAL_PIPELINE_GROUPS}
                      title='Arborescence FRAP & Nodes'
                      subtitle='Cochez pour injecter dans Pipeline séquentiel (Slide A).'
                      actionLabel='Ajouter au pipeline'
                      onAddSingleItem={handleInjectSingleToSlides}
                      onAddSelectedItems={handleInjectManyToSlides}
                    />
                  </div>
                </aside>
              )
            }
            extraRightSlidesSlot={agentSlidesNode}
          />
        </div>
      )}
    </main>
  );
};

export default ReportBuilderWorkspaceView;
