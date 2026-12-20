import React, { useEffect, useState } from 'react';
import { ChevronsDownUp, ChevronsUpDown, Trash2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkBreaks from 'remark-breaks';
import rehypeRaw from 'rehype-raw';
import CiaAccordionRenderer, { type CiaSection } from './CiaAccordionRenderer';
import CiaQcmAccordionRenderer from './CiaQcmAccordionRenderer';
import HeatmapRisqueRenderer from './HeatmapRisqueRenderer';
import PapierTravailRenderer from './PapierTravailRenderer';
import type { PapierTravailData } from '../services/claraPapierTravailService';
import TableToolbarWrapper from './TableToolbarWrapper';
import AgentDashboardRenderer, { type DashboardVizPayload } from './AgentDashboardRenderer';
import { MissionStepTableViewer } from './MissionStepTableViewer';
import type { ClientSessionConfig, WorkflowTreeNode } from '../types/workflow';
import type { ParsedBaseTable } from '../utils/missionStepsFormatData';
import type { MissionStepDocumentData } from '../types/missionStepDocument';
import { tablesToMarkdown } from '../utils/eAuditSqliteStore';

export interface DocTemplatePayload {
  nodeMeta?: {
    id?: string;
    label?: string;
    phase?: string;
    reference?: string;
    norme?: string;
    preferredFormat?: 'word-tables' | 'word-report' | 'excel' | 'excel-multi';
    designMode?: 'auto' | 'with-design' | 'without-design';
  };
  tables: ParsedBaseTable[];
  document?: MissionStepDocumentData | null;
  initialViewMode?: 'tables' | 'document';
}

export type Case52Section = {
  index: number;
  title: string;
  etapeName: string;
  commandeNo?: number;
  processus?: string;
  reference?: string;
  norme?: string;
  phase?: string;
  source?: string;
  content: string;
  format?: string;
};

export type Case52AccordionPayload = {
  title?: string;
  sections: Case52Section[];
};

type Case52AccordionRendererProps = {
  data: Case52AccordionPayload;
  isDark?: boolean;
  messageId: string;
  userSession?: ClientSessionConfig;
  onSaveTableChanges?: (messageId: string, updatedHtml?: string) => void;
  onUpdateMessageContent?: (messageId: string, nextContent: string) => void;
  onSendMessageToChat?: (content: string) => void;
};

function tryParseJson<T>(raw: string): T | null {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

const Case52PanelHeader: React.FC<{
  title: string;
  subtitle?: string;
  badge?: string;
  isOpen: boolean;
  onToggle: () => void;
  isDark: boolean;
  index: number;
  totalPanels: number;
  sectionId: string;
  rightAction?: React.ReactNode;
}> = ({ title, subtitle, badge, isOpen, onToggle, isDark, index, totalPanels, sectionId, rightAction }) => {
  const isFirst = index === 0;
  const isLast = index === totalPanels - 1;
  const activeGradient = 'var(--eaudit-accordion-cover-bg, #6b1102)';

  return (
    <div
      style={{
        background: isOpen ? activeGradient : 'var(--eaudit-accordion-header-closed-bg)',
        color: isOpen ? '#ffffff' : isDark ? 'var(--eaudit-accordion-header-closed-text)' : '#6b1102',
        borderTop: isFirst ? 'none' : isOpen ? '1px solid rgba(255, 255, 255, 0.2)' : '1px solid var(--eaudit-accordion-border)',
        display: 'flex',
        alignItems: 'center',
        borderRadius: isFirst ? '8px 8px 0 0' : isLast && !isOpen ? '0 0 8px 8px' : '0',
      }}
    >
      <button
        type='button'
        data-case52-toggle={sectionId}
        onClick={onToggle}
        style={{
          background: 'transparent',
          color: 'inherit',
          cursor: 'pointer',
          padding: rightAction ? '13px 6px 13px 18px' : '13px 18px',
          flex: 1,
          minWidth: 0,
          textAlign: 'left',
          border: 'none',
          outline: 'none',
          fontSize: '14px',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
        }}
        aria-expanded={isOpen}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', minWidth: 0, flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 700, lineHeight: 1.35 }}>{title}</span>
            {badge && (
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  padding: '2px 7px',
                  borderRadius: '4px',
                  background: isOpen ? 'rgba(255,255,255,0.18)' : isDark ? 'rgba(255,255,255,0.12)' : '#f1e5e8',
                  color: isOpen ? '#ffffff' : isDark ? '#fda4af' : '#6b1102',
                  whiteSpace: 'nowrap',
                }}
              >
                {badge}
              </span>
            )}
          </div>
          {subtitle && (
            <span
              style={{
                fontSize: '11.5px',
                fontWeight: 400,
                color: isOpen ? 'rgba(255,255,255,0.86)' : 'var(--cp-text-muted, #475569)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
              title={subtitle}
            >
              {subtitle}
            </span>
          )}
        </div>
        {!rightAction && <span style={{ fontSize: '19px', fontWeight: 400, lineHeight: 1, minWidth: '20px', textAlign: 'center', flexShrink: 0 }}>{isOpen ? '−' : '+'}</span>}
      </button>
      {rightAction && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', paddingRight: '14px', flexShrink: 0 }}>
          {rightAction}
          <button
            type='button'
            onClick={onToggle}
            aria-label={isOpen ? 'Replier la section' : 'Déplier la section'}
            style={{
              background: 'transparent',
              color: 'inherit',
              border: 'none',
              cursor: 'pointer',
              fontSize: '19px',
              fontWeight: 400,
              lineHeight: 1,
              minWidth: '22px',
              padding: '4px',
              textAlign: 'center',
            }}
          >
            {isOpen ? '−' : '+'}
          </button>
        </div>
      )}
    </div>
  );
};

export const Case52SectionContent: React.FC<{
  section: Case52Section;
  isDark: boolean;
  messageId: string;
  userSession?: ClientSessionConfig;
  onSaveTableChanges?: (messageId: string, updatedHtml?: string) => void;
  onUpdateSectionContent?: (sectionIndex: number, nextSectionContent: string) => void;
  onSendMessageToChat?: (content: string) => void;
}> = ({ section, isDark, messageId, userSession, onSaveTableChanges, onUpdateSectionContent, onSendMessageToChat }) => {
  const content = section.content || '';

  useEffect(() => {
    if (!content.startsWith('__') && /nature[\s_]+de[\s_]+test/i.test(content)) {
      const timer = window.setTimeout(() => {
        window.dispatchEvent(
          new CustomEvent('papierTravailRendered', {
            detail: { messageId, sectionIndex: section.index, timestamp: Date.now() },
          })
        );
      }, 60);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [content, messageId, section.index]);

  if (content.startsWith('__HEATMAP_RISQUE_ACCORDION__')) {
    const json = tryParseJson<unknown>(content.slice('__HEATMAP_RISQUE_ACCORDION__'.length));
    if (json) return <HeatmapRisqueRenderer data={json} isDark={isDark} />;
  }
  if (content.startsWith('__PAPIER_TRAVAIL__')) {
    const json = tryParseJson<PapierTravailData>(content.slice('__PAPIER_TRAVAIL__'.length));
    if (json) return <PapierTravailRenderer data={json} messageId={messageId} onSaveTableChanges={onSaveTableChanges} embedded />;
  }
  if (content.startsWith('__CIA_ACCORDION__')) {
    const json = tryParseJson<CiaSection[]>(content.slice('__CIA_ACCORDION__'.length));
    if (json) return <CiaAccordionRenderer data={json} isDark={isDark} variant='cia' />;
  }
  if (content.startsWith('__CIA_METHODO_ACCORDION__')) {
    const json = tryParseJson<CiaSection[]>(content.slice('__CIA_METHODO_ACCORDION__'.length));
    if (json) return <CiaAccordionRenderer data={json} isDark={isDark} variant='methodo' />;
  }
  if (content.startsWith('__METHODO_REVISION_ACCORDION__')) {
    const json = tryParseJson<CiaSection[]>(content.slice('__METHODO_REVISION_ACCORDION__'.length));
    if (json) return <CiaAccordionRenderer data={json} isDark={isDark} variant='methodo' />;
  }
  if (content.startsWith('__GUIDE_COMMANDES_ACCORDION__')) {
    const raw = tryParseJson<Array<{ data?: CiaSection[] } | CiaSection>>(content.slice('__GUIDE_COMMANDES_ACCORDION__'.length));
    if (raw) {
      const first = raw[0] as { data?: CiaSection[] } | undefined;
      const sections = first && Array.isArray(first.data) ? first.data : (raw as CiaSection[]);
      return <CiaAccordionRenderer data={sections} isDark={isDark} variant='guide' />;
    }
  }
  if (content.startsWith('__CIA_QCM_ACCORDION__')) {
    const json = tryParseJson<unknown[]>(content.slice('__CIA_QCM_ACCORDION__'.length));
    if (json) return <CiaQcmAccordionRenderer data={json} isDark={isDark} />;
  }
  if (content.startsWith('__DASHBOARD_VIZ__')) {
    const json = tryParseJson<DashboardVizPayload>(content.slice('__DASHBOARD_VIZ__'.length));
    if (json) return <AgentDashboardRenderer data={json} isDark={isDark} />;
  }
  if (content.startsWith('__DOC_TEMPLATE__')) {
    const parsed = tryParseJson<DocTemplatePayload>(content.slice('__DOC_TEMPLATE__'.length));
    if (parsed && Array.isArray(parsed.tables)) {
      const docNode: WorkflowTreeNode = {
        id: parsed.nodeMeta?.id || `case52-${messageId}-sec-${section.index}`,
        label: parsed.nodeMeta?.label || section.etapeName || section.title,
        nodeType: 'document',
        isMissionStep: true,
        phase: parsed.nodeMeta?.phase || section.phase || 'Architecture & Conception de Mission',
        reference: parsed.nodeMeta?.reference || section.reference,
        norme: parsed.nodeMeta?.norme || section.norme,
      };
      const resolvedSession: ClientSessionConfig = userSession || {
        client: 'E-audit Client',
        userSignature: 'OHA',
      };
      return (
        <div style={{ margin: '-14px -16px' }}>
          <MissionStepTableViewer
            node={docNode}
            session={resolvedSession}
            externalTables={parsed.tables}
            initialDocument={parsed.document ?? undefined}
            initialViewMode={parsed.initialViewMode || 'document'}
            flushTop
            compactHeader
            onDocumentStateChange={(nextTables, nextDocument) => {
              if (!onUpdateSectionContent) return;
              const nextPayload: DocTemplatePayload = {
                nodeMeta: parsed.nodeMeta,
                tables: nextTables,
                document: nextDocument,
                ...(parsed.initialViewMode ? { initialViewMode: parsed.initialViewMode } : {}),
              };
              onUpdateSectionContent(section.index, `__DOC_TEMPLATE__${JSON.stringify(nextPayload)}`);
            }}
            onSendStepToChat={(stepNode, stepTables) => {
              if (onSendMessageToChat) {
                onSendMessageToChat(`### ${stepNode.label}\n\n${tablesToMarkdown(stepTables)}`);
              }
            }}
          />
        </div>
      );
    }
  }

  return (
    <div className='prose prose-sm sm:prose-base dark:prose-invert max-w-none break-words'>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkBreaks]}
        rehypePlugins={[rehypeRaw]}
        components={{
          table: ({ className, children, ...props }) => (
            <TableToolbarWrapper onTableModified={() => onSaveTableChanges?.(messageId)}>
              <table className={className ? `${className} min-w-full` : 'min-w-full'} {...props}>
                {children}
              </table>
            </TableToolbarWrapper>
          ),
          select: ({ children, value: _val, defaultValue, onChange: _oc, ...props }) => {
            const rawProps = props as Record<string, unknown>;
            const initialVal = typeof rawProps['data-selected-value'] === 'string' ? rawProps['data-selected-value'] : typeof defaultValue === 'string' ? defaultValue : undefined;
            return (
              <select
                {...props}
                defaultValue={initialVal}
                onChange={(e) => {
                  const sel = e.currentTarget;
                  sel.setAttribute('data-selected-value', sel.value);
                  Array.from(sel.options).forEach((opt) => {
                    if (opt.value === sel.value) opt.setAttribute('selected', 'selected');
                    else opt.removeAttribute('selected');
                  });
                  onSaveTableChanges?.(messageId);
                }}
              >
                {children}
              </select>
            );
          },
          a: ({ href, children, ...props }) => (
            <a href={href} target='_blank' rel='noopener noreferrer' className='text-[#6b1102] dark:text-[#ff6b5b] underline hover:opacity-80' {...props}>
              {children}
            </a>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

const Case52AccordionRenderer: React.FC<Case52AccordionRendererProps> = ({ data, isDark = false, messageId, userSession, onSaveTableChanges, onUpdateMessageContent, onSendMessageToChat }) => {
  const sections = Array.isArray(data?.sections) ? data.sections : [];
  const [openMap, setOpenMap] = useState<Record<string, boolean>>({ cover: true });
  const [confirmDelete, setConfirmDelete] = useState<{ kind: 'single'; sectionIndex: number; title: string } | { kind: 'all'; count: number } | null>(null);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!contextMenu) return undefined;
    const closeMenu = () => setContextMenu(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu();
    };
    window.addEventListener('click', closeMenu);
    window.addEventListener('scroll', closeMenu, true);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('click', closeMenu);
      window.removeEventListener('scroll', closeMenu, true);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [contextMenu]);

  const handleUpdateSectionContent = (sectionIndex: number, nextSectionContent: string) => {
    if (!onUpdateMessageContent) return;
    const nextSections = sections.map((sec) => (sec.index === sectionIndex ? { ...sec, content: nextSectionContent } : sec));
    onUpdateMessageContent(messageId, `__CASE52_ACCORDION__${JSON.stringify({ ...data, sections: nextSections })}`);
  };

  const resolveNextAccordionTitle = (nextCount: number): string => {
    const existingCustomTitle = data?.title && !/^Dossier d['’]audit intégral\s*\(\d+\s*étapes?\)$/i.test(data.title.trim()) ? data.title : undefined;
    return existingCustomTitle || `Dossier d’audit intégral (${nextCount} étape${nextCount > 1 ? 's' : ''})`;
  };

  const handleConfirmDelete = () => {
    if (!confirmDelete || !onUpdateMessageContent) {
      setConfirmDelete(null);
      return;
    }

    if (confirmDelete.kind === 'single') {
      const remaining = sections.filter((sec) => sec.index !== confirmDelete.sectionIndex);
      const renumbered: Case52Section[] = remaining.map((sec, idx) => {
        const seqNum = idx + 1;
        const baseName = (sec.etapeName || sec.title || `Étape ${seqNum}`).replace(/^\d+\.\s*/, '').trim() || `Étape ${seqNum}`;
        return {
          ...sec,
          index: seqNum,
          title: `${seqNum}. ${baseName}`,
        };
      });
      setOpenMap((prev) => ({ cover: prev.cover ?? true }));
      onUpdateMessageContent(
        messageId,
        `__CASE52_ACCORDION__${JSON.stringify({
          ...data,
          title: resolveNextAccordionTitle(renumbered.length),
          sections: renumbered,
        })}`
      );
    } else {
      setOpenMap({ cover: true });
      onUpdateMessageContent(
        messageId,
        `__CASE52_ACCORDION__${JSON.stringify({
          ...data,
          title: resolveNextAccordionTitle(0),
          sections: [],
        })}`
      );
    }

    setConfirmDelete(null);
  };

  const totalPanels = 1 + sections.length;
  const allStepsOpen = sections.length > 0 && sections.every((sec) => Boolean(openMap[`step-${sec.index}`]));

  const toggleKey = (key: string) => {
    setOpenMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleAllSteps = () => {
    const nextOpenState = !allStepsOpen;
    setOpenMap((prev) => {
      const next: Record<string, boolean> = { ...prev };
      sections.forEach((sec) => {
        next[`step-${sec.index}`] = nextOpenState;
      });
      return next;
    });
  };

  const handleHeaderContextMenu = (e: React.MouseEvent) => {
    if (sections.length === 0) return;
    e.preventDefault();
    e.stopPropagation();
    const menuWidth = 230;
    const menuHeight = 100;
    const x = Math.min(e.clientX, window.innerWidth - menuWidth - 8);
    const y = Math.min(e.clientY, window.innerHeight - menuHeight - 8);
    setContextMenu({ x: Math.max(8, x), y: Math.max(8, y) });
  };

  const coverOpen = Boolean(openMap.cover);

  return (
    <div
      data-eaudit-message-id={messageId}
      data-message-id={messageId}
      className='case52-accordion-widget'
      style={{
        margin: '12px 0',
        borderRadius: '8px',
        border: '1px solid var(--eaudit-accordion-border)',
        overflow: 'hidden',
        boxShadow: isDark ? '0 4px 20px rgba(0,0,0,0.4)' : '0 4px 20px rgba(0,0,0,0.08)',
      }}
    >
      {/* 0. Bande d'en-tête de couverture (épurée, sans titres ni bouton visible Suppression intégrale) */}
      <div data-case52-section-id='cover' onContextMenu={handleHeaderContextMenu}>
        <Case52PanelHeader
          title=''
          isOpen={coverOpen}
          onToggle={() => toggleKey('cover')}
          isDark={isDark}
          index={0}
          totalPanels={totalPanels}
          sectionId='cover'
          rightAction={
            sections.length > 0 ? (
              <div className='flex items-center gap-1'>
                <button type='button' onClick={toggleAllSteps} title={allStepsOpen ? 'Replier toutes les étapes' : 'Déplier toutes les étapes'} aria-label={allStepsOpen ? 'Replier toutes les étapes' : 'Déplier toutes les étapes'} className={`rounded-md p-1.5 transition-colors cursor-pointer ${coverOpen ? 'text-white/80 hover:bg-white/15 hover:text-white' : isDark ? 'text-slate-400 hover:bg-slate-700/70 hover:text-slate-200' : 'text-[#6b1102]/70 hover:bg-slate-200/75 hover:text-[#6b1102]'}`}>
                  {allStepsOpen ? <ChevronsDownUp className='h-3.5 w-3.5' aria-hidden='true' /> : <ChevronsUpDown className='h-3.5 w-3.5' aria-hidden='true' />}
                </button>
              </div>
            ) : undefined
          }
        />
      </div>

      {/* Sections séquentielles des étapes de mission */}
      {sections.map((sec, idx) => {
        const key = `step-${sec.index}`;
        const isOpen = Boolean(openMap[key]);
        const isLast = idx === sections.length - 1;
        const subtitleParts = [sec.processus, sec.norme].filter((s): s is string => Boolean(s && s.trim()));
        const badgeText = sec.reference || (sec.commandeNo !== undefined ? `Cmd #${sec.commandeNo}` : undefined);

        return (
          <div key={key} data-case52-section-id={key} data-case52-section-title={sec.title}>
            <div onContextMenu={handleHeaderContextMenu}>
              <Case52PanelHeader
                title={sec.title}
                subtitle={subtitleParts.length > 0 ? subtitleParts.join(' · ') : undefined}
                badge={badgeText}
                isOpen={isOpen}
                onToggle={() => toggleKey(key)}
                isDark={isDark}
                index={idx + 1}
                totalPanels={totalPanels}
                sectionId={key}
                rightAction={
                  onUpdateMessageContent ? (
                    <button
                      type='button'
                      onClick={(e) => {
                        e.stopPropagation();
                        setConfirmDelete({ kind: 'single', sectionIndex: sec.index, title: sec.title });
                      }}
                      title='Supprimer étape de mission'
                      aria-label={`Supprimer étape de mission : ${sec.title}`}
                      className={`rounded-md p-1.5 transition-colors cursor-pointer ${isOpen ? 'text-white/80 hover:bg-white/15 hover:text-white' : isDark ? 'text-rose-400/80 hover:bg-red-950/60 hover:text-rose-300' : 'text-rose-600/80 hover:bg-rose-100 hover:text-rose-800'}`}
                    >
                      <Trash2 className='h-3.5 w-3.5' aria-hidden='true' />
                    </button>
                  ) : undefined
                }
              />
            </div>
            {isOpen && (
              <div
                style={{
                  background: 'var(--eaudit-accordion-inner-bg)',
                  borderRadius: isLast ? '0 0 8px 8px' : '0',
                  borderTop: '1px solid var(--eaudit-accordion-border)',
                  padding: '14px 16px',
                }}
              >
                <Case52SectionContent section={sec} isDark={isDark} messageId={messageId} userSession={userSession} onSaveTableChanges={onSaveTableChanges} onUpdateSectionContent={handleUpdateSectionContent} onSendMessageToChat={onSendMessageToChat} />
              </div>
            )}
          </div>
        );
      })}

      {contextMenu && (
        <div
          role='menu'
          aria-label='Menu contextuel de l’accordéon'
          onClick={(e) => e.stopPropagation()}
          style={{
            position: 'fixed',
            top: contextMenu.y,
            left: contextMenu.x,
            zIndex: 25000,
            minWidth: '220px',
          }}
          className='rounded-lg border border-slate-700 bg-slate-900 p-1.5 text-slate-100 shadow-2xl'
        >
          {sections.length > 1 && (
            <button
              type='button'
              role='menuitem'
              onClick={() => {
                toggleAllSteps();
                setContextMenu(null);
              }}
              className='flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs font-medium text-slate-200 hover:bg-slate-800 cursor-pointer'
            >
              {allStepsOpen ? <ChevronsDownUp className='h-3.5 w-3.5 shrink-0' aria-hidden='true' /> : <ChevronsUpDown className='h-3.5 w-3.5 shrink-0' aria-hidden='true' />}
              <span>{allStepsOpen ? 'Replier toutes les étapes' : 'Déplier toutes les étapes'}</span>
            </button>
          )}
          {onUpdateMessageContent && sections.length > 0 && (
            <button
              type='button'
              role='menuitem'
              onClick={() => {
                setContextMenu(null);
                setConfirmDelete({ kind: 'all', count: sections.length });
              }}
              className='flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs font-medium text-rose-400 hover:bg-red-950/60 hover:text-rose-300 cursor-pointer'
            >
              <Trash2 className='h-3.5 w-3.5 shrink-0' aria-hidden='true' />
              <span>Suppression intégrale</span>
            </button>
          )}
        </div>
      )}

      {confirmDelete && (
        <div role='dialog' aria-modal='true' aria-label='Confirmation de suppression' onClick={() => setConfirmDelete(null)} className='fixed inset-0 z-[25000] flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs'>
          <div onClick={(e) => e.stopPropagation()} className='w-full max-w-md rounded-xl border border-slate-700 bg-slate-900 p-5 text-slate-100 shadow-2xl'>
            <div className='flex items-start gap-3'>
              <div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-950/70 text-red-400'>
                <Trash2 className='h-4 w-4' aria-hidden='true' />
              </div>
              <div className='min-w-0 flex-1'>
                <h3 className='text-sm font-semibold text-white'>{confirmDelete.kind === 'all' ? 'Suppression intégrale des étapes mission' : 'Supprimer étape de mission'}</h3>
                <p className='mt-1.5 text-xs leading-relaxed text-slate-300'>{confirmDelete.kind === 'all' ? `Voulez-vous supprimer toutes les ${confirmDelete.count} étape(s) de mission et leurs sections ?` : `Voulez-vous supprimer l’étape « ${confirmDelete.title} » ainsi que sa section ?`}</p>
              </div>
            </div>
            <div className='mt-5 flex items-center justify-end gap-2'>
              <button type='button' onClick={() => setConfirmDelete(null)} className='rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700 cursor-pointer'>
                Annuler
              </button>
              <button type='button' onClick={handleConfirmDelete} className='rounded-lg bg-red-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-red-500 cursor-pointer'>
                {confirmDelete.kind === 'all' ? 'Tout supprimer' : 'Supprimer'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Case52AccordionRenderer;
