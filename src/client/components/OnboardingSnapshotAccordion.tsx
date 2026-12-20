import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Copy,
  FileText,
  Folder,
  FolderOpen,
  Layers,
  MapPin,
  Paperclip,
  Sparkles,
  User as UserIcon,
} from 'lucide-react';
import { BUSINESS_PROFILES, loadOnboardingRoutingLocal } from '../data/onboardingRouting';
import { ONBOARDING_SCENARIO } from '../data/onboardingScenario';
import type { ClientUser } from '../types';
import type { ClientIntegratedCommand, WorkflowTreeNode } from '../types/clientWorkflow';
import {
  extractCommandLinesAndResources,
  loadBuilderIdentification,
  loadClientWorkflowsLocal,
} from '../utils/clientWorkflowEngine';
import {
  buildSummaryIntro,
  formatAnswerDisplay,
  generateCommandChain,
  hasAnswerValue,
  loadMemoryStore,
  loadOnboardingAnswers,
  loadOnboardingContextSnapshot,
  loadProfileMeta,
  type AnswersMap,
} from '../utils/commandGenerator';
import LogoShootingStar from './LogoShootingStar';

export interface OnboardingSnapshotAccordionProps {
  user: ClientUser;
  attachedDocuments?: Array<{ name: string; type?: string }>;
}

type AccordionSectionKey =
  | 'profil'
  | 'besoins'
  | 'etude'
  | 'documents'
  | 'commandes'
  | 'integration';

