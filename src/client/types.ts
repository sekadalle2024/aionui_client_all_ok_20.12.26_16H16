import type { LeadBalanceSavedData } from './utils/leadBalanceEngine';
import type { EchantillonnageSavedData } from './utils/echantillonnageEngine';

export type AccountType = 'admin' | 'client' | 'demo' | 'plg';
export type ClientStatus = 'autorise' | 'bloque' | 'suspendu' | 'en_attente';
export type RegistrationMode = 'cas1' | 'cas2';
export type WorkflowType = 'n8n' | 'n8n-multi-workflow';

export const DEMO_OVERLOAD_NOTIFICATION_TABLE =
  "| Notification |\n|---|\n| Serveur indisponible. Merci de contacter l'éditeur |";

export interface DemarrerCommandMeta {
  softwareId?: string;
  logiciel?: string;
  phase?: string;
  etape?: string;
  mode?: string;
  modeId?: string;
  normalCommand?: string;
}

export interface SaasSoftwareInfo {
  id: string;
  name: string;
}

export interface EvaluatedSoftwareSecurity {
  softwareId: string;
  softwareName: string;
  hasSubscription: boolean;
  debutAbonnement: string;
  finAbonnement: string;
  clientApiKey: string;
  apiKeyFormatValid: boolean;
  apiKeyConform: boolean;
  periodValid: boolean;
  daysRemaining: number;
  nodeUnlocked: boolean;
  isActive: boolean;
}

export interface ClientSubscriptionView {
  no: number;
  id: string;
  softwareId: string;
  softwareName: string;
  debutAbonnement: string;
  finAbonnement: string;
  clientApiKey: string;
  apiKeyConform: boolean;
  periodValid: boolean;
  daysRemaining: number;
  isActive: boolean;
}

export interface ClientUser {
  id: string;
  username: string;
  nom: string;
  prenom: string;
  email: string;
  role: 'admin' | 'user';
  accountType: AccountType;
  status: ClientStatus;
  createdAt?: number;
  clientApiKeys: Record<string, string>;
  subscriptionsView: ClientSubscriptionView[];
  softwareAccess: Record<string, EvaluatedSoftwareSecurity>;
  registrationMode: RegistrationMode;
}

export interface StoredConversation {
  id: string;
  userId: string;
  name: string;
  type: WorkflowType;
  createdAt: number;
  updatedAt: number;
}

export interface ConsoSavedData {
  fullContent?: string;
  simpleContent?: string;
  updatedAt?: number;
}

export interface StoredMessage {
  id: string;
  conversationId: string;
  userId: string;
  role: 'user' | 'assistant';
  content: string;
  metadata?: Record<string, unknown> & {
    format?: string;
    endpoint?: string;
    caseName?: string;
    routeKey?: string;
    error?: string;
    method?: string;
    sampleSize?: number | null;
    interval?: number | null;
    fixedRecords?: number[] | null;
    monetaryColumn?: string | null;
    consoData?: Record<string, ConsoSavedData>;
    leadBalanceData?: LeadBalanceSavedData;
    _leadDomSyncedAt?: number;
    samplingData?: EchantillonnageSavedData;
    _samplingDomSyncedAt?: number;
    attachments?: ClaraAttachmentPayload[];
  };
  createdAt: number;
}

export const EAUDIT_CHAT_JSON_SCHEMA = 'eaudit.chat.mission.v1' as const;

export interface EAuditChatExportMessage {
  id?: string;
  role: 'user' | 'assistant';
  content: string;
  metadata?: StoredMessage['metadata'];
  createdAt?: number;
}

export interface EAuditChatExportPayload {
  schema: typeof EAUDIT_CHAT_JSON_SCHEMA;
  version: '1.0';
  exportedAt: string;
  sourceApp: 'E-audit';
  mission: {
    id?: string;
    name: string;
    type: WorkflowType;
    createdAt?: number;
    updatedAt?: number;
  };
  messages: EAuditChatExportMessage[];
  stats: {
    messageCount: number;
  };
}

export interface AdminSubscriptionItem extends ClientSubscriptionView {
  apiKey: string;
}

