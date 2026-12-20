import React from 'react';
import { DEFAULT_ONBOARDING_ROUTING_CONFIG } from '../data/onboardingRouting';
import type {
  AgentChatExpansionLevel,
  AgentMcpUiAction,
  AgentSettingsConfig,
  AgentWorkspaceMessage,
} from '../types/clientWorkflow';
import type { ClientSessionConfig } from '../types/workflow';
import { stripMarkdownForSpeech } from '../utils/agentWorkspaceEngine';
import AgentChatSlide from './AgentChatSlide';
import AgentSettingsSlide from './AgentSettingsSlide';
import AgentVoiceSlide from './AgentVoiceSlide';

export interface ReportModelerAgentSlidesProps {
  workspaceMode: 'dashboard' | 'audit' | 'cac';
  auditSubMode?: 'doc' | 'slides';
  isDark: boolean;
  userSession?: ClientSessionConfig;
  isDemoAccount?: boolean;
  chatLevel: AgentChatExpansionLevel;
  onChangeChatLevel: (level: AgentChatExpansionLevel) => void;
  activeDoubleLeafEntryId: string | null;
  onSelectDoubleLeafEntry: (id: string | null) => void;
  voiceOpen: boolean;
  onToggleVoice: (open: boolean) => void;
  settingsOpen: boolean;
  onToggleSettings: (open: boolean) => void;
  messages: AgentWorkspaceMessage[];
  agentSettings: AgentSettingsConfig;
  serverGeminiConfigured?: boolean;
  isSending: boolean;
  isSavingSettings?: boolean;
  saveFeedback?: string | null;
  liveContextText?: string;
  onSendMessage: (text: string, source?: 'chat' | 'voice') => Promise<string | void>;
  onClearChat: () => void;
  onChangeSettings: (next: AgentSettingsConfig) => void;
  onSaveSettings: (next?: AgentSettingsConfig) => void;
  onMcpUiAction?: (action: AgentMcpUiAction) => void;
}

const DASHBOARD_STARTERS = [
  'Ajoute un groupe Indicateurs & Pilotage avec PLN-01, PLN-02 et PLN-03',
  'Mets à jour le titre de couverture et active le sommaire automatique',
  'Ajoute un commentaire de synthèse sur les retards calendaires du plan annuel',
];

const AUDIT_STARTERS = [
  'Rédige une FRAP complète sur l’absence de revue des rapprochements bancaires',
  'Ajoute les composants FRAP-01 et FRAP-02 dans le chapitre Dossier des FRAP',
  'Lance l’automatisation séquentielle des nodes FRAP & Slides',
];

const CAC_STARTERS = [
  'Analyse le dépassement du seuil de signification et propose une formulation ISA 705',
  'Rédige une recommandation contrôle des comptes selon le SYSCOHADA révisé',
  'Vérifie la cohérence des FRAP-CIC avec les notes aux états financiers',
];