function loadManualDocTree(userId?: string): WorkflowTreeNode | null {
  try {
    const raw = localStorage.getItem(`eaudit_doc_step_manuel_v1_${userId || 'default'}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as WorkflowTreeNode;
    return parsed && typeof parsed === 'object' && Array.isArray(parsed.children) ? parsed : null;
  } catch {
    return null;
  }
}

function getMergedOnboardingAnswers(userId?: string): AnswersMap {
  const savedAnswers = loadOnboardingAnswers(userId);
  const memory = loadMemoryStore();
  const merged: AnswersMap = { ...savedAnswers };
  for (const q of ONBOARDING_SCENARIO.questions) {
    if (!merged[q.id] && q.memoire_cle && memory[q.memoire_cle] && hasAnswerValue(memory[q.memoire_cle])) {
      merged[q.id] = {
        ...memory[q.memoire_cle],
        fromMemory: true,
      };
    }
  }
  return merged;
}

function collectManualDocLabels(node: WorkflowTreeNode | null): string[] {
  if (!node) return [];
  const items: string[] = [];
  const visit = (n: WorkflowTreeNode) => {
    if (n.attachment?.name) {
      items.push(n.attachment.name);
    } else if ((n.kind === 'data_node' || n.kind === 'document_item') && n.value.trim()) {
      items.push(`${n.name}: ${n.value.trim()}`);
    }
    for (const child of n.children || []) {
      visit(child);
    }
  };
  visit(node);
  return items;
}

export function buildOnboardingContextSummary(user: ClientUser): string {
  const profileMeta = loadProfileMeta();
  const mergedAnswers = getMergedOnboardingAnswers(user.id);
  const ctx = loadOnboardingContextSnapshot(user.id);
  const routing = loadOnboardingRoutingLocal(user.id);
  const manualTree = loadManualDocTree(user.id);
  const manualDocs = collectManualDocLabels(manualTree);
  const workflows = loadClientWorkflowsLocal(user.id);
  const builderId = loadBuilderIdentification(user.id);

  const branch = routing?.branches.find((b) => b.id === ctx.selectedScenarioId);
  const businessProfile = BUSINESS_PROFILES.find((p) => p.id === ctx.businessProfileId);

  const lines: string[] = [
    `[Profil] Organisation: ${profileMeta.organization || 'DAI'} | Email: ${profileMeta.email || user.email || user.username} | Utilisateur: ${`${user.prenom || ''} ${user.nom || ''}`.trim() || user.username}`,
  ];

  if (businessProfile || branch || ctx.periodicityMode) {
    lines.push(
      `[Cadre Onboarding] Scénario: ${branch?.title || ctx.selectedScenarioId || 'Scénario 1'} | Profil métier: ${businessProfile?.label || ctx.businessProfileId || 'Auditeur interne'} | Périodicité: ${ctx.periodicityMode || 'mission'} (${ctx.periodicityDetail || 'Par Étape de mission'})`
    );
  }

  for (const q of ONBOARDING_SCENARIO.questions) {
    const val = formatAnswerDisplay(mergedAnswers[q.id]);
    if (val) {
      lines.push(`[${q.section.toUpperCase()} · ${q.id}] ${val}`);
    }
  }

  if (manualDocs.length > 0) {
    lines.push(`[Documents manuels / DATA] ${manualDocs.join(' | ')}`);
  }

  const generated = generateCommandChain(mergedAnswers);
  if (generated.steps.length > 0) {
    lines.push(`[Commandes onboarding préparées] ${generated.steps.map((s) => s.title).join(', ')}`);
  }

  if (workflows.length > 0) {
    lines.push(
      `[Intégration Workflow Builder] Réf=${builderId.reference} | ${workflows.length} commande(s) client (${workflows.map((w) => w.etapeName).slice(0, 6).join(', ')})`
    );
  }

  return lines.join('\n');
}

const BESOINS_QUESTION_IDS = ['fonction', 'secteur', 'pain_points', 'etapes', 'processus'];

export const OnboardingSnapshotAccordion: React.FC<OnboardingSnapshotAccordionProps> = ({
  user,
  attachedDocuments = [],
}) => {
  const [openSections, setOpenSections] = useState<Record<AccordionSectionKey, boolean>>({
    profil: false,
    besoins: true,
    etude: false,
    documents: false,
    commandes: false,
    integration: false,
  });
  const [copiedCmdIdx, setCopiedCmdIdx] = useState<number | null>(null);

  const profileMeta = useMemo(() => loadProfileMeta(), []);
  const memory = useMemo(() => loadMemoryStore(), []);
  const mergedAnswers = useMemo(() => getMergedOnboardingAnswers(user.id), [user.id]);
  const ctxSnapshot = useMemo(() => loadOnboardingContextSnapshot(user.id), [user.id]);
  const routingConfig = useMemo(() => loadOnboardingRoutingLocal(user.id), [user.id]);
  const manualDocTree = useMemo(() => loadManualDocTree(user.id), [user.id]);
  const builderId = useMemo(() => loadBuilderIdentification(user.id), [user.id]);
  const clientWorkflows = useMemo<ClientIntegratedCommand[]>(() => loadClientWorkflowsLocal(user.id), [user.id]);

  const generatedChain = useMemo(() => generateCommandChain(mergedAnswers), [mergedAnswers]);
  const selectedCommandStepTitles = useMemo(() => {
    const ans = mergedAnswers.etapes;
    if (ans && !ans.skipped && ans.selectedLabels.length > 0) {
      return ans.selectedLabels;
    }
    return generatedChain.steps.map((s) => s.title);
  }, [generatedChain.steps, mergedAnswers.etapes]);

  const besoinsQuestions = useMemo(
    () => ONBOARDING_SCENARIO.questions.filter((q) => BESOINS_QUESTION_IDS.includes(q.id)),
    []
  );
  const documentsQuestion = useMemo(
    () => ONBOARDING_SCENARIO.questions.find((q) => q.id === 'documents') || null,
    []
  );
  const demoQuestion = useMemo(
    () => ONBOARDING_SCENARIO.questions.find((q) => q.id === 'demo') || null,
    []
  );

  const activeBranch = routingConfig?.branches.find((b) => b.id === ctxSnapshot.selectedScenarioId);
  const activeBusinessProfile = BUSINESS_PROFILES.find((p) => p.id === ctxSnapshot.businessProfileId);
  const memoryKeyCount = Object.keys(memory).length;
  const filledBesoinsCount = besoinsQuestions.filter((q) => {
    const a = mergedAnswers[q.id];
    return Boolean(a && (hasAnswerValue(a) || a.skipped));
  }).length;
  const manualDocsList = useMemo(() => collectManualDocLabels(manualDocTree), [manualDocTree]);

  const toggleSection = (key: AccordionSectionKey) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const renderTreePreview = (node: WorkflowTreeNode, depth = 0): React.ReactNode => {
    const hasChildren = (node.children || []).length > 0;
    const label = node.attachment?.name || node.value || '';
    return (
      <div key={node.id} className='space-y-1'>
        <div
          className='flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs bg-[var(--cp-canvas-bg)] border border-[var(--cp-border-subtle)]'
          style={{ marginLeft: `${depth * 14}px` }}
        >
          {node.kind === 'document_item' || node.attachment ? (
            <Paperclip className='w-3.5 h-3.5 text-[var(--cp-accent-bg)] shrink-0' />
          ) : hasChildren ? (
            <FolderOpen className='w-3.5 h-3.5 text-[var(--cp-accent-bg)] shrink-0' />
          ) : (
            <Folder className='w-3.5 h-3.5 text-[var(--cp-text-muted)] shrink-0' />
          )}
          <span className='font-medium text-[var(--cp-text-primary)] truncate'>{node.name}</span>
          {label && (
            <span className='font-mono text-[11px] text-[var(--cp-text-muted)] truncate'>· {label}</span>
          )}
        </div>
        {(node.children || []).map((child) => renderTreePreview(child, depth + 1))}
      </div>
    );
  };

  const sections: Array<{
    key: AccordionSectionKey;
    num: string;
    title: string;
    summary: string;
    icon: React.ReactNode;
    renderBody: () => React.ReactNode;
  }> = [
    {
      key: 'profil',
      num: '03',
      title: 'Profil',
      summary: `${profileMeta.organization || 'DAI'} · ${profileMeta.email || user.email || user.username}`,
      icon: <UserIcon className='w-3.5 h-3.5 text-[var(--cp-accent-bg)]' />,
      renderBody: () => (
        <div className='space-y-4'>
          <div className='space-y-1.5'>
            <div className='inline-flex items-center gap-2'>
              <LogoShootingStar size='sm' />
              <span className='text-xs font-semibold text-[var(--cp-text-primary)]'>E-audit</span>
              {memoryKeyCount > 0 && (
                <span className='rounded-md bg-[var(--cp-accent-soft-bg)] text-[var(--cp-accent-soft-text)] px-2 py-0.5 text-[10.5px] font-semibold'>
                  {memoryKeyCount} information(s) mémorisée(s)
                </span>
              )}
            </div>
            <p className='text-sm font-bold tracking-tight text-[var(--cp-text-primary)]'>
              Un assistant qui automatise vos missions d’audit.
            </p>
          </div>

          <div className='divide-y divide-[var(--cp-border-subtle)] border-y border-[var(--cp-border-subtle)]'>
            {[
              { num: '01.', title: 'Choisit les bonnes commandes', desc: 'Répondez à quelques questions, E-audit compose les commandes à envoyer dans le chat.' },
              { num: '02.', title: 'Enchaîne vos étapes de mission', desc: 'Cartographie, programme de travail, feuille de couverture, FRAP : dans le bon ordre.' },
              { num: '03.', title: 'Réutilise vos documents', desc: 'Manuel de procédures, fiches de poste, balance : injectés en contexte.' },
              { num: '04.', title: 'Vous gardez le contrôle', desc: 'Vous validez ou revenez en arrière à chaque étape. Mode Démo pour vous entraîner.' },
            ].map((item) => (
              <div key={item.num} className='py-2.5 flex items-start gap-3'>
                <span className='font-mono text-[11px] font-semibold text-[var(--cp-accent-bg)] pt-0.5 tabular-nums shrink-0'>
                  {item.num}
                </span>
                <div className='space-y-0.5'>
                  <div className='text-xs font-semibold text-[var(--cp-text-primary)]'>{item.title}</div>
                  <div className='text-[11px] text-[var(--cp-text-muted)] leading-relaxed'>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
            <div>
              <label className='block text-[11px] font-medium text-[var(--cp-text-secondary)] mb-1'>
                Nom / Organisation
              </label>
              <div className='w-full rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-3 py-2 text-xs text-[var(--cp-text-primary)]'>
                {profileMeta.organization || 'DAI'}
              </div>
            </div>
            <div>
              <label className='block text-[11px] font-medium text-[var(--cp-text-secondary)] mb-1'>
                Email professionnel
              </label>
              <div className='w-full rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-3 py-2 text-xs text-[var(--cp-text-primary)] truncate'>
                {profileMeta.email || user.email || user.username}
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      key: 'besoins',
      num: '04',
      title: 'Besoins',
      summary: `${filledBesoinsCount}/${besoinsQuestions.length} renseigné(s)${activeBusinessProfile ? ` · ${activeBusinessProfile.shortLabel}` : ''}`,
      icon: <Sparkles className='w-3.5 h-3.5 text-[var(--cp-accent-bg)]' />,
      renderBody: () => (
        <div className='space-y-3'>
          {(activeBranch || activeBusinessProfile || ctxSnapshot.periodicityMode) && (
            <div className='rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] p-3 flex flex-wrap gap-2 text-[11px]'>
              {activeBranch && (
                <span className='px-2.5 py-1 rounded-lg bg-[var(--cp-accent-soft-bg)] text-[var(--cp-accent-soft-text)] font-semibold'>
                  {activeBranch.code} · {activeBranch.sourceName || activeBranch.optionLabel || activeBranch.title}
                </span>
              )}
              {activeBusinessProfile && (
                <span className='px-2.5 py-1 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] text-[var(--cp-text-primary)] font-medium'>
                  Profil : {activeBusinessProfile.label}
                </span>
              )}
              {ctxSnapshot.periodicityMode && (
                <span className='px-2.5 py-1 rounded-lg border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] text-[var(--cp-text-secondary)]'>
                  Périodicité : {ctxSnapshot.periodicityMode === 'ponctuel' ? 'Ponctuel' : 'Mission'}
                  {ctxSnapshot.periodicityDetail ? ` (${ctxSnapshot.periodicityDetail})` : ''}
                </span>
              )}
            </div>
          )}

          {besoinsQuestions.map((q) => {
            const ans = mergedAnswers[q.id];
            const displayVal = formatAnswerDisplay(ans);
            return (
              <div key={q.id} className='space-y-2'>
                <div className='flex items-start gap-2.5'>
                  <LogoShootingStar size='sm' className='mt-0.5 shrink-0' />
                  <div className='rounded-2xl rounded-tl-sm border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-3.5 py-2 text-xs text-[var(--cp-text-primary)] max-w-xl'>
                    {q.question}
                  </div>
                </div>
                <div className='flex flex-col items-end gap-0.5'>
                  {displayVal || ans?.skipped ? (
                    <div
                      className='rounded-2xl rounded-tr-sm border px-3.5 py-1.5 text-xs font-medium max-w-md'
                      style={{
                        backgroundColor: 'var(--cp-user-bubble-bg)',
                        color: 'var(--cp-user-bubble-text)',
                        borderColor: 'var(--cp-user-bubble-border)',
                      }}
                    >
                      {displayVal || 'Étape ignorée'}
                    </div>
                  ) : (
                    <div className='rounded-2xl rounded-tr-sm border border-dashed border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-3 py-1.5 text-[11px] italic text-[var(--cp-text-muted)]'>
                      Non encore renseigné dans Onboarding
                    </div>
                  )}
                  {ans?.fromMemory && (
                    <span className='text-[10px] text-[var(--cp-text-muted)]'>Pré-rempli depuis la mémoire</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ),
    },
    {
      key: 'etude',
      num: '05',
      title: 'Étude de cas',
      summary: ONBOARDING_SCENARIO.caseStudy.title,
      icon: <BookOpen className='w-3.5 h-3.5 text-[var(--cp-accent-bg)]' />,
      renderBody: () => {
        const cs = ONBOARDING_SCENARIO.caseStudy;
        return (
          <div className='space-y-3'>
            <div className='flex items-start gap-2.5'>
              <LogoShootingStar size='sm' className='mt-0.5 shrink-0' />
              <div className='rounded-2xl rounded-tl-sm border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-3.5 py-2.5 text-xs text-[var(--cp-text-primary)] max-w-xl'>
                {cs.introBubble}
              </div>
            </div>

            <div className='rounded-2xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] overflow-hidden'>
              <div className='flex items-start justify-between gap-2 px-4 py-3 border-b border-[var(--cp-border-subtle)]'>
                <div>
                  <div className='flex items-center gap-1.5'>
                    <BookOpen className='w-3.5 h-3.5 text-[var(--cp-accent-bg)] shrink-0' />
                    <h4 className='text-xs font-semibold text-[var(--cp-text-primary)]'>{cs.title}</h4>
                  </div>
                  <p className='text-[11px] text-[var(--cp-text-muted)]'>{cs.subtitle}</p>
                </div>
                <span className='px-2 py-0.5 rounded-md border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] text-[10.5px] font-medium text-[var(--cp-text-secondary)] shrink-0'>
                  {cs.badge}
                </span>
              </div>

              <div className='p-4 space-y-3.5'>
                {cs.scenes.map((scene, sIdx) => (
                  <div key={`${scene.timeLabel}-${sIdx}`} className='space-y-2'>
                    <div className='flex flex-wrap items-center gap-3 text-[11px]'>
                      <span className='inline-flex items-center gap-1 font-semibold text-[var(--cp-accent-bg)]'>
                        <Clock className='w-3 h-3' />
                        <span>{scene.timeLabel}</span>
                      </span>
                      <span className='inline-flex items-center gap-1 text-[var(--cp-text-muted)]'>
                        <MapPin className='w-3 h-3' />
                        <span>{scene.locationLabel}</span>
                      </span>
                    </div>
                    {scene.narrationBefore && (
                      <p className='text-[11.5px] italic text-[var(--cp-text-secondary)] leading-relaxed'>
                        {scene.narrationBefore}
                      </p>
                    )}
                    {scene.dialogue && (
                      <div
                        className={`rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)] px-3.5 py-2.5 border-l-4 ${
                          scene.dialogue.accent === 'primary'
                            ? 'border-l-[var(--cp-accent-bg)]'
                            : 'border-l-[var(--cp-border-strong)]'
                        }`}
                      >
                        <span className='inline-block rounded-md px-2 py-0.5 text-[10.5px] font-semibold bg-[var(--cp-accent-soft-bg)] text-[var(--cp-accent-soft-text)] mb-1'>
                          {scene.dialogue.speaker}
                        </span>
                        <p className='text-[11.5px] text-[var(--cp-text-primary)] leading-relaxed'>
                          {scene.dialogue.text}
                        </p>
                      </div>
                    )}
                    {scene.narrationAfter && (
                      <p className='text-[11.5px] italic text-[var(--cp-text-secondary)] leading-relaxed'>
                        {scene.narrationAfter}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      key: 'documents',
      num: '06',
      title: 'Documents',
      summary: `${manualDocsList.length + attachedDocuments.length} document(s) / [DATA]`,
      icon: <Paperclip className='w-3.5 h-3.5 text-[var(--cp-accent-bg)]' />,
      renderBody: () => {
        const docVal = documentsQuestion ? formatAnswerDisplay(mergedAnswers[documentsQuestion.id]) : '';
        return (
          <div className='space-y-3'>
            {documentsQuestion && (
              <div className='space-y-2'>
                <div className='flex items-start gap-2.5'>
                  <LogoShootingStar size='sm' className='mt-0.5 shrink-0' />
                  <div className='rounded-2xl rounded-tl-sm border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-3.5 py-2 text-xs text-[var(--cp-text-primary)] max-w-xl'>
                    {documentsQuestion.question}
                  </div>
                </div>
                <div className='flex justify-end'>
                  {docVal || mergedAnswers.documents?.skipped ? (
                    <div
                      className='rounded-2xl rounded-tr-sm border px-3.5 py-1.5 text-xs font-medium max-w-md'
                      style={{
                        backgroundColor: 'var(--cp-user-bubble-bg)',
                        color: 'var(--cp-user-bubble-text)',
                        borderColor: 'var(--cp-user-bubble-border)',
                      }}
                    >
                      {docVal || 'Étape ignorée'}
                    </div>
                  ) : (
                    <span className='text-[11px] italic text-[var(--cp-text-muted)]'>Non encore renseigné</span>
                  )}
                </div>
              </div>
            )}

            {attachedDocuments.length > 0 && (
              <div className='rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] p-3 space-y-1.5'>
                <div className='text-[11px] font-semibold text-[var(--cp-text-secondary)]'>
                  Pièces jointes actives sur cette étape
                </div>
                <div className='flex flex-wrap gap-1.5'>
                  {attachedDocuments.map((d, idx) => (
                    <span
                      key={`${d.name}-${idx}`}
                      className='inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[11px] text-emerald-700 dark:text-emerald-300'
                    >
                      <FileText className='w-3 h-3' />
                      <span>{d.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className='rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] p-3 space-y-2'>
              <div className='text-[11px] font-semibold text-[var(--cp-text-primary)]'>
                Document étape manuel · Dossiers, Collections &amp; [DATA]
              </div>
              {manualDocTree ? (
                <div className='space-y-1'>{renderTreePreview(manualDocTree)}</div>
              ) : (
                <div className='text-[11px] text-[var(--cp-text-muted)]'>
                  Aucun arbre documentaire personnalisé enregistré pour le moment.
                </div>
              )}
            </div>
          </div>
        );
      },
    },
    {
      key: 'commandes',
      num: '07',
      title: 'Commandes',
      summary: `${generatedChain.steps.length} commande(s) préparée(s)`,
      icon: <FileText className='w-3.5 h-3.5 text-[var(--cp-accent-bg)]' />,
      renderBody: () => {
        const demoVal = demoQuestion ? formatAnswerDisplay(mergedAnswers[demoQuestion.id]) : '';
        return (
          <div className='space-y-3'>
            {demoQuestion && (
              <div className='space-y-2'>
                <div className='flex items-start gap-2.5'>
                  <LogoShootingStar size='sm' className='mt-0.5 shrink-0' />
                  <div className='rounded-2xl rounded-tl-sm border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-3.5 py-2 text-xs text-[var(--cp-text-primary)] max-w-xl'>
                    {demoQuestion.question}
                  </div>
                </div>
                {demoVal && (
                  <div className='flex justify-end'>
                    <div
                      className='rounded-2xl rounded-tr-sm border px-3.5 py-1.5 text-xs font-medium'
                      style={{
                        backgroundColor: 'var(--cp-user-bubble-bg)',
                        color: 'var(--cp-user-bubble-text)',
                        borderColor: 'var(--cp-user-bubble-border)',
                      }}
                    >
                      {demoVal}
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className='flex items-start gap-2.5'>
              <LogoShootingStar size='sm' className='mt-0.5 shrink-0' />
              <div className='space-y-2 max-w-xl'>
                <div className='rounded-2xl rounded-tl-sm border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-3.5 py-2.5 text-xs text-[var(--cp-text-primary)] leading-relaxed'>
                  {buildSummaryIntro(mergedAnswers)}
                </div>
                <div className='flex flex-wrap gap-1.5'>
                  {selectedCommandStepTitles.map((title) => (
                    <span
                      key={title}
                      className='inline-flex items-center rounded-lg cp-accent-btn px-2.5 py-0.5 text-[11px] font-semibold'
                    >
                      {title}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className='space-y-2.5 pl-2 sm:pl-6'>
              {generatedChain.steps.map((cmd, idx) => (
                <div
                  key={`${cmd.stepId}-${idx}`}
                  className='rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] overflow-hidden'
                >
                  <div className='flex items-center justify-between gap-2 border-b border-[var(--cp-border-subtle)] px-3 py-2'>
                    <span className='text-[11.5px] font-semibold text-[var(--cp-text-primary)]'>
                      Étape {idx + 1} · {cmd.title}
                    </span>
                    <button
                      type='button'
                      onClick={() => {
                        void navigator.clipboard.writeText(cmd.commandText);
                        setCopiedCmdIdx(idx);
                        window.setTimeout(() => setCopiedCmdIdx(null), 1500);
                      }}
                      className='inline-flex items-center gap-1 rounded-md cp-accent-btn px-2.5 py-1 text-[11px] font-semibold cursor-pointer'
                    >
                      {copiedCmdIdx === idx ? <Check className='w-3 h-3' /> : <Copy className='w-3 h-3' />}
                      <span>{copiedCmdIdx === idx ? 'Copié' : 'Copier'}</span>
                    </button>
                  </div>
                  <pre className='px-3 py-2.5 font-mono text-[11px] leading-relaxed text-[var(--cp-text-primary)] whitespace-pre-wrap overflow-x-auto bg-[var(--cp-canvas-bg)]/60'>
                    {cmd.commandText}
                  </pre>
                </div>
              ))}
            </div>
          </div>
        );
      },
    },
    {
      key: 'integration',
      num: '09',
      title: 'Intégration des commandes',
      summary: `${clientWorkflows.length} commande(s) · ${builderId.reference}`,
      icon: <Layers className='w-3.5 h-3.5 text-[var(--cp-accent-bg)]' />,
      renderBody: () => (
        <div className='space-y-3'>
          <div className='grid grid-cols-1 sm:grid-cols-3 gap-2 rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] p-3 text-[11px]'>
            <div>
              <div className='text-[10px] text-[var(--cp-text-muted)]'>Workflow builder</div>
              <div className='font-semibold text-[var(--cp-text-primary)] truncate'>{builderId.nom}</div>
            </div>
            <div>
              <div className='text-[10px] text-[var(--cp-text-muted)]'>Référence collaborative</div>
              <div className='font-mono font-semibold text-[var(--cp-accent-bg)] truncate'>{builderId.reference}</div>
            </div>
            <div>
              <div className='text-[10px] text-[var(--cp-text-muted)]'>Dernière date</div>
              <div className='font-mono text-[var(--cp-text-secondary)] truncate'>{builderId.dateHeure}</div>
            </div>
          </div>

          {clientWorkflows.length === 0 ? (
            <div className='rounded-xl border border-dashed border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-3 py-4 text-center text-[11px] text-[var(--cp-text-muted)]'>
              Aucune commande client enregistrée dans Workflow Command Builder pour le moment.
            </div>
          ) : (
            <div className='space-y-1.5'>
              {clientWorkflows.map((wf) => {
                const isPending = wf.validationStatus === 'en_attente_validation' || !wf.applied;
                const res = extractCommandLinesAndResources(wf.tree);
                return (
                  <div
                    key={wf.id}
                    className='flex items-center justify-between gap-2 rounded-xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] px-3 py-2 text-xs'
                  >
                    <div className='min-w-0 flex-1'>
                      <div className='flex items-center gap-2'>
                        <span className='font-mono text-[10.5px] font-semibold text-[var(--cp-accent-bg)] shrink-0'>
                          {wf.referenceCode}
                        </span>
                        <span className='font-semibold text-[var(--cp-text-primary)] truncate'>
                          {wf.categoryName} → {wf.etapeName}
                        </span>
                      </div>
                      <div className='text-[10.5px] text-[var(--cp-text-muted)] truncate'>
                        {res.commandLines.length} paramètre(s) · {res.attachedDocuments.length} doc(s)
                      </div>
                    </div>
                    {isPending ? (
                      <span className='shrink-0 rounded-md bg-amber-500/15 border border-amber-500/35 px-2 py-0.5 text-[10.5px] font-semibold text-amber-700 dark:text-amber-300'>
                        En attente de validation
                      </span>
                    ) : (
                      <span className='shrink-0 rounded-md bg-[var(--cp-accent-soft-bg)] px-2 py-0.5 text-[10.5px] font-semibold text-[var(--cp-accent-soft-text)]'>
                        Appliquée
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className='rounded-2xl border border-[var(--cp-border-subtle)] bg-[var(--cp-surface-bg)] overflow-hidden shadow-2xs'>
      <div className='px-4 py-2.5 border-b border-[var(--cp-border-subtle)] bg-[var(--cp-canvas-bg)]/70 flex items-center justify-between gap-2'>
        <div className='flex items-center gap-2 min-w-0'>
          <Layers className='w-3.5 h-3.5 text-[var(--cp-accent-bg)] shrink-0' />
          <span className='text-xs font-semibold text-[var(--cp-text-primary)] truncate'>
            Informations renseignées dans l’onboarding
          </span>
        </div>
        <span className='text-[10.5px] text-[var(--cp-text-muted)] shrink-0'>
          Même format · Accordéon
        </span>
      </div>

      <div className='divide-y divide-[var(--cp-border-subtle)]'>
        {sections.map((sec) => {
          const isOpen = openSections[sec.key];
          return (
            <div key={sec.key}>
              <button
                type='button'
                aria-expanded={isOpen}
                onClick={() => toggleSection(sec.key)}
                className='w-full flex items-center justify-between gap-2.5 px-4 py-2.5 text-left hover:bg-[var(--cp-sidebar-hover)] transition-colors cursor-pointer'
              >
                <div className='flex items-center gap-2 min-w-0 flex-1'>
                  {isOpen ? (
                    <ChevronDown className='w-3.5 h-3.5 text-[var(--cp-accent-bg)] shrink-0' />
                  ) : (
                    <ChevronRight className='w-3.5 h-3.5 text-[var(--cp-text-muted)] shrink-0' />
                  )}
                  {sec.icon}
                  <span className='font-mono text-[11px] font-semibold text-[var(--cp-accent-bg)] shrink-0'>
                    {sec.num}.
                  </span>
                  <span className='text-xs font-semibold text-[var(--cp-text-primary)] shrink-0'>
                    {sec.title}
                  </span>
                  <span className='text-[11px] text-[var(--cp-text-muted)] truncate'>· {sec.summary}</span>
                </div>
              </button>

              {isOpen && (
                <div className='px-4 py-3.5 bg-[var(--cp-canvas-bg)]/45 border-t border-[var(--cp-border-subtle)]'>
                  {sec.renderBody()}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OnboardingSnapshotAccordion;
