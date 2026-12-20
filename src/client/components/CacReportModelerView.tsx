import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { DragEvent } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Braces,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Edit3,
  Eye,
  FileText,
  FolderOpen,
  FolderTree,
  ListTree,
  Maximize2,
  Minimize2,
  Plus,
  RotateCcw,
  Sigma,
  Trash2,
  Undo2,
} from 'lucide-react';
import type {
  CacPanelKey,
  CacRecoKind,
  CacRecoNode,
  CacRecoTemplate,
  CacReportState,
  CacSectionNode,
  CacSpacingMode,
} from '../types/cacReport';
import {
  CAC_DEFAULT_RECOS,
  CAC_PARTS,
  CAC_RECO_KIND_META,
  allCacRecos,
  buildCabinetLogoSvg,
  buildRecoAuditBlocks,
  cloneCacState,
  computeCacQualityChecks,
  computePointNumber,
  computeSeuilSignification,
  computeUnadjustedImpact,
  createBlankCacReco,
  createDefaultCacReportState,
  createRecoFromTemplate,
  downloadCacDocxFile,
  downloadCacJsonFile,
  exportCacJsonObject,
  findCacNode,
  formatCacMoney,
  getSectionEffectiveBody,
  interpolateCacVars,
  mixHexWithWhite,
  nextCacRecoId,
  nextCacRef,
  normalizeCacState,
  sectionAcceptsReco,
} from '../utils/cacReportModel';

export interface CacModelerContextData {
  cabinetNom: string;
  clientNom: string;
  exercice: string;
  opinion: 'sans' | 'avec';
  aere: CacSpacingMode;
  seuilMontant: number;
  unadjustedImpact: number;
  includedSectionsCount: number;
  ccCount: number;
  cicCount: number;
  selectedId: string | null;
  warningsCount: number;
  panelsCollapsed: Record<CacPanelKey, boolean>;
}

export interface CacReportModelerViewProps {
  userId?: string;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void | Promise<void>;
  requestedPanelAction?: {
    nonce: number;
    type: 'open_panel' | 'toggle_panel' | 'focus_node';
    panelId?: CacPanelKey;
    nodeId?: string;
  } | null;
  onPanelsStateChange?: (panels: Record<CacPanelKey, boolean>, snapshot: CacModelerContextData) => void;
  onScrollContainerReady?: (el: HTMLDivElement | null) => void;
  extraSlidesSlot?: React.ReactNode;
}

const DEFAULT_CAC_PANELS: Record<CacPanelKey, boolean> = {
  M: false,
  A: true,
  B: true,
  D: false,
  P: false,
  E: true,
};

const CABINET_FIELDS: Array<[keyof CacReportState['cab'], string]> = [
  ['nom', 'Nom du cabinet'],
  ['tag', 'Signature (sous le nom)'],
  ['adresse', 'Adresse'],
  ['bp', 'Boîte postale'],
  ['ville', 'Ville'],
  ['pays', 'Pays'],
  ['tel', 'Téléphone'],
  ['mail', 'E-mail'],
  ['associe', 'Associé signataire'],
  ['titre', 'Titre de l’associé'],
];

const CABINET_FIN_FIELDS: Array<[keyof Pick<CacReportState['cli'], 'total_bilan' | 'produits' | 'resultat' | 're'>, string]> = [
  ['total_bilan', 'Total bilan'],
  ['produits', 'Produits'],
  ['resultat', 'Résultat net'],
  ['re', 'Ressources et emplois'],
];

interface CacPanelShellProps {
  id: CacPanelKey;
  side: 'left' | 'right';
  title: string;
  icon: React.ReactNode;
  badge?: number | string;
  collapsed: boolean;
  onToggle: (id: CacPanelKey) => void;
  expandedWidthClass?: string;
  isMain?: boolean;
  children: React.ReactNode;
}