export interface AdminClientEntry {
  no: number;
  id: string;
  username: string;
  password?: string;
  nom: string;
  prenom: string;
  email: string;
  accountType: AccountType;
  status: ClientStatus;
  createdAt: number;
  subscriptions: AdminSubscriptionItem[];
}

export interface AdminOverviewResponse {
  success: boolean;
  registrationMode: RegistrationMode;
  demoRouteAdmin: boolean;
  demoWebhookUrl?: string;
  softwares: SaasSoftwareInfo[];
  clients: AdminClientEntry[];
}

export type ClaraAttachmentType = 'excel' | 'word' | 'pdf' | 'text' | 'json';

export interface ClaraAttachmentPayload {
  id: string;
  name: string;
  filename: string;
  type: ClaraAttachmentType;
  mimeType: string;
  size: number;
  processed: boolean;
  extractedText: string;
  hierarchicalData?: Record<string, unknown>;
  structuredData?: Record<string, unknown>;
  tables?: Record<string, Record<string, unknown>[]>[];
  sheets?: Record<string, Record<string, unknown>[]>;
  tableCount?: number;
  pageCount?: number;
  rawBase64?: string;
  parserEngine: string;
  processingResult: {
    success: boolean;
    method: string;
    error?: string;
  };
}

export interface MissionShareParticipant {
  clientId: string;
  displayName: string;
  role: 'owner' | 'reviewer';
  connectedAt: number;
}

export interface VoiceCallParticipant {
  peerId: string;
  displayName: string;
  role: 'owner' | 'reviewer';
  muted: boolean;
  handRaised: boolean;
  speaking: boolean;
  joinedAt: number;
}

export interface MissionShareComment {
  id: string;
  shareId: string;
  authorName: string;
  authorRole: 'owner' | 'reviewer';
  messageId?: string;
  content: string;
  kind?: 'text' | 'voice';
  audioDataUrl?: string;
  audioMimeType?: string;
  audioDurationSec?: number;
  createdAt: number;
}

export type ReviewPointStatus = 'open' | 'in_progress' | 'resolved';
export type ReviewPointPriority = 'low' | 'medium' | 'high' | 'critical';

export interface MissionReviewPoint {
  id: string;
  shareId: string;
  code: string;
  title: string;
  description: string;
  priority: ReviewPointPriority;
  status: ReviewPointStatus;
  authorName: string;
  authorRole: 'owner' | 'reviewer';
  assigneeName?: string;
  messageId?: string;
  resolutionNote?: string;
  resolvedBy?: string;
  resolvedAt?: number;
  createdAt: number;
  updatedAt: number;
}

export interface MissionShareSummary {
  id: string;
  shareToken: string;
  conversationId: string;
  conversationTitle: string;
  ownerDisplayName: string;
  title: string;
  allowComments: boolean;
  isActive: boolean;
  createdAt: number;
  updatedAt: number;
  commentsCount: number;
  reviewPointsCount?: number;
  openReviewPointsCount?: number;
  voiceCallCount?: number;
}

export interface SharedMissionSnapshot {
  shareId: string;
  title: string;
  conversationId: string;
  conversationTitle: string;
  ownerDisplayName: string;
  allowComments: boolean;
  isActive: boolean;
  createdAt: number;
  updatedAt: number;
  messages: StoredMessage[];
  comments: MissionShareComment[];
  reviewPoints?: MissionReviewPoint[];
  activeParticipants?: MissionShareParticipant[];
  voiceCallParticipants?: VoiceCallParticipant[];
}

export interface SharedFolderFileItem {
  id: string;
  name: string;
  mimeType: string;
  sizeBytes: number;
  direction: 'output' | 'received';
  uploadedByEmail: string;
  contentText?: string;
  jsonContent?: unknown;
  createdAt: number;
}

export interface SharedFolderItem {
  id: string;
  shareToken: string;
  ownerUserId: string;
  ownerEmail?: string;
  ownerDisplayName: string;
  name: string;
  authorizedEmails: string[];
  allowExternalUpload: boolean;
  files: SharedFolderFileItem[];
  createdAt: number;
  updatedAt: number;
}