export const ReportModelerAgentSlides: React.FC<ReportModelerAgentSlidesProps> = ({
  workspaceMode,
  auditSubMode,
  isDark,
  userSession,
  isDemoAccount = false,
  chatLevel,
  onChangeChatLevel,
  activeDoubleLeafEntryId,
  onSelectDoubleLeafEntry,
  voiceOpen,
  onToggleVoice,
  settingsOpen,
  onToggleSettings,
  messages,
  agentSettings,
  serverGeminiConfigured,
  isSending,
  isSavingSettings,
  saveFeedback,
  liveContextText,
  onSendMessage,
  onClearChat,
  onChangeSettings,
  onSaveSettings,
  onMcpUiAction,
}) => {
  const lastAssistantReply = React.useMemo(() => {
    const last = [...messages].reverse().find((m) => m.role === 'assistant');
    return last ? stripMarkdownForSpeech(last.content) : '';
  }, [messages]);

  const chatContainerWidth =
    chatLevel === 'double'
      ? 'w-[620px] xl:w-[720px] shrink-0'
      : 'w-[350px] sm:w-[400px] shrink-0';

  const contextSubtitle =
    workspaceMode === 'dashboard'
      ? 'MCP Dashboard · Composants PLN, Arbre & Couverture'
      : workspaceMode === 'cac'
      ? 'MCP Rapport CAC · ISA 265 / ISA 705, Seuil & Notes'
      : auditSubMode === 'slides'
      ? 'MCP Slides FRAP · Nodes, Exécution & Export Doc'
      : 'MCP Audit FRAP · Rédaction FRAP, Arbre & Word';

  return (
    <>
      <div
        data-report-slide-id='agent_chat'
        className='flex shrink-0 min-h-0'
      >
        <AgentChatSlide
          open={chatLevel !== 'retracted'}
          onToggleOpen={(open) => onChangeChatLevel(open ? 'single' : 'retracted')}
          expansionLevel={chatLevel}
          onChangeExpansionLevel={onChangeChatLevel}
          activeDoubleLeafEntryId={activeDoubleLeafEntryId}
          onSelectDoubleLeafEntry={onSelectDoubleLeafEntry}
          title='Agent Modélisateur'
          subtitle={contextSubtitle}
          isDark={isDark}
          userSession={userSession}
          messages={messages}
          allWorkflows={[]}
          authorizedWorkflows={[]}
          apiKeyStatus={agentSettings.apiKeyStatus}
          isDemoAccount={isDemoAccount}
          isSending={isSending}
          executingWorkflowId={null}
          onSendMessage={async (txt) => {
            await onSendMessage(txt, 'chat');
          }}
          onExecuteWorkflow={async () => undefined}
          onOpenInPipeline={() => undefined}
          onOpenSettings={() => onToggleSettings(true)}
          onClearChat={onClearChat}
          showVoiceToggle
          voiceOpen={voiceOpen}
          onToggleVoice={() => onToggleVoice(!voiceOpen)}
          showQuickLaunchBar={false}
          promptStarters={
            workspaceMode === 'dashboard'
              ? DASHBOARD_STARTERS
              : workspaceMode === 'cac'
              ? CAC_STARTERS
              : AUDIT_STARTERS
          }
          inputPlaceholder={
            workspaceMode === 'dashboard'
              ? 'Ajouter PLN-01, modifier la couverture, réorganiser le rapport…'
              : workspaceMode === 'cac'
              ? 'Analyser le seuil, rédiger une reco CC ou FRAP-CIC, ajuster l’opinion ISA 705…'
              : 'Rédiger une FRAP, ajouter FRAP-02, lancer les nodes séquentiels…'
          }
          containerClassName={chatContainerWidth}
        />
      </div>

      <div
        data-report-slide-id='agent_voice'
        className='flex shrink-0 min-h-0'
      >
        <AgentVoiceSlide
          open={voiceOpen}
          onToggleOpen={onToggleVoice}
          agentTitle='Agent Modélisateur · Rapport & FRAP'
          agentMode='modeler'
          liveContextText={liveContextText}
          isBusy={isSending}
          lastAgentReply={lastAssistantReply}
          onSubmitVoicePrompt={(txt) => onSendMessage(txt, 'voice')}
          onMcpUiAction={onMcpUiAction}
        />
      </div>

      <div
        data-report-slide-id='agent_settings'
        className='flex shrink-0 min-h-0'
      >
        <AgentSettingsSlide
          open={settingsOpen}
          onToggleOpen={onToggleSettings}
          mode='modeler'
          settings={agentSettings}
          routingConfig={DEFAULT_ONBOARDING_ROUTING_CONFIG}
          serverGeminiConfigured={serverGeminiConfigured}
          isSaving={isSavingSettings}
          saveFeedback={saveFeedback}
          onChangeSettings={onChangeSettings}
          onSaveSettings={onSaveSettings}
          onOpenScenario={() => undefined}
          showScenarioSections={false}
          subtitleOverride='Prompt système Modélisateur, clé API & accès MCP rapport'
        />
      </div>
    </>
  );
};

export default ReportModelerAgentSlides;