const CacPanelShell: React.FC<CacPanelShellProps> = ({
  id,
  side,
  title,
  icon,
  badge,
  collapsed,
  onToggle,
  expandedWidthClass = 'w-[305px]',
  isMain = false,
  children,
}) => {
  const fullTitle = `${title} (${id})`;

  if (collapsed) {
    return (
      <aside
        data-report-slide-id={id}
        data-cac-panel={id}
        onClick={() => onToggle(id)}
        title={`Déplier : ${fullTitle} (touche ${id})`}
        className='w-[46px] shrink-0 rounded-[18px] border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] flex flex-col items-center justify-between py-2.5 select-none cursor-pointer hover:border-[var(--cp-border-strong)] transition-colors'
      >
        <div className='flex flex-col items-center gap-3 w-full'>
          <button
            type='button'
            aria-expanded={false}
            aria-label={`Déplier : ${fullTitle}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggle(id);
            }}
            className='w-8 h-8 rounded-[10px] border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] hover:border-[var(--cp-accent-bg)] hover:text-[var(--cp-accent-bg)] text-[var(--cp-text-primary)] flex items-center justify-center cursor-pointer transition-colors'
          >
            {side === 'left' ? <ChevronRight className='w-3.5 h-3.5' /> : <ChevronLeft className='w-3.5 h-3.5' />}
          </button>

          <div className='w-7 h-7 rounded-[9px] bg-[var(--cp-canvas-bg)] border border-[var(--cp-border-subtle)] flex items-center justify-center text-[var(--cp-text-secondary)]'>
            {icon}
          </div>

          <span
            className='text-[11.5px] font-semibold text-[var(--cp-text-secondary)] tracking-wide whitespace-nowrap'
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            {fullTitle}
          </span>
        </div>

        {badge !== undefined && (
          <span className='min-w-[26px] h-[26px] px-1.5 rounded-full bg-[var(--cp-accent-soft-bg)] text-[var(--cp-accent-soft-text)] text-[11px] font-mono font-bold tabular-nums flex items-center justify-center'>
            {badge}
          </span>
        )}
      </aside>
    );
  }

  return (
    <section
      data-report-slide-id={id}
      data-cac-panel={id}
      className={`${
        isMain ? 'flex-1 min-w-[330px]' : `${expandedWidthClass} shrink-0 max-w-full`
      } rounded-[18px] border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] flex flex-col min-h-0 overflow-hidden transition-[width] duration-200 motion-reduce:transition-none`}
    >
      <div className='shrink-0 px-3 py-2.5 border-b border-[var(--cp-border-subtle)] flex items-center gap-2'>
        <button
          type='button'
          aria-expanded={true}
          aria-label={`Replier : ${fullTitle}`}
          title={`Replier (touche ${id})`}
          onClick={() => onToggle(id)}
          className='w-8 h-8 rounded-[10px] border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] hover:border-[var(--cp-accent-bg)] hover:text-[var(--cp-accent-bg)] text-[var(--cp-text-primary)] flex items-center justify-center cursor-pointer shrink-0 transition-colors'
        >
          {side === 'left' ? <ChevronLeft className='w-3.5 h-3.5' /> : <ChevronRight className='w-3.5 h-3.5' />}
        </button>

        <h2 className='text-[13.5px] font-semibold text-[var(--cp-text-primary)] truncate flex-1'>{fullTitle}</h2>
      </div>

      <div className='flex-1 min-h-0 flex flex-col overflow-hidden'>{children}</div>
    </section>
  );
};

export const CacReportModelerView: React.FC<CacReportModelerViewProps> = ({
  userId,
  isFullscreen,
  onToggleFullscreen,
  requestedPanelAction,
  onPanelsStateChange,
  onScrollContainerReady,
  extraSlidesSlot,
}) => {
  const storageKey = `cac_modeler_v1:${userId || 'default'}`;
  const panelsStorageKey = `cac_modeler_panels_v1:${userId || 'default'}`;

  const [state, setState] = useState<CacReportState>(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) return normalizeCacState(JSON.parse(raw));
    } catch {
      // ignore storage errors
    }
    return createDefaultCacReportState();
  });

  const [panelsCollapsed, setPanelsCollapsed] = useState<Record<CacPanelKey, boolean>>(() => {
    try {
      const raw = localStorage.getItem(panelsStorageKey);
      if (raw) {
        return { ...DEFAULT_CAC_PANELS, ...(JSON.parse(raw) as Partial<Record<CacPanelKey, boolean>>) };
      }
    } catch {
      // ignore
    }
    return { ...DEFAULT_CAC_PANELS };
  });

  const [savedFocusPanels, setSavedFocusPanels] = useState<Record<CacPanelKey, boolean> | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [isExportingWord, setIsExportingWord] = useState(false);
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);
  const [dropTarget, setDropTarget] = useState<{ id: string; pos: 'before' | 'after' | 'inside' } | null>(null);

  const dragItemRef = useRef<{ kind: 'lib'; tplId: string } | { kind: 'reco'; recoId: string } | null>(null);
  const treeContainerRef = useRef<HTMLDivElement | null>(null);
  const exportMenuRef = useRef<HTMLDivElement | null>(null);
  const hasSnappedFieldRef = useRef(false);
  const lastRequestedNonceRef = useRef(0);

  // Persist CAC report state & panels
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state, storageKey]);

  useEffect(() => {
    try {
      localStorage.setItem(panelsStorageKey, JSON.stringify(panelsCollapsed));
    } catch {
      // ignore
    }
  }, [panelsCollapsed, panelsStorageKey]);

  useEffect(() => {
    if (!exportMenuOpen) return;
    const onDown = (e: MouseEvent) => {
      if (exportMenuRef.current && !exportMenuRef.current.contains(e.target as Node)) {
        setExportMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [exportMenuOpen]);

  // Derived data
  const recosList = useMemo(() => allCacRecos(state), [state]);
  const ccRecos = useMemo(() => recosList.filter(({ r }) => r.kind === 'cc'), [recosList]);
  const cicRecos = useMemo(() => recosList.filter(({ r }) => r.kind === 'cic'), [recosList]);
  const usedTplIds = useMemo(
    () => new Set(recosList.map(({ r }) => r.tpl).filter((x): x is string => Boolean(x))),
    [recosList]
  );
  const unusedTemplatesCount = useMemo(
    () => CAC_DEFAULT_RECOS.filter((t) => !usedTplIds.has(t.id)).length,
    [usedTplIds]
  );
  const includedSectionsCount = useMemo(() => state.tree.filter((s) => s.on).length, [state.tree]);
  const seuilMontant = useMemo(() => computeSeuilSignification(state), [state]);
  const unadjustedImpact = useMemo(() => computeUnadjustedImpact(state), [state]);
  const totalAdjustments = useMemo(
    () => ccRecos.reduce((acc, { r }) => acc + (r.montant || 0), 0),
    [ccRecos]
  );
  const isOverThreshold = Math.abs(unadjustedImpact) > seuilMontant;
  const warnings = useMemo(() => computeCacQualityChecks(state), [state]);
  const exportJsonObj = useMemo(() => exportCacJsonObject(state), [state]);
  const exportJsonText = useMemo(() => JSON.stringify(exportJsonObj, null, 2), [exportJsonObj]);
  const foundSelected = useMemo(() => findCacNode(state.tree, selectedId), [state.tree, selectedId]);
  const p3Sections = useMemo(() => state.tree.filter(sectionAcceptsReco), [state.tree]);

  // Notify parent workspace of live state & panels
  useEffect(() => {
    onPanelsStateChange?.(panelsCollapsed, {
      cabinetNom: state.cab.nom,
      clientNom: state.cli.nom,
      exercice: state.cli.exercice,
      opinion: state.opinion,
      aere: state.aere,
      seuilMontant,
      unadjustedImpact,
      includedSectionsCount,
      ccCount: ccRecos.length,
      cicCount: cicRecos.length,
      selectedId,
      warningsCount: warnings.length,
      panelsCollapsed,
    });
  }, [
    ccRecos.length,
    cicRecos.length,
    includedSectionsCount,
    onPanelsStateChange,
    panelsCollapsed,
    selectedId,
    seuilMontant,
    state.aere,
    state.cab.nom,
    state.cli.exercice,
    state.cli.nom,
    state.opinion,
    unadjustedImpact,
    warnings.length,
  ]);

  const pushSnapshot = useCallback((curr: CacReportState) => {
    setHistory((prev) => [...prev.slice(-39), JSON.stringify(curr)]);
  }, []);

  const commitState = useCallback(
    (mutator: (draft: CacReportState) => void, nextSelected?: string | null) => {
      setState((prev) => {
        pushSnapshot(prev);
        const draft = cloneCacState(prev);
        mutator(draft);
        return draft;
      });
      if (nextSelected !== undefined) {
        setSelectedId(nextSelected);
      }
    },
    [pushSnapshot]
  );

  const handleUndo = useCallback(() => {
    setHistory((prev) => {
      if (prev.length === 0) return prev;
      const last = prev[prev.length - 1];
      try {
        setState(normalizeCacState(JSON.parse(last)));
      } catch {
        // ignore invalid snapshot
      }
      return prev.slice(0, -1);
    });
  }, []);

  const handleTogglePanel = useCallback((panelId: CacPanelKey) => {
    setSavedFocusPanels(null);
    setPanelsCollapsed((prev) => ({ ...prev, [panelId]: !prev[panelId] }));
  }, []);

  const handleToggleFocusMode = useCallback(() => {
    if (!savedFocusPanels) {
      setSavedFocusPanels({ ...panelsCollapsed });
      setPanelsCollapsed({ M: false, A: true, B: true, D: true, P: true, E: true });
    } else {
      setPanelsCollapsed(savedFocusPanels);
      setSavedFocusPanels(null);
    }
  }, [panelsCollapsed, savedFocusPanels]);

  const scrollTreeRowIntoView = useCallback((id: string) => {
    window.requestAnimationFrame(() => {
      const container = treeContainerRef.current;
      if (!container) return;
      const row = container.querySelector<HTMLElement>(`[data-cac-row-id="${id}"]`);
      row?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  }, []);

  // Process external requested panel/focus actions from workspace top bar
  useEffect(() => {
    if (!requestedPanelAction || requestedPanelAction.nonce === lastRequestedNonceRef.current) return;
    lastRequestedNonceRef.current = requestedPanelAction.nonce;

    if (requestedPanelAction.type === 'toggle_panel' && requestedPanelAction.panelId) {
      handleTogglePanel(requestedPanelAction.panelId);
    } else if (requestedPanelAction.type === 'open_panel' && requestedPanelAction.panelId) {
      setSavedFocusPanels(null);
      setPanelsCollapsed((prev) => ({ ...prev, [requestedPanelAction.panelId!]: false }));
    } else if (requestedPanelAction.type === 'focus_node' && requestedPanelAction.nodeId) {
      const nid = requestedPanelAction.nodeId;
      setSelectedId(nid);
      setSavedFocusPanels(null);
      setPanelsCollapsed((prev) => ({ ...prev, M: false }));
      scrollTreeRowIntoView(nid);
    }
  }, [handleTogglePanel, requestedPanelAction, scrollTreeRowIntoView]);

  // Keyboard shortcuts (A, B, M, D, P, E, F, Ctrl/Cmd+Z)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inInput = target && /INPUT|TEXTAREA|SELECT/.test(target.tagName);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        if (!inInput) {
          e.preventDefault();
          handleUndo();
        }
        return;
      }

      if (e.ctrlKey || e.metaKey || e.altKey || inInput) return;
      const key = e.key.toUpperCase();
      if (key === 'F' && onToggleFullscreen) {
        e.preventDefault();
        void onToggleFullscreen();
        return;
      }
      if (key === 'A' || key === 'B' || key === 'M' || key === 'D' || key === 'P' || key === 'E') {
        e.preventDefault();
        handleTogglePanel(key as CacPanelKey);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [handleTogglePanel, handleUndo, onToggleFullscreen]);

  // Operations on tree
  const addRecoToSelection = useCallback(
    (kindOrTpl: CacRecoKind | CacRecoTemplate, defaultSec = 'n5') => {
      const newId = nextCacRecoId();
      commitState((draft) => {
        const node =
          typeof kindOrTpl === 'string'
            ? { ...createBlankCacReco(draft, kindOrTpl, defaultSec), id: newId }
            : { ...createRecoFromTemplate(draft, kindOrTpl), id: newId };

        const curr = findCacNode(draft.tree, selectedId);
        let destSection: CacSectionNode | undefined;
        let insertIndex = -1;

        if (curr && curr.kind === 'reco') {
          destSection = curr.parent;
          insertIndex = curr.i + 1;
        } else if (curr && curr.kind === 'section' && sectionAcceptsReco(curr.n)) {
          destSection = curr.n;
        }

        if (!destSection) {
          destSection =
            draft.tree.find((s) => s.id === (typeof kindOrTpl === 'string' ? defaultSec : kindOrTpl.sec)) ||
            draft.tree.find((s) => s.id === 'n5');
        }

        if (destSection) {
          if (insertIndex >= 0) {
            destSection.children.splice(insertIndex, 0, node);
          } else {
            destSection.children.push(node);
          }
          destSection.open = true;
        }
      }, newId);
      setPanelsCollapsed((prev) => ({ ...prev, D: false }));
      scrollTreeRowIntoView(newId);
    },
    [commitState, scrollTreeRowIntoView, selectedId]
  );

  const handleSetAllOpen = useCallback(
    (open: boolean) => {
      commitState((draft) => {
        draft.tree.forEach((s) => {
          if (s.children.length > 0) s.open = open;
        });
      });
    },
    [commitState]
  );

  const handleToggleSectionOpen = useCallback((sectionId: string) => {
    setState((prev) => {
      const draft = cloneCacState(prev);
      const sec = draft.tree.find((s) => s.id === sectionId);
      if (sec) sec.open = !sec.open;
      return draft;
    });
  }, []);

  const handleToggleSectionOn = useCallback(
    (sectionId: string, checked: boolean) => {
      commitState((draft) => {
        const sec = draft.tree.find((s) => s.id === sectionId);
        if (sec) sec.on = checked;
      });
    },
    [commitState]
  );

  const handleRecoAction = useCallback(
    (recoId: string, action: 'up' | 'dn' | 'dup' | 'del') => {
      if (action === 'dup') {
        const dupId = nextCacRecoId();
        commitState((draft) => {
          const found = findCacNode(draft.tree, recoId);
          if (!found || found.kind !== 'reco') return;
          const copy: CacRecoNode = {
            ...(JSON.parse(JSON.stringify(found.n)) as CacRecoNode),
            id: dupId,
            ref: nextCacRef(draft, found.n.kind),
          };
          delete copy.tpl;
          found.list.splice(found.i + 1, 0, copy);
        }, dupId);
        return;
      }

      commitState((draft) => {
        const found = findCacNode(draft.tree, recoId);
        if (!found || found.kind !== 'reco') return;
        if (action === 'del') {
          found.list.splice(found.i, 1);
          if (selectedId === recoId) setSelectedId(null);
        } else if (action === 'up' && found.i > 0) {
          const tmp = found.list[found.i - 1];
          found.list[found.i - 1] = found.list[found.i];
          found.list[found.i] = tmp;
        } else if (action === 'dn' && found.i < found.list.length - 1) {
          const tmp = found.list[found.i + 1];
          found.list[found.i + 1] = found.list[found.i];
          found.list[found.i] = tmp;
        }
      });
    },
    [commitState, selectedId]
  );

  // Drag & Drop handlers
  const resolveDropPosition = useCallback(
    (targetId: string, e: DragEvent<HTMLDivElement>): 'before' | 'after' | 'inside' | null => {
      const drag = dragItemRef.current;
      if (!drag) return null;
      if (drag.kind === 'reco' && drag.recoId === targetId) return null;

      const found = findCacNode(state.tree, targetId);
      if (!found) return null;

      if (found.kind === 'section') {
        return sectionAcceptsReco(found.n) ? 'inside' : null;
      }
      if (!sectionAcceptsReco(found.parent)) return null;
      const rect = e.currentTarget.getBoundingClientRect();
      return rect.height > 0 && (e.clientY - rect.top) / rect.height < 0.5 ? 'before' : 'after';
    },
    [state.tree]
  );

  const handleRowDrop = useCallback(
    (targetId: string, e: DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      const drag = dragItemRef.current;
      const pos = resolveDropPosition(targetId, e);
      dragItemRef.current = null;
      setDropTarget(null);
      if (!drag || !pos) return;

      if (drag.kind === 'lib') {
        const tpl = CAC_DEFAULT_RECOS.find((t) => t.id === drag.tplId);
        if (!tpl) return;
        const newId = nextCacRecoId();
        commitState((draft) => {
          const node: CacRecoNode = { ...createRecoFromTemplate(draft, tpl), id: newId };
          const tg = findCacNode(draft.tree, targetId);
          if (!tg) return;
          if (tg.kind === 'section') {
            tg.n.children.push(node);
            tg.n.open = true;
          } else {
            tg.list.splice(tg.i + (pos === 'after' ? 1 : 0), 0, node);
          }
        }, newId);
        return;
      }

      commitState((draft) => {
        const src = findCacNode(draft.tree, drag.recoId);
        if (!src || src.kind !== 'reco' || drag.recoId === targetId) return;
        const [moved] = src.list.splice(src.i, 1);
        const tg = findCacNode(draft.tree, targetId);
        if (!tg) {
          src.list.splice(src.i, 0, moved);
          return;
        }
        if (tg.kind === 'section') {
          if (!sectionAcceptsReco(tg.n)) {
            src.list.splice(src.i, 0, moved);
            return;
          }
          tg.n.children.push(moved);
          tg.n.open = true;
        } else {
          tg.list.splice(tg.i + (pos === 'after' ? 1 : 0), 0, moved);
        }
      }, drag.recoId);
    },
    [commitState, resolveDropPosition]
  );

  // Field edit snapshot helper (takes 1 undo snapshot per field editing focus)
  const ensureFieldSnap = useCallback(() => {
    if (!hasSnappedFieldRef.current) {
      hasSnappedFieldRef.current = true;
      pushSnapshot(state);
    }
  }, [pushSnapshot, state]);

  const resetFieldSnap = useCallback(() => {
    hasSnappedFieldRef.current = false;
  }, []);

  // Export handlers
  const handleDownloadWord = useCallback(async () => {
    setIsExportingWord(true);
    setStatusMessage('Génération du Word…');
    try {
      const filename = await downloadCacDocxFile(state);
      setStatusMessage(`Téléchargé : ${filename}`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setStatusMessage(`Échec de la génération : ${msg}`);
    } finally {
      setIsExportingWord(false);
      setExportMenuOpen(false);
    }
  }, [state]);

  const handleDownloadJson = useCallback(() => {
    try {
      const filename = downloadCacJsonFile(state);
      setStatusMessage(`Téléchargé : ${filename}`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setStatusMessage(`Échec : ${msg}`);
    }
    setExportMenuOpen(false);
  }, [state]);

  const handleCopyJson = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(exportJsonText);
      setCopiedJson(true);
      setStatusMessage('JSON copié dans le presse-papiers.');
      window.setTimeout(() => setCopiedJson(false), 1800);
    } catch {
      setStatusMessage('Copie impossible : utilisez Télécharger.');
    }
  }, [exportJsonText]);

  const handleSelectPreviewBlock = useCallback(
    (id: string) => {
      setSelectedId(id);
      const found = findCacNode(state.tree, id);
      if (found && found.kind === 'reco' && !found.parent.open) {
        setState((prev) => {
          const draft = cloneCacState(prev);
          const sec = draft.tree.find((s) => s.id === found.parent.id);
          if (sec) sec.open = true;
          return draft;
        });
      }
      setPanelsCollapsed((prev) => ({ ...prev, M: false, D: false }));
      scrollTreeRowIntoView(id);
    },
    [scrollTreeRowIntoView, state.tree]
  );

  // Dynamic colors for the white paper preview
  const previewBrandStyle = useMemo(
    () =>
      ({
        '--cc': state.cab.couleur || '#7B1E3A',
        '--cp': mixHexWithWhite(state.cab.couleur || '#7B1E3A', 0.9),
        '--cl': mixHexWithWhite(state.cab.couleur || '#7B1E3A', 0.72),
      }) as React.CSSProperties,
    [state.cab.couleur]
  );

  const cabLogoSvgSmall = useMemo(
    () => buildCabinetLogoSvg(state.cab.couleur, state.cab.lettre, 64, false),
    [state.cab.couleur, state.cab.lettre]
  );
  const cabLogoSvgCover = useMemo(
    () => buildCabinetLogoSvg(state.cab.couleur, state.cab.lettre, 70, false),
    [state.cab.couleur, state.cab.lettre]
  );

  // Render preview paragraphs (supporting "# Heading" syntax used in TXT_OPR)
  const renderInterpolatedParas = (rawBody: string) => {
    const filled = interpolateCacVars(rawBody, state);
    return filled
      .split('\n')
      .filter((line) => line.trim())
      .map((line, idx) =>
        line.startsWith('# ') ? (
          <h4 key={idx} className='text-[11.5px] font-bold mt-2 mb-1' style={{ color: 'var(--cc)' }}>
            {line.slice(2)}
          </h4>
        ) : (
          <p key={idx} className='text-[11px] leading-[1.45] mb-1.5 text-justify text-[#241a1e]'>
            {line}
          </p>
        )
      );
  };

  // Group tree sections by p1 / p2 / p3 for Panel M rendering
  const p1Sections = useMemo(() => state.tree.filter((s) => s.part === 'p1'), [state.tree]);
  const p2Sections = useMemo(() => state.tree.filter((s) => s.part === 'p2'), [state.tree]);

  const partGroups: Array<{ key: 'p1' | 'p2' | 'p3'; label: string; sections: CacSectionNode[] }> = [
    { key: 'p1', label: CAC_PARTS.p1, sections: p1Sections },
    { key: 'p2', label: CAC_PARTS.p2, sections: p2Sections },
    { key: 'p3', label: CAC_PARTS.p3, sections: p3Sections },
  ];

  const renderLibSection = (kind: CacRecoKind, heading: string) => {
    const items = CAC_DEFAULT_RECOS.filter((r) => r.kind === kind);
    return (
      <div>
        <div className='text-[11.5px] font-semibold text-[var(--cp-text-muted)] mt-2.5 mb-1.5 px-0.5'>{heading}</div>
        <div className='space-y-1.5'>
          {items.map((tpl) => {
            const used = usedTplIds.has(tpl.id);
            const noteLabel = (state.tree.find((s) => s.id === tpl.sec)?.title || '').split('.')[0];
            return (
              <div
                key={tpl.id}
                draggable
                onDragStart={(e) => {
                  dragItemRef.current = { kind: 'lib', tplId: tpl.id };
                  e.dataTransfer.setData('text/plain', tpl.id);
                  e.dataTransfer.effectAllowed = 'copyMove';
                }}
                onDragEnd={() => {
                  dragItemRef.current = null;
                  setDropTarget(null);
                }}
                className={`flex items-start gap-2 px-2.5 py-2 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] cursor-grab transition-opacity ${
                  used ? 'opacity-55' : 'hover:border-[var(--cp-accent-bg)]'
                }`}
              >
                <span
                  className={`text-[10.5px] font-bold rounded px-1.5 py-0.5 shrink-0 text-white ${
                    tpl.kind === 'cc' ? 'bg-[#2f6fa8]' : 'bg-[#b26a00]'
                  }`}
                >
                  {tpl.kind === 'cc' ? 'CC' : 'CI'}
                </span>
                <div className='min-w-0 flex-1'>
                  <div className='text-[12px] font-semibold text-[var(--cp-text-primary)] leading-tight'>
                    {tpl.ref}
                    <span className='font-normal text-[11px] text-[var(--cp-text-muted)]'> · note {noteLabel}</span>
                  </div>
                  <div className='text-[11px] text-[var(--cp-text-muted)] mt-0.5 leading-snug'>{tpl.titre}</div>
                </div>
                <button
                  type='button'
                  onClick={() => addRecoToSelection(tpl)}
                  title='Ajouter au rapport'
                  aria-label={`Ajouter ${tpl.ref}`}
                  className='w-6 h-6 rounded-md border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] hover:border-[var(--cp-accent-bg)] hover:text-[var(--cp-accent-bg)] flex items-center justify-center shrink-0 cursor-pointer'
                >
                  <Plus className='w-3.5 h-3.5' />
                </button>
              </div>
            );
          })}
        </div>
        <button
          type='button'
          onClick={() => addRecoToSelection(kind)}
          className='mt-2 w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] hover:border-[var(--cp-accent-bg)] px-2.5 py-1.5 text-xs font-medium text-[var(--cp-text-primary)] cursor-pointer'
        >
          <Plus className='w-3.5 h-3.5' />
          <span>{kind === 'cc' ? 'Modèle vierge (comptes)' : 'Modèle vierge (contrôle interne)'}</span>
        </button>
      </div>
    );
  };

  return (
    <div className='flex-1 flex flex-col min-h-0 overflow-hidden bg-[var(--cp-canvas-bg)]'>
      {/* Modeler Header Bar */}
      <div className='shrink-0 px-4 py-2 border-b border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] flex flex-wrap items-center justify-between gap-2'>
        <div className='min-w-0'>
          <div className='text-[15px] font-bold text-[var(--cp-text-primary)] leading-tight truncate'>
            Modélisateur de rapport du commissaire aux comptes
          </div>
          <div className='text-[11px] text-[var(--cp-text-muted)] truncate'>
            Plan du rapport conservé · Recommandations de contrôle des comptes et de contrôle interne comptable (ISA 265 / ISA 705)
          </div>
        </div>

        <div className='flex flex-wrap items-center gap-1.5 shrink-0'>
          {onToggleFullscreen && (
            <button
              type='button'
              onClick={() => void onToggleFullscreen()}
              className='inline-flex items-center gap-1.5 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] hover:border-[var(--cp-accent-bg)] px-2.5 py-1 text-xs font-medium text-[var(--cp-text-primary)] cursor-pointer whitespace-nowrap'
            >
              {isFullscreen ? <Minimize2 className='w-3.5 h-3.5' /> : <Maximize2 className='w-3.5 h-3.5' />}
              <span>{isFullscreen ? 'Mode normal' : 'Plein écran'}</span>
            </button>
          )}

          <button
            type='button'
            onClick={handleToggleFocusMode}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium cursor-pointer whitespace-nowrap ${
              savedFocusPanels
                ? 'border-[var(--cp-accent-bg)] bg-[var(--cp-accent-soft-bg)] text-[var(--cp-text-primary)]'
                : 'border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] hover:border-[var(--cp-accent-bg)] text-[var(--cp-text-primary)]'
            }`}
          >
            <span>{savedFocusPanels ? 'Quitter le focus' : 'Mode focus'}</span>
          </button>

          <button
            type='button'
            disabled={history.length === 0}
            onClick={handleUndo}
            className='inline-flex items-center gap-1 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] hover:border-[var(--cp-accent-bg)] disabled:opacity-40 px-2.5 py-1 text-xs font-medium text-[var(--cp-text-primary)] cursor-pointer disabled:cursor-not-allowed whitespace-nowrap'
          >
            <Undo2 className='w-3.5 h-3.5' />
            <span>Annuler</span>
          </button>

          <button
            type='button'
            onClick={() => {
              setState((prev) => {
                pushSnapshot(prev);
                return createDefaultCacReportState();
              });
              setSelectedId(null);
            }}
            className='inline-flex items-center gap-1 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] hover:border-[var(--cp-accent-bg)] px-2.5 py-1 text-xs font-medium text-[var(--cp-text-primary)] cursor-pointer whitespace-nowrap'
          >
            <RotateCcw className='w-3.5 h-3.5' />
            <span>Exemple Ivoire Choco</span>
          </button>

          <div ref={exportMenuRef} className='relative'>
            <button
              type='button'
              onClick={() => setExportMenuOpen((v) => !v)}
              className='inline-flex items-center gap-1.5 rounded-lg cp-accent-btn px-3 py-1 text-xs font-semibold cursor-pointer whitespace-nowrap'
            >
              <Download className='w-3.5 h-3.5' />
              <span>Exporter</span>
            </button>

            {exportMenuOpen && (
              <div className='absolute right-0 top-full mt-1.5 w-60 rounded-2xl cp-popover py-1.5 z-50 shadow-xl'>
                <button
                  type='button'
                  disabled={isExportingWord}
                  onClick={() => void handleDownloadWord()}
                  className='w-full px-3.5 py-2 text-left text-xs flex items-center gap-2 hover:bg-[var(--cp-sidebar-hover)] text-[var(--cp-text-primary)] cursor-pointer disabled:opacity-50'
                >
                  <FileText className='w-3.5 h-3.5 text-[var(--cp-accent-bg)]' />
                  <span>{isExportingWord ? 'Génération Word…' : 'Télécharger le rapport (.docx)'}</span>
                </button>
                <button
                  type='button'
                  onClick={handleDownloadJson}
                  className='w-full px-3.5 py-2 text-left text-xs flex items-center gap-2 hover:bg-[var(--cp-sidebar-hover)] text-[var(--cp-text-primary)] cursor-pointer'
                >
                  <Braces className='w-3.5 h-3.5 text-[var(--cp-accent-bg)]' />
                  <span>Télécharger le JSON (.json)</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Horizontal Workspace: [A] [B] [M Plan du rapport] [D] [P] [E] + Agent Slides */}
      <div
        ref={onScrollContainerReady}
        className='flex-1 flex min-h-0 overflow-x-auto overflow-y-hidden report-slides-scrollbar p-3 gap-2.5'
      >
        {/* Panel A : Recommandations */}
        <CacPanelShell
          id='A'
          side='left'
          title='Recommandations'
          icon={<BookOpen className='w-4 h-4' />}
          badge={unusedTemplatesCount}
          collapsed={panelsCollapsed.A}
          onToggle={handleTogglePanel}
          expandedWidthClass='w-[310px]'
        >
          <div className='flex-1 overflow-y-auto p-2.5'>
            <p className='text-[11.5px] text-[var(--cp-text-muted)] px-0.5 leading-snug'>
              Modèles de recommandations pour {state.cli.nom}. Un modèle peut être ajouté plusieurs fois ; les modèles déjà dans le plan sont grisés.
            </p>
            {renderLibSection('cc', 'Contrôle des comptes')}
            {renderLibSection('cic', 'Contrôle interne comptable')}
          </div>
        </CacPanelShell>

        {/* Panel B : Cabinet et client */}
        <CacPanelShell
          id='B'
          side='left'
          title='Cabinet et client'
          icon={<Building2 className='w-4 h-4' />}
          badge={2}
          collapsed={panelsCollapsed.B}
          onToggle={handleTogglePanel}
          expandedWidthClass='w-[330px]'
        >
          <div className='flex-1 overflow-y-auto p-2.5 space-y-2.5'>
            <p className='text-[11.5px] text-[var(--cp-text-muted)] px-0.5 leading-snug'>
              Cabinet et client fictifs, à remplacer. Tout le rapport (couverture, signature, en-têtes, Word) se met à jour.
            </p>

            {/* Logo */}
            <div className='rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] p-2.5 space-y-2'>
              <div className='text-xs font-bold text-[var(--cp-text-primary)]'>Logo du cabinet</div>
              <div className='flex items-center gap-3'>
                <div
                  className='w-16 h-16 shrink-0 rounded-xl overflow-hidden flex items-center justify-center'
                  dangerouslySetInnerHTML={{ __html: cabLogoSvgSmall }}
                />
                <div className='flex-1 space-y-1.5'>
                  <label className='block text-[11px] text-[var(--cp-text-muted)]'>
                    Lettre du logo
                    <input
                      type='text'
                      maxLength={1}
                      value={state.cab.lettre}
                      onFocus={ensureFieldSnap}
                      onBlur={resetFieldSnap}
                      onChange={(e) =>
                        setState((prev) => ({
                          ...prev,
                          cab: { ...prev.cab, lettre: e.target.value },
                        }))
                      }
                      className='mt-0.5 w-full rounded-md border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-2 py-1 text-xs text-[var(--cp-text-primary)]'
                    />
                  </label>
                  <label className='block text-[11px] text-[var(--cp-text-muted)]'>
                    Couleur
                    <input
                      type='color'
                      value={state.cab.couleur}
                      onFocus={ensureFieldSnap}
                      onBlur={resetFieldSnap}
                      onChange={(e) =>
                        setState((prev) => ({
                          ...prev,
                          cab: { ...prev.cab, couleur: e.target.value },
                        }))
                      }
                      className='mt-0.5 w-full h-7 rounded-md border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] cursor-pointer'
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Cabinet */}
            <div className='rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] p-2.5 space-y-1.5'>
              <div className='text-xs font-bold text-[var(--cp-text-primary)] mb-1'>Cabinet</div>
              {CABINET_FIELDS.map(([key, label]) => (
                <label key={key} className='block text-[11px] text-[var(--cp-text-muted)]'>
                  {label}
                  <input
                    type='text'
                    value={state.cab[key]}
                    onFocus={ensureFieldSnap}
                    onBlur={resetFieldSnap}
                    onChange={(e) =>
                      setState((prev) => ({
                        ...prev,
                        cab: { ...prev.cab, [key]: e.target.value },
                      }))
                    }
                    className='mt-0.5 w-full rounded-md border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-2 py-1 text-xs text-[var(--cp-text-primary)]'
                  />
                </label>
              ))}
            </div>

            {/* Client & exercice */}
            <div className='rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] p-2.5 space-y-1.5'>
              <div className='text-xs font-bold text-[var(--cp-text-primary)] mb-1'>Client et exercice</div>
              <label className='block text-[11px] text-[var(--cp-text-muted)]'>
                Dénomination
                <input
                  type='text'
                  value={state.cli.nom}
                  onFocus={ensureFieldSnap}
                  onBlur={resetFieldSnap}
                  onChange={(e) =>
                    setState((prev) => ({ ...prev, cli: { ...prev.cli, nom: e.target.value } }))
                  }
                  className='mt-0.5 w-full rounded-md border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-2 py-1 text-xs text-[var(--cp-text-primary)]'
                />
              </label>
              <label className='block text-[11px] text-[var(--cp-text-muted)]'>
                Activité
                <input
                  type='text'
                  value={state.cli.activite}
                  onFocus={ensureFieldSnap}
                  onBlur={resetFieldSnap}
                  onChange={(e) =>
                    setState((prev) => ({ ...prev, cli: { ...prev.cli, activite: e.target.value } }))
                  }
                  className='mt-0.5 w-full rounded-md border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-2 py-1 text-xs text-[var(--cp-text-primary)]'
                />
              </label>
              <div className='grid grid-cols-2 gap-1.5'>
                <label className='block text-[11px] text-[var(--cp-text-muted)]'>
                  Exercice clos le
                  <input
                    type='text'
                    value={state.cli.exercice}
                    onFocus={ensureFieldSnap}
                    onBlur={resetFieldSnap}
                    onChange={(e) =>
                      setState((prev) => ({ ...prev, cli: { ...prev.cli, exercice: e.target.value } }))
                    }
                    className='mt-0.5 w-full rounded-md border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-2 py-1 text-xs text-[var(--cp-text-primary)]'
                  />
                </label>
                <label className='block text-[11px] text-[var(--cp-text-muted)]'>
                  Référentiel
                  <input
                    type='text'
                    value={state.cli.referentiel}
                    onFocus={ensureFieldSnap}
                    onBlur={resetFieldSnap}
                    onChange={(e) =>
                      setState((prev) => ({ ...prev, cli: { ...prev.cli, referentiel: e.target.value } }))
                    }
                    className='mt-0.5 w-full rounded-md border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-2 py-1 text-xs text-[var(--cp-text-primary)]'
                  />
                </label>
              </div>
              <label className='block text-[11px] text-[var(--cp-text-muted)]'>
                Destinataire du rapport
                <input
                  type='text'
                  value={state.cli.destinataire}
                  onFocus={ensureFieldSnap}
                  onBlur={resetFieldSnap}
                  onChange={(e) =>
                    setState((prev) => ({ ...prev, cli: { ...prev.cli, destinataire: e.target.value } }))
                  }
                  className='mt-0.5 w-full rounded-md border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-2 py-1 text-xs text-[var(--cp-text-primary)]'
                />
              </label>
              <div className='grid grid-cols-2 gap-1.5'>
                <label className='block text-[11px] text-[var(--cp-text-muted)]'>
                  Lieu
                  <input
                    type='text'
                    value={state.cli.lieu}
                    onFocus={ensureFieldSnap}
                    onBlur={resetFieldSnap}
                    onChange={(e) =>
                      setState((prev) => ({ ...prev, cli: { ...prev.cli, lieu: e.target.value } }))
                    }
                    className='mt-0.5 w-full rounded-md border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-2 py-1 text-xs text-[var(--cp-text-primary)]'
                  />
                </label>
                <label className='block text-[11px] text-[var(--cp-text-muted)]'>
                  Date du rapport
                  <input
                    type='text'
                    value={state.cli.date_rapport}
                    onFocus={ensureFieldSnap}
                    onBlur={resetFieldSnap}
                    onChange={(e) =>
                      setState((prev) => ({ ...prev, cli: { ...prev.cli, date_rapport: e.target.value } }))
                    }
                    className='mt-0.5 w-full rounded-md border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-2 py-1 text-xs text-[var(--cp-text-primary)]'
                  />
                </label>
              </div>
            </div>

            {/* Mise en page des points d'audit */}
            <div className='rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] p-2.5 space-y-1.5'>
              <div className='text-xs font-bold text-[var(--cp-text-primary)]'>Mise en page des points d’audit</div>
              <label className='block text-[11px] text-[var(--cp-text-muted)]'>
                Aération
                <select
                  value={state.aere}
                  onChange={(e) =>
                    commitState((draft) => {
                      draft.aere = e.target.value as CacSpacingMode;
                      draft.aere_v = 2;
                    })
                  }
                  className='mt-0.5 w-full rounded-md border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-2 py-1 text-xs text-[var(--cp-text-primary)]'
                >
                  <option value='standard'>Standard (compact)</option>
                  <option value='aere'>Aérée (plusieurs points par page)</option>
                  <option value='page'>Un point d’audit (FRAP) par page (recommandé)</option>
                </select>
              </label>
            </div>

            {/* Chiffres financiers */}
            <div className='rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] p-2.5 space-y-1.5'>
              <div className='text-xs font-bold text-[var(--cp-text-primary)]'>Chiffres des états financiers (FCFA)</div>
              {CABINET_FIN_FIELDS.map(([key, label]) => (
                <label key={key} className='block text-[11px] text-[var(--cp-text-muted)]'>
                  {label}
                  <input
                    type='number'
                    value={state.cli[key]}
                    onFocus={ensureFieldSnap}
                    onBlur={resetFieldSnap}
                    onChange={(e) =>
                      setState((prev) => ({
                        ...prev,
                        cli: { ...prev.cli, [key]: parseFloat(e.target.value) || 0 },
                      }))
                    }
                    className='mt-0.5 w-full rounded-md border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-2 py-1 text-xs font-mono tabular-nums text-[var(--cp-text-primary)]'
                  />
                </label>
              ))}
              <label className='block text-[11px] text-[var(--cp-text-muted)]'>
                Seuil de signification (% du résultat net)
                <input
                  type='number'
                  step='0.5'
                  min='0.5'
                  max='20'
                  value={state.cli.seuil}
                  onFocus={ensureFieldSnap}
                  onBlur={resetFieldSnap}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      cli: { ...prev.cli, seuil: parseFloat(e.target.value) || 0 },
                    }))
                  }
                  className='mt-0.5 w-full rounded-md border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-2 py-1 text-xs font-mono tabular-nums text-[var(--cp-text-primary)]'
                />
              </label>
            </div>
          </div>
        </CacPanelShell>

        {/* Central Panel M : Plan du rapport (has its own collapse toggle & rail per §18) */}
        <CacPanelShell
          id='M'
          side='left'
          title='Plan du rapport'
          icon={<ListTree className='w-4 h-4' />}
          badge={recosList.length}
          collapsed={panelsCollapsed.M}
          onToggle={handleTogglePanel}
          isMain={true}
        >
          {/* Tools */}
          <div className='shrink-0 px-3 py-2 border-b border-[var(--cp-border-subtle)] flex flex-wrap items-center gap-1.5'>
            <button
              type='button'
              onClick={() => addRecoToSelection('cc')}
              className='inline-flex items-center gap-1 rounded-lg cp-accent-btn px-2.5 py-1 text-xs font-semibold cursor-pointer'
            >
              <Plus className='w-3.5 h-3.5' />
              <span>Reco contrôle des comptes</span>
            </button>
            <button
              type='button'
              onClick={() => addRecoToSelection('cic')}
              className='inline-flex items-center gap-1 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] hover:border-[var(--cp-accent-bg)] px-2.5 py-1 text-xs font-medium text-[var(--cp-text-primary)] cursor-pointer'
            >
              <Plus className='w-3.5 h-3.5' />
              <span>Reco contrôle interne</span>
            </button>
            <button
              type='button'
              onClick={() => handleSetAllOpen(true)}
              className='inline-flex items-center gap-1 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] hover:border-[var(--cp-accent-bg)] px-2.5 py-1 text-xs font-medium text-[var(--cp-text-secondary)] hover:text-[var(--cp-text-primary)] cursor-pointer'
            >
              <FolderOpen className='w-3.5 h-3.5' />
              <span>Tout déplier</span>
            </button>
            <button
              type='button'
              onClick={() => handleSetAllOpen(false)}
              className='inline-flex items-center gap-1 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] hover:border-[var(--cp-accent-bg)] px-2.5 py-1 text-xs font-medium text-[var(--cp-text-secondary)] hover:text-[var(--cp-text-primary)] cursor-pointer'
            >
              <FolderTree className='w-3.5 h-3.5' />
              <span>Tout replier</span>
            </button>
          </div>

          {/* Syllabus Tree */}
          <div ref={treeContainerRef} className='flex-1 overflow-y-auto p-2.5 space-y-0.5'>
            {partGroups.map((group) => (
              <div key={group.key} className='mb-2'>
                <div className='px-1.5 pt-2 pb-1 text-[11.5px] font-bold text-[var(--cp-accent-bg)]'>
                  {group.label}
                </div>
                {group.sections.map((sec) => {
                  const isSecSelected = selectedId === sec.id;
                  const dropSecCls =
                    dropTarget?.id === sec.id && dropTarget.pos === 'inside'
                      ? 'bg-[var(--cp-accent-soft-bg)] border-[var(--cp-accent-bg)]'
                      : '';
                  return (
                    <div key={sec.id} className={sec.lvl > 1 ? 'ml-5' : ''}>
                      <div
                        data-cac-row-id={sec.id}
                        tabIndex={0}
                        onClick={() => setSelectedId(sec.id)}
                        onDragOver={(e) => {
                          const pos = resolveDropPosition(sec.id, e);
                          if (!pos) return;
                          e.preventDefault();
                          setDropTarget({ id: sec.id, pos });
                        }}
                        onDragLeave={() => {
                          if (dropTarget?.id === sec.id) setDropTarget(null);
                        }}
                        onDrop={(e) => handleRowDrop(sec.id, e)}
                        className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                          isSecSelected
                            ? 'border-[var(--cp-accent-bg)] bg-[var(--cp-sidebar-active)]'
                            : 'border-transparent hover:bg-[var(--cp-sidebar-hover)]'
                        } ${dropSecCls}`}
                      >
                        <button
                          type='button'
                          aria-label={sec.open ? 'Replier' : 'Déplier'}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (sec.children.length > 0) handleToggleSectionOpen(sec.id);
                          }}
                          className='w-4 h-4 flex items-center justify-center text-[var(--cp-text-muted)] shrink-0 cursor-pointer'
                        >
                          {sec.children.length > 0 ? (
                            sec.open ? (
                              <ChevronDown className='w-3.5 h-3.5' />
                            ) : (
                              <ChevronRight className='w-3.5 h-3.5' />
                            )
                          ) : null}
                        </button>

                        <input
                          type='checkbox'
                          checked={sec.on}
                          aria-label={`Inclure ${sec.title}`}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => handleToggleSectionOn(sec.id, e.target.checked)}
                          className='rounded border-[var(--cp-border-subtle)] cursor-pointer shrink-0 accent-[var(--cp-accent-bg)]'
                        />

                        <span
                          className={`flex-1 min-w-0 truncate font-semibold ${
                            sec.on
                              ? 'text-[var(--cp-text-primary)]'
                              : 'text-[var(--cp-text-muted)] line-through opacity-55'
                          }`}
                        >
                          {sec.title}
                        </span>

                        {sec.children.length > 0 && (
                          <span className='px-1.5 py-0.5 rounded-full border border-[var(--cp-border-subtle)] text-[10.5px] font-mono tabular-nums text-[var(--cp-text-muted)] shrink-0'>
                            {sec.children.length} reco
                          </span>
                        )}
                      </div>

                      {sec.open && sec.children.length > 0 && (
                        <div className='ml-5 pl-2 border-l border-dashed border-[var(--cp-border-subtle)] space-y-0.5 my-0.5'>
                          {sec.children.map((reco) => {
                            const isRecoSelected = selectedId === reco.id;
                            const dropCls =
                              dropTarget?.id === reco.id
                                ? dropTarget.pos === 'before'
                                  ? 'shadow-[0_-2px_0_var(--cp-accent-bg)]'
                                  : 'shadow-[0_2px_0_var(--cp-accent-bg)]'
                                : '';
                            return (
                              <div
                                key={reco.id}
                                data-cac-row-id={reco.id}
                                draggable
                                tabIndex={0}
                                onClick={() => setSelectedId(reco.id)}
                                onDragStart={(e) => {
                                  dragItemRef.current = { kind: 'reco', recoId: reco.id };
                                  e.dataTransfer.setData('text/plain', reco.id);
                                  e.dataTransfer.effectAllowed = 'move';
                                }}
                                onDragEnd={() => {
                                  dragItemRef.current = null;
                                  setDropTarget(null);
                                }}
                                onDragOver={(e) => {
                                  const pos = resolveDropPosition(reco.id, e);
                                  if (!pos) return;
                                  e.preventDefault();
                                  setDropTarget({ id: reco.id, pos });
                                }}
                                onDragLeave={() => {
                                  if (dropTarget?.id === reco.id) setDropTarget(null);
                                }}
                                onDrop={(e) => handleRowDrop(reco.id, e)}
                                className={`group flex items-center gap-1.5 px-2 py-1.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                                  isRecoSelected
                                    ? 'border-[var(--cp-accent-bg)] bg-[var(--cp-sidebar-active)]'
                                    : 'border-transparent hover:bg-[var(--cp-sidebar-hover)]'
                                } ${dropCls}`}
                              >
                                <span
                                  className={`text-[10px] font-bold rounded px-1.5 py-0.5 shrink-0 text-white ${
                                    reco.kind === 'cc' ? 'bg-[#2f6fa8]' : 'bg-[#b26a00]'
                                  }`}
                                >
                                  {reco.kind === 'cc' ? 'Comptes' : 'CI compt.'}
                                </span>

                                <div className='flex-1 min-w-0 truncate'>
                                  <strong className='text-[var(--cp-text-primary)]'>{reco.ref}</strong>
                                  <span className='ml-1.5 text-[11px] text-[var(--cp-text-muted)]'>
                                    {reco.titre}
                                  </span>
                                </div>

                                {reco.adj && (
                                  <span className='px-1.5 py-0.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 text-[10px] text-emerald-500 shrink-0'>
                                    ajusté
                                  </span>
                                )}

                                <div className='flex items-center gap-0.5 shrink-0 opacity-35 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity'>
                                  <button
                                    type='button'
                                    aria-label='Monter'
                                    title='Monter'
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleRecoAction(reco.id, 'up');
                                    }}
                                    className='w-5 h-5 rounded hover:bg-[var(--cp-border-subtle)] text-[11px] text-[var(--cp-text-secondary)] cursor-pointer'
                                  >
                                    ↑
                                  </button>
                                  <button
                                    type='button'
                                    aria-label='Descendre'
                                    title='Descendre'
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleRecoAction(reco.id, 'dn');
                                    }}
                                    className='w-5 h-5 rounded hover:bg-[var(--cp-border-subtle)] text-[11px] text-[var(--cp-text-secondary)] cursor-pointer'
                                  >
                                    ↓
                                  </button>
                                  <button
                                    type='button'
                                    aria-label='Dupliquer'
                                    title='Dupliquer'
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleRecoAction(reco.id, 'dup');
                                    }}
                                    className='w-5 h-5 rounded hover:bg-[var(--cp-border-subtle)] text-[11px] text-[var(--cp-text-secondary)] flex items-center justify-center cursor-pointer'
                                  >
                                    <Copy className='w-3 h-3' />
                                  </button>
                                  <button
                                    type='button'
                                    aria-label='Supprimer'
                                    title='Supprimer'
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleRecoAction(reco.id, 'del');
                                    }}
                                    className='w-5 h-5 rounded hover:bg-red-500/15 hover:text-red-500 text-[11px] text-[var(--cp-text-secondary)] flex items-center justify-center cursor-pointer'
                                  >
                                    <Trash2 className='w-3 h-3' />
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Status Footer */}
          <div className='shrink-0 px-3 py-1.5 border-t border-[var(--cp-border-subtle)] text-[11.5px] text-[var(--cp-text-muted)] tabular-nums'>
            {includedSectionsCount} sections incluses · {ccRecos.length} recos comptes · {cicRecos.length} recos contrôle interne
          </div>
        </CacPanelShell>

        {/* Panel D : Détail de la sélection */}
        <CacPanelShell
          id='D'
          side='right'
          title='Détail de la sélection'
          icon={<Edit3 className='w-4 h-4' />}
          badge='✎'
          collapsed={panelsCollapsed.D}
          onToggle={handleTogglePanel}
          expandedWidthClass='w-[360px]'
        >
          <div className='flex-1 overflow-y-auto p-3 space-y-2.5'>
            {!foundSelected ? (
              <p className='text-xs text-[var(--cp-text-muted)] leading-relaxed'>
                Sélectionnez une section du plan ou une recommandation pour la renseigner.
              </p>
            ) : foundSelected.kind === 'section' ? (
              <>
                <div>
                  <div className='text-xs font-bold text-[var(--cp-text-primary)]'>{foundSelected.n.title}</div>
                  <div className='text-[11px] text-[var(--cp-text-muted)] mt-0.5'>
                    {CAC_PARTS[foundSelected.n.part]} · plan de base conservé (titre non modifiable)
                  </div>
                </div>

                <label className='flex items-center gap-2 text-xs text-[var(--cp-text-primary)] cursor-pointer'>
                  <input
                    type='checkbox'
                    checked={foundSelected.n.on}
                    onChange={(e) => handleToggleSectionOn(foundSelected.n.id, e.target.checked)}
                    className='rounded accent-[var(--cp-accent-bg)]'
                  />
                  <span>Inclure cette section dans le rapport</span>
                </label>

                {foundSelected.n.id === 'op' && (
                  <div className='rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] p-2.5 space-y-1.5'>
                    <div className='text-xs font-bold text-[var(--cp-text-primary)]'>Type d’opinion</div>
                    <label className='flex items-center gap-2 text-xs text-[var(--cp-text-primary)] cursor-pointer'>
                      <input
                        type='radio'
                        name='cac_opinion'
                        checked={state.opinion === 'sans'}
                        onChange={() =>
                          commitState((draft) => {
                            draft.opinion = 'sans';
                          })
                        }
                        className='accent-[var(--cp-accent-bg)]'
                      />
                      <span>Sans réserve (texte du rapport de base)</span>
                    </label>
                    <label className='flex items-center gap-2 text-xs text-[var(--cp-text-primary)] cursor-pointer'>
                      <input
                        type='radio'
                        name='cac_opinion'
                        checked={state.opinion === 'avec'}
                        onChange={() =>
                          commitState((draft) => {
                            draft.opinion = 'avec';
                          })
                        }
                        className='accent-[var(--cp-accent-bg)]'
                      />
                      <span>Avec réserve (ISA 705), texte généré</span>
                    </label>
                    <p className='text-[11px] text-[var(--cp-text-muted)] pt-1 tabular-nums'>
                      Anomalies non ajustées : <strong className='text-[var(--cp-text-primary)]'>{formatCacMoney(Math.abs(unadjustedImpact))}</strong> pour un seuil de{' '}
                      <strong className='text-[var(--cp-text-primary)]'>{formatCacMoney(seuilMontant)}</strong>.
                    </p>
                  </div>
                )}

                {foundSelected.n.id === 'op' && state.opinion === 'avec' ? (
                  <p className='text-xs text-[var(--cp-text-muted)] leading-relaxed'>
                    Le texte de l’opinion avec réserve est généré automatiquement à partir des recommandations non ajustées.
                  </p>
                ) : (
                  <label className='block text-[11px] text-[var(--cp-text-muted)]'>
                    <span>
                      Texte de la section (variables : {'{{client}}'}, {'{{date_cloture}}'}, {'{{total_bilan}}'},{' '}
                      {'{{produits}}'}, {'{{resultat}}'}, {'{{re}}'}, {'{{cabinet}}'}, {'{{associe}}'}, {'{{adresse}}'}…)
                    </span>
                    <textarea
                      value={foundSelected.n.body}
                      onFocus={ensureFieldSnap}
                      onBlur={resetFieldSnap}
                      onChange={(e) => {
                        const val = e.target.value;
                        const secId = foundSelected.n.id;
                        setState((prev) => {
                          const draft = cloneCacState(prev);
                          const sec = draft.tree.find((s) => s.id === secId);
                          if (sec) sec.body = val;
                          return draft;
                        });
                      }}
                      className='mt-1 w-full min-h-[210px] rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] p-2 text-xs text-[var(--cp-text-primary)] leading-relaxed resize-y'
                    />
                  </label>
                )}
              </>
            ) : (
              <>
                <div className='grid grid-cols-2 gap-2'>
                  <label className='block text-[11px] text-[var(--cp-text-muted)]'>
                    Référence
                    <input
                      type='text'
                      value={foundSelected.n.ref}
                      onFocus={ensureFieldSnap}
                      onBlur={resetFieldSnap}
                      onChange={(e) => {
                        const val = e.target.value;
                        const rid = foundSelected.n.id;
                        setState((prev) => {
                          const draft = cloneCacState(prev);
                          const f = findCacNode(draft.tree, rid);
                          if (f && f.kind === 'reco') f.n.ref = val;
                          return draft;
                        });
                      }}
                      className='mt-0.5 w-full rounded-md border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] px-2 py-1 text-xs text-[var(--cp-text-primary)]'
                    />
                  </label>

                  <label className='block text-[11px] text-[var(--cp-text-muted)]'>
                    Section
                    <select
                      value={foundSelected.parent.id}
                      onChange={(e) => {
                        const targetSecId = e.target.value;
                        const rid = foundSelected.n.id;
                        commitState((draft) => {
                          const f = findCacNode(draft.tree, rid);
                          if (!f || f.kind !== 'reco') return;
                          const [moved] = f.list.splice(f.i, 1);
                          const dest = draft.tree.find((s) => s.id === targetSecId);
                          if (dest) {
                            dest.children.push(moved);
                            dest.open = true;
                          }
                        });
                      }}
                      className='mt-0.5 w-full rounded-md border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] px-2 py-1 text-xs text-[var(--cp-text-primary)]'
                    >
                      {p3Sections.map((sec) => (
                        <option key={sec.id} value={sec.id}>
                          {sec.title.slice(0, 34)}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                {CAC_RECO_KIND_META[foundSelected.n.kind].fields.map((field) => (
                  <label key={field.key} className='block text-[11px] text-[var(--cp-text-muted)]'>
                    {field.label}
                    <textarea
                      value={String(foundSelected.n[field.key] || '')}
                      onFocus={ensureFieldSnap}
                      onBlur={resetFieldSnap}
                      onChange={(e) => {
                        const val = e.target.value;
                        const rid = foundSelected.n.id;
                        setState((prev) => {
                          const draft = cloneCacState(prev);
                          const f = findCacNode(draft.tree, rid);
                          if (f && f.kind === 'reco') {
                            f.n[field.key] = val;
                          }
                          return draft;
                        });
                      }}
                      className={`mt-0.5 w-full rounded-md border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] p-2 text-xs text-[var(--cp-text-primary)] leading-relaxed resize-y ${
                        field.key === 'titre' ? 'min-h-[54px]' : 'min-h-[108px]'
                      }`}
                    />
                  </label>
                ))}

                {foundSelected.n.kind === 'cc' && (
                  <>
                    <div className='grid grid-cols-2 gap-2'>
                      <label className='block text-[11px] text-[var(--cp-text-muted)]'>
                        Montant de l’ajustement (FCFA)
                        <input
                          type='number'
                          value={foundSelected.n.montant}
                          onFocus={ensureFieldSnap}
                          onBlur={resetFieldSnap}
                          onChange={(e) => {
                            const val = parseFloat(e.target.value) || 0;
                            const rid = foundSelected.n.id;
                            setState((prev) => {
                              const draft = cloneCacState(prev);
                              const f = findCacNode(draft.tree, rid);
                              if (f && f.kind === 'reco') f.n.montant = val;
                              return draft;
                            });
                          }}
                          className='mt-0.5 w-full rounded-md border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] px-2 py-1 text-xs font-mono tabular-nums text-[var(--cp-text-primary)]'
                        />
                      </label>
                      <label className='block text-[11px] text-[var(--cp-text-muted)]'>
                        Impact résultat (négatif = baisse)
                        <input
                          type='number'
                          value={foundSelected.n.impact}
                          onFocus={ensureFieldSnap}
                          onBlur={resetFieldSnap}
                          onChange={(e) => {
                            const val = parseFloat(e.target.value) || 0;
                            const rid = foundSelected.n.id;
                            setState((prev) => {
                              const draft = cloneCacState(prev);
                              const f = findCacNode(draft.tree, rid);
                              if (f && f.kind === 'reco') f.n.impact = val;
                              return draft;
                            });
                          }}
                          className='mt-0.5 w-full rounded-md border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] px-2 py-1 text-xs font-mono tabular-nums text-[var(--cp-text-primary)]'
                        />
                      </label>
                    </div>

                    <label className='flex items-center gap-2 text-xs text-[var(--cp-text-primary)] cursor-pointer pt-1'>
                      <input
                        type='checkbox'
                        checked={foundSelected.n.adj}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          const rid = foundSelected.n.id;
                          commitState((draft) => {
                            const f = findCacNode(draft.tree, rid);
                            if (f && f.kind === 'reco') f.n.adj = checked;
                          });
                        }}
                        className='rounded accent-[var(--cp-accent-bg)]'
                      />
                      <span>Ajustement comptabilisé par l’entité (exclu des anomalies non corrigées)</span>
                    </label>
                  </>
                )}
              </>
            )}
          </div>
        </CacPanelShell>

        {/* Panel P : Aperçu du rapport */}
        <CacPanelShell
          id='P'
          side='right'
          title='Aperçu du rapport'
          icon={<Eye className='w-4 h-4' />}
          badge={4}
          collapsed={panelsCollapsed.P}
          onToggle={handleTogglePanel}
          expandedWidthClass='w-[540px]'
        >
          <div className='shrink-0 px-3 py-2 border-b border-[var(--cp-border-subtle)] flex items-center gap-2 text-xs text-[var(--cp-text-muted)]'>
            <span className='w-2 h-2 rounded-full bg-[#2e7d32] animate-pulse motion-reduce:animate-none shrink-0' />
            <span className='truncate'>Synchronisé en temps réel · cliquez un bloc pour le retrouver dans le plan</span>
          </div>

          {/* Live A4 White-Paper Preview */}
          <div className='flex-1 overflow-y-auto p-3 space-y-3 bg-[var(--cp-canvas-bg)]' style={previewBrandStyle}>
            {/* Page 1 : Couverture */}
            <div className='bg-white text-[#241a1e] border border-[#dcc7cf] rounded shadow-sm aspect-[210/297] flex flex-col items-center text-center px-8 py-10 relative'>
              <div className='w-[70px] h-[70px]' dangerouslySetInnerHTML={{ __html: cabLogoSvgCover }} />
              <div className='text-[20px] font-bold mt-2' style={{ color: 'var(--cc)' }}>
                {state.cab.nom}
              </div>
              <div className='text-[10px] text-[#666666] tracking-[0.06em] mt-0.5'>{state.cab.tag}</div>

              <div className='mt-auto text-[25px] font-bold leading-tight' style={{ color: 'var(--cc)' }}>
                {state.cli.nom}
              </div>
              <div className='text-[13px] italic mt-1.5 mb-5 text-[#241a1e]'>
                Exercice clos le {state.cli.exercice}
              </div>

              <div
                className='text-[14.5px] font-bold pt-3 w-[86%] border-t-2 leading-snug'
                style={{ color: 'var(--cc)', borderColor: 'var(--cc)' }}
              >
                RAPPORT DE L’AUDITEUR INDEPENDANT
                <br />
                SUR LES ETATS FINANCIERS
              </div>

              <div className='mt-auto text-[9.5px] text-[#666666] leading-relaxed'>
                <div>{state.cab.adresse}</div>
                <div>
                  {state.cab.bp} · {state.cab.ville}, {state.cab.pays}
                </div>
                <div>
                  {state.cab.tel} · {state.cab.mail}
                </div>
              </div>
            </div>

            {/* Page 2 : Rapport de l'auditeur indépendant */}
            <div className='bg-white text-[#241a1e] border border-[#dcc7cf] rounded shadow-sm px-9 py-8'>
              <div
                className='text-[9px] text-right border-b pb-1 mb-4'
                style={{ color: 'var(--cc)', borderColor: '#d9bfc8' }}
              >
                Rapport de l’auditeur indépendant — {state.cli.nom} — Exercice clos le {state.cli.exercice}
              </div>

              <h2 className='text-[15px] font-bold text-center leading-snug mb-1' style={{ color: 'var(--cc)' }}>
                RAPPORT DE L’AUDITEUR INDEPENDANT
                <br />
                SUR LES ETATS FINANCIERS
              </h2>
              <p className='text-[11px] italic text-center mb-3 text-[#241a1e]'>
                Exercice clos le {state.cli.exercice}
              </p>

              {(() => {
                const dest = state.tree.find((s) => s.id === 'dest');
                if (!dest || !dest.on) return null;
                return (
                  <p
                    onClick={() => handleSelectPreviewBlock('dest')}
                    className={`text-[11px] font-bold mb-3 cursor-pointer ${
                      selectedId === 'dest' ? 'outline-2 outline-offset-2' : ''
                    }`}
                    style={selectedId === 'dest' ? { outlineColor: 'var(--cc)', outlineStyle: 'solid' } : undefined}
                  >
                    {interpolateCacVars(dest.body, state)}
                  </p>
                );
              })()}

              {['intro', 'dir', 'aud', 'op'].map((id) => {
                const sec = state.tree.find((s) => s.id === id);
                if (!sec || !sec.on) return null;
                return (
                  <div
                    key={sec.id}
                    onClick={() => handleSelectPreviewBlock(sec.id)}
                    className={`cursor-pointer rounded-sm ${selectedId === sec.id ? 'outline-2 outline-offset-2' : ''}`}
                    style={selectedId === sec.id ? { outlineColor: 'var(--cc)', outlineStyle: 'solid' } : undefined}
                  >
                    <h3 className='text-[12.5px] font-bold mt-3 mb-1' style={{ color: 'var(--cc)' }}>
                      {sec.title}
                    </h3>
                    {renderInterpolatedParas(getSectionEffectiveBody(sec, state))}
                  </div>
                );
              })}

              {(() => {
                const sig = state.tree.find((s) => s.id === 'sig');
                if (!sig || !sig.on) return null;
                return (
                  <div
                    onClick={() => handleSelectPreviewBlock('sig')}
                    className={`mt-4 text-[11px] leading-snug cursor-pointer ${
                      selectedId === 'sig' ? 'outline-2 outline-offset-2' : ''
                    }`}
                    style={selectedId === 'sig' ? { outlineColor: 'var(--cc)', outlineStyle: 'solid' } : undefined}
                  >
                    {interpolateCacVars(sig.body, state)
                      .split('\n')
                      .map((line, i) => (
                        <p key={i} className={i === 1 ? 'font-bold' : ''}>
                          {line}
                        </p>
                      ))}
                  </div>
                );
              })()}

              <div className='text-[9px] text-[#888888] text-center mt-4 pt-1.5 border-t border-[#eeeeee]'>
                {state.cab.nom} · {state.cab.ville}
              </div>
            </div>

            {/* Page 3 : États financiers annuels */}
            <div className='bg-white text-[#241a1e] border border-[#dcc7cf] rounded shadow-sm px-9 py-8'>
              <div
                className='text-[9px] text-right border-b pb-1 mb-4'
                style={{ color: 'var(--cc)', borderColor: '#d9bfc8' }}
              >
                Rapport de l’auditeur indépendant — {state.cli.nom} — Exercice clos le {state.cli.exercice}
              </div>

              <h2 className='text-[15px] font-bold text-center mb-1' style={{ color: 'var(--cc)' }}>
                ÉTATS FINANCIERS ANNUELS
              </h2>
              <p className='text-[11px] italic text-center mb-3 text-[#241a1e]'>
                Exercice clos le {state.cli.exercice}
              </p>

              {['bil', 'cr', 'tre'].map((id) => {
                const sec = state.tree.find((s) => s.id === id);
                if (!sec || !sec.on) return null;
                return (
                  <div
                    key={sec.id}
                    onClick={() => handleSelectPreviewBlock(sec.id)}
                    className='cursor-pointer mb-2.5'
                    style={
                      selectedId === sec.id
                        ? { outlineColor: 'var(--cc)', outlineStyle: 'solid', outlineWidth: '2px', outlineOffset: '2px' }
                        : undefined
                    }
                  >
                    <h3 className='text-[12.5px] font-bold mb-1' style={{ color: 'var(--cc)' }}>
                      {sec.title}
                    </h3>
                    <p className='text-[11px] italic text-[#888888]'>{interpolateCacVars(sec.body, state)}</p>
                  </div>
                );
              })}

              <div className='text-[9px] text-[#888888] text-center mt-4 pt-1.5 border-t border-[#eeeeee]'>
                {state.cab.nom} · {state.cab.ville}
              </div>
            </div>

            {/* Page 4 : Notes aux états financiers annuels & points d'audit */}
            <div className='bg-white text-[#241a1e] border border-[#dcc7cf] rounded shadow-sm px-9 py-8'>
              <div
                className='text-[9px] text-right border-b pb-1 mb-4'
                style={{ color: 'var(--cc)', borderColor: '#d9bfc8' }}
              >
                Rapport de l’auditeur indépendant — {state.cli.nom} — Exercice clos le {state.cli.exercice}
              </div>

              <h2 className='text-[15px] font-bold text-center mb-4' style={{ color: 'var(--cc)' }}>
                NOTES AUX ÉTATS FINANCIERS ANNUELS
              </h2>

              {p3Sections
                .filter((s) => s.on)
                .map((sec) => (
                  <div key={sec.id} className='mb-3'>
                    <div
                      onClick={() => handleSelectPreviewBlock(sec.id)}
                      className={`cursor-pointer ${sec.lvl > 1 ? 'ml-2.5 text-[11.5px]' : 'text-[12.5px]'} font-bold mt-2 mb-1`}
                      style={{
                        color: 'var(--cc)',
                        ...(selectedId === sec.id
                          ? { outlineColor: 'var(--cc)', outlineStyle: 'solid', outlineWidth: '2px', outlineOffset: '2px' }
                          : {}),
                      }}
                    >
                      {sec.title}
                    </div>
                    {renderInterpolatedParas(sec.body)}

                    {sec.children.map((reco, recoIdx) => {
                      const meta = CAC_RECO_KIND_META[reco.kind];
                      const ptNo = computePointNumber(state, reco.id);
                      const spacingCls =
                        state.aere === 'page'
                          ? recoIdx > 0
                            ? 'mt-10 pt-4 border-t-2 border-dashed border-[#c9a3b0]'
                            : 'mt-3'
                          : state.aere === 'aere'
                            ? recoIdx > 0
                              ? 'mt-6 pt-5 border-t border-[#e0cdd4]'
                              : 'mt-4'
                            : 'mt-3 mb-3';

                      return (
                        <div
                          key={reco.id}
                          onClick={() => handleSelectPreviewBlock(reco.id)}
                          className={`cursor-pointer ${spacingCls}`}
                          style={
                            selectedId === reco.id
                              ? {
                                  outlineColor: 'var(--cc)',
                                  outlineStyle: 'solid',
                                  outlineWidth: '2px',
                                  outlineOffset: '3px',
                                }
                              : undefined
                          }
                        >
                          {state.aere === 'page' && recoIdx > 0 && (
                            <div className='text-[8px] text-[#b08a97] text-right -mt-3 mb-2'>Saut de page</div>
                          )}
                          <div className='text-[12.5px] font-bold leading-snug' style={{ color: 'var(--cc)' }}>
                            {ptNo}. {reco.titre}
                          </div>
                          <div className='text-[9px] text-[#888888] italic mt-0.5 mb-2'>
                            Réf. {reco.ref} · {meta.etape} · {meta.norme}
                          </div>

                          {buildRecoAuditBlocks(reco).map((blk, bIdx) => (
                            <div key={bIdx} className='mb-2'>
                              <div className='text-[11px] font-bold mt-2 mb-0.5' style={{ color: 'var(--cc)' }}>
                                {blk.label}
                              </div>
                              {blk.intro && <p className='text-[11px] leading-[1.48] mb-1 text-justify'>{blk.intro}</p>}
                              {blk.paras.map((p, pIdx) => (
                                <p key={pIdx} className='text-[11px] leading-[1.48] mb-1.5 text-justify'>
                                  {p}
                                </p>
                              ))}
                              {blk.items.length > 0 && (
                                <ul className='list-disc pl-5 space-y-1 text-[11px] leading-[1.48] text-justify'>
                                  {blk.items.map((it, itIdx) => (
                                    <li key={itIdx}>{it}</li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          ))}
                        </div>
                      );
                    })}
                  </div>
                ))}

              <div className='text-[9px] text-[#888888] text-center mt-4 pt-1.5 border-t border-[#eeeeee]'>
                {state.cab.nom} · {state.cab.ville}
              </div>
            </div>
          </div>
        </CacPanelShell>

        {/* Panel E : Synthèse et export */}
        <CacPanelShell
          id='E'
          side='right'
          title='Synthèse et export'
          icon={<Sigma className='w-4 h-4' />}
          badge={warnings.length > 0 ? `${warnings.length}!` : 'OK'}
          collapsed={panelsCollapsed.E}
          onToggle={handleTogglePanel}
          expandedWidthClass='w-[350px]'
        >
          <div className='flex-1 overflow-y-auto p-3 space-y-3'>
            {/* Synthesis table */}
            <div className='rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] p-2.5 text-xs'>
              <table className='w-full border-collapse'>
                <tbody className='divide-y divide-[var(--cp-border-subtle)]'>
                  <tr>
                    <td className='py-1 text-[var(--cp-text-secondary)]'>Recommandations contrôle des comptes</td>
                    <td className='py-1 text-right font-bold tabular-nums text-[var(--cp-text-primary)]'>{ccRecos.length}</td>
                  </tr>
                  <tr>
                    <td className='py-1 text-[var(--cp-text-secondary)]'>Recommandations contrôle interne comptable</td>
                    <td className='py-1 text-right font-bold tabular-nums text-[var(--cp-text-primary)]'>{cicRecos.length}</td>
                  </tr>
                  <tr>
                    <td className='py-1 text-[var(--cp-text-secondary)]'>Total des ajustements proposés</td>
                    <td className='py-1 text-right font-bold tabular-nums text-[var(--cp-text-primary)]'>
                      {formatCacMoney(totalAdjustments)}
                    </td>
                  </tr>
                  <tr>
                    <td className='py-1 text-[var(--cp-text-secondary)]'>Impact non ajusté sur le résultat</td>
                    <td
                      className={`py-1 text-right font-bold tabular-nums ${
                        isOverThreshold ? 'text-red-500' : 'text-[var(--cp-text-primary)]'
                      }`}
                    >
                      {formatCacMoney(unadjustedImpact)}
                    </td>
                  </tr>
                  <tr>
                    <td className='py-1 text-[var(--cp-text-secondary)]'>
                      Seuil de signification ({state.cli.seuil} %)
                    </td>
                    <td className='py-1 text-right font-bold tabular-nums text-[var(--cp-text-primary)]'>
                      {formatCacMoney(seuilMontant)}
                    </td>
                  </tr>
                  <tr>
                    <td className='py-1 text-[var(--cp-text-secondary)]'>Opinion retenue</td>
                    <td className='py-1 text-right font-bold text-[var(--cp-text-primary)]'>
                      {state.opinion === 'avec' ? 'Avec réserve' : 'Sans réserve'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Quality checks */}
            {warnings.length === 0 ? (
              <div className='flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-500'>
                <CheckCircle2 className='w-4 h-4 shrink-0' />
                <span>Rapport complet.</span>
              </div>
            ) : (
              <div className='rounded-xl border border-amber-500/35 bg-amber-500/10 p-2.5 space-y-1'>
                <div className='flex items-center gap-1.5 text-xs font-bold text-amber-500'>
                  <AlertTriangle className='w-3.5 h-3.5 shrink-0' />
                  <span>{warnings.length} point(s) à vérifier</span>
                </div>
                {warnings.slice(0, 8).map((w, idx) => (
                  <div key={idx} className='text-[11px] text-amber-400 leading-snug'>
                    • {w}
                  </div>
                ))}
                {warnings.length > 8 && (
                  <div className='text-[11px] text-amber-400'>… et {warnings.length - 8} autres</div>
                )}
              </div>
            )}

            {/* Action buttons */}
            <div className='flex flex-wrap gap-1.5'>
              <button
                type='button'
                disabled={isExportingWord}
                onClick={() => void handleDownloadWord()}
                className='inline-flex items-center gap-1.5 rounded-lg cp-accent-btn px-3 py-1.5 text-xs font-semibold cursor-pointer disabled:opacity-50'
              >
                <Download className='w-3.5 h-3.5' />
                <span>{isExportingWord ? 'Génération…' : 'Télécharger le rapport (.docx)'}</span>
              </button>

              <button
                type='button'
                onClick={handleDownloadJson}
                className='inline-flex items-center gap-1.5 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] hover:border-[var(--cp-accent-bg)] px-2.5 py-1.5 text-xs font-medium text-[var(--cp-text-primary)] cursor-pointer'
              >
                <Braces className='w-3.5 h-3.5' />
                <span>Télécharger le JSON</span>
              </button>

              <button
                type='button'
                onClick={() => void handleCopyJson()}
                className='inline-flex items-center gap-1.5 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] hover:border-[var(--cp-accent-bg)] px-2.5 py-1.5 text-xs font-medium text-[var(--cp-text-primary)] cursor-pointer'
              >
                {copiedJson ? <Check className='w-3.5 h-3.5 text-emerald-500' /> : <Copy className='w-3.5 h-3.5' />}
                <span>{copiedJson ? 'Copié' : 'Copier le JSON'}</span>
              </button>
            </div>

            {statusMessage && <div className='text-[11.5px] text-[var(--cp-text-muted)]'>{statusMessage}</div>}

            <pre className='max-h-[220px] overflow-auto rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] p-2.5 text-[11px] font-mono text-[var(--cp-text-secondary)] whitespace-pre-wrap break-all'>
              {exportJsonText.slice(0, 2500)}
              {exportJsonText.length > 2500 ? '\n…' : ''}
            </pre>
          </div>
        </CacPanelShell>

        {/* Agent Modélisateur slides */}
        {extraSlidesSlot}
      </div>
    </div>
  );
};

export default CacReportModelerView;
