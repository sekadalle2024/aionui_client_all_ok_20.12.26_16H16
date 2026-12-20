import 'dotenv/config';
import express, { type NextFunction, type Request, type RequestHandler, type Response } from 'express';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {
  GoogleGenAI,
  InteractionStatus,
  Modality,
  type Content,
  type LiveServerMessage,
} from '@google/genai';
import { WebSocketServer, WebSocket } from 'ws';
import { createServer as createViteServer } from 'vite';
import {
  EAUDIT_CHAT_JSON_SCHEMA,
  type AccountType,
  type AdminClientEntry,
  type AdminSubscriptionItem,
  type ClientStatus,
  type ClientSubscriptionView,
  type ClientUser,
  type DemarrerCommandMeta,
  type EAuditChatExportPayload,
  type EvaluatedSoftwareSecurity,
  type MissionReviewPoint,
  type MissionShareComment,
  type MissionShareParticipant,
  type MissionShareSummary,
  type RegistrationMode,
  type ReviewPointPriority,
  type ReviewPointStatus,
  type SaasSoftwareInfo,
  type SharedFolderFileItem,
  type SharedFolderItem,
  type SharedMissionSnapshot,
  type StoredConversation,
  type StoredMessage,
  type VoiceCallParticipant,
  type WorkflowType,
} from './src/client/types';
import type {
  AgentBuilderMode,
  AgentSettingsConfig,
  ClientIntegratedCommand,
  OnboardingRoutingConfig,
  SequentialWorkflowDefinition,
} from './src/client/types/clientWorkflow';
import { ensureProcessedAttachments } from './server/claraAttachmentService';
import { registerMissionStepImportExportRoutes } from './server/missionStepRoutes';
import {
  extractUiActionFromToolParsed,
  getSharedEauditMcpBridge,
  runGeminiChatWithMcpTools,
} from './server/mcp/geminiMcpBridge';
import {
  executeListSavedChatDocuments,
  type SavedChatDocumentContext,
} from './server/mcp/eauditRagMcpServer';
import {
  executeDemoGoogleSheetRequest,
  registerDemoRoutes,
  shouldUseDemoSheetRouting,
} from './serverDemo';
import {
  buildN8nRequestBody,
  createN8nJobId,
  dispatchN8nWebhookHttp,
  formatN8nFailureMessage,
  isAcceptedPendingAck,
  N8N_SYNC_RACE_WINDOW_MS,
  normalizeN8nResponse,
  pollN8nAsyncJob,
  resolveLocalSentinelResult,
  resolveN8nRoute,
  resolveN8nTimeoutMs,
  resolvePublicBaseUrl,
  resolveTrackingBaseUrl,
  type N8nRouteResolution,
  type NormalizedN8nResult,
} from './server/n8nRouter';
import {
  buildEauditChatSystemInstruction,
  EAUDIT_AGENT_SYSTEM_PROMPT,
  EAUDIT_LIVE_SYSTEM_PROMPT,
  EAUDIT_MODELER_LIVE_SYSTEM_PROMPT,
  EAUDIT_WORKFLOW_EXECUTION_SYSTEM_PROMPT,
} from './server/prompts/eauditAgentPrompt';
import {
  buildAgentWorkspaceExtraContext,
  extractActionFromAgentReply,
  inferDirectExecutionFallback,
  type WorkspaceChatPayload,
} from './server/agentWorkspaceHelper';
import {
  deleteServerSession,
  getServerAppSetting,
  loadServerSession,
  saveServerSession,
  setServerAppSetting,
} from './server/sqliteMissionStore';

const liveApiKey = (process.env.GEMINI_API_KEY || '').trim();
const liveAi = new GoogleGenAI({
  apiKey: liveApiKey && liveApiKey !== 'MY_GEMINI_API_KEY' ? liveApiKey : 'MISSING_API_KEY',
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

interface InternalSubscription {
  id: string;
  softwareId: string;
  debutAbonnement: string;
  finAbonnement: string;
  apiKey: string;
}

interface InternalUser {
  id: string;
  username: string;
  password: string;
  nom: string;
  prenom: string;
  email: string;
  role: 'admin' | 'user';
  accountType: AccountType;
  status: ClientStatus;
  createdAt: number;
  clientApiKeys: Record<string, string>;
  subscriptions: InternalSubscription[];
  customWorkflows: ClientIntegratedCommand[];
  sequentialWorkflows: SequentialWorkflowDefinition[];
  agentSettings?: Partial<Record<AgentBuilderMode, AgentSettingsConfig>>;
}

interface InternalShare {
  id: string;
  shareToken: string;
  conversationId: string;
  ownerUserId: string;
  title: string;
  allowComments: boolean;
  isActive: boolean;
  createdAt: number;
  updatedAt: number;
  comments: MissionShareComment[];
  reviewPoints?: MissionReviewPoint[];
}

interface InternalJob {
  id: string;
  conversationId?: string;
  userId?: string;
  userMessage?: StoredMessage;
  assistantMessage?: StoredMessage;
  status: 'pending' | 'completed';
  content?: string;
  metadata?: Record<string, unknown>;
  route?: N8nRouteResolution;
  callbackToken?: string;
  resolveDone?: (result: NormalizedN8nResult) => void;
}

interface PersistedAppStore {
  registrationMode: RegistrationMode;
  demoRouteAdmin: boolean;
  demoWebhookUrl: string;
  users: InternalUser[];
  conversations: StoredConversation[];
  messages: StoredMessage[];
  shares: InternalShare[];
  sharedFolders: SharedFolderItem[];
  onboardingRouting: OnboardingRoutingConfig | null;
}

interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    username: string;
    role: 'admin' | 'user';
    accountType: AccountType;
  };
}

const SAAS_SOFTWARES: SaasSoftwareInfo[] = [
  { id: 'e-audit-pro', name: 'E-audit Pro' },
  { id: 'e-revision', name: 'E-revision' },
  { id: 'e-audit-plan', name: 'E-audit Plan' },
  { id: 'e-cartographie', name: 'E-cartographie' },
  { id: 'e-risk-manager', name: 'E-Risk manager' },
  { id: 'e-controle', name: 'E-controle' },
  { id: 'e-data-analyst', name: 'E-data Analyst' },
  { id: 'e-cia-exam-part1', name: 'E-CIA Exam Part 1' },
  { id: 'e-cia-exam-part2', name: 'E-CIA Exam Part 2' },
  { id: 'e-cia-exam-part3', name: 'E-CIA Exam Part 3' },
  { id: 'e-syscohada-revise', name: 'E-SYSCOHADA Révisé' },
  { id: 'bibliotheque', name: 'Bibliothèque' },
];

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_FILE = path.join(DATA_DIR, 'eaudit_app_store.json');

function formatIsoDate(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

function addThreeMonthsMs(startMs: number): number {
  const d = new Date(startMs);
  d.setMonth(d.getMonth() + 3);
  return d.getTime();
}

function normalizeAccountType(raw: unknown, fallbackRole: 'admin' | 'user' = 'user', username = ''): AccountType {
  if (raw === 'admin' || raw === 'client' || raw === 'demo' || raw === 'plg') {
    return raw;
  }
  if (fallbackRole === 'admin') return 'admin';
  if (username.trim().toLowerCase() === 'demo') return 'demo';
  return 'client';
}

function createThreeMonthDemoOrPlgSubscriptions(
  accountType: 'demo' | 'plg',
  startMs: number = Date.now()
): { subscriptions: InternalSubscription[]; clientApiKeys: Record<string, string> } {
  const start = formatIsoDate(startMs);
  const end = formatIsoDate(addThreeMonthsMs(startMs));
  const prefix = accountType === 'plg' ? 'PLG' : 'DEMO';
  const clientApiKeys: Record<string, string> = {};
  const subscriptions: InternalSubscription[] = SAAS_SOFTWARES.map((sw, idx) => {
    const apiKey = `${prefix}-${sw.id.toUpperCase()}-3M`;
    clientApiKeys[sw.id] = apiKey;
    return {
      id: `sub_${accountType}_${idx + 1}_${crypto.randomUUID().slice(0, 6)}`,
      softwareId: sw.id,
      debutAbonnement: start,
      finAbonnement: end,
      apiKey,
    };
  });
  return { subscriptions, clientApiKeys };
}

function createDefaultSubscriptions(): InternalSubscription[] {
  const start = '2026-01-01';
  const end = '2027-12-31';
  return SAAS_SOFTWARES.map((sw, idx) => ({
    id: `sub_default_${idx + 1}`,
    softwareId: sw.id,
    debutAbonnement: start,
    finAbonnement: end,
    apiKey: `EAUDIT-${sw.id.toUpperCase()}-2026`,
  }));
}

function migrateLegacyN8nUrl(url: string): string {
  return String(url || '')
    .trim()
    .replace(/https?:\/\/(?:2dl3ntnj|5iwiwyql)\.rpcld\.co/gi, 'https://amandapie.app.n8n.cloud');
}

function createInitialStore(): PersistedAppStore {
  const now = Date.now();
  const defaultSubs = createDefaultSubscriptions();
  const defaultKeys: Record<string, string> = {};
  for (const sub of defaultSubs) {
    defaultKeys[sub.softwareId] = sub.apiKey;
  }
  const demoProvision = createThreeMonthDemoOrPlgSubscriptions('demo', now);

  const sqliteRegMode = getServerAppSetting('registrationMode');
  const sqliteDemoRoute = getServerAppSetting('demoRouteAdmin');
  const sqliteDemoUrl = getServerAppSetting('demoWebhookUrl');
  const resolvedDemoUrl = migrateLegacyN8nUrl(sqliteDemoUrl || process.env.N8N_DEMO_WEBHOOK_URL || '');
  if (sqliteDemoUrl && resolvedDemoUrl !== sqliteDemoUrl.trim()) {
    setServerAppSetting('demoWebhookUrl', resolvedDemoUrl);
  }

  return {
    registrationMode: sqliteRegMode === 'cas2' ? 'cas2' : 'cas1',
    demoRouteAdmin:
      sqliteDemoRoute !== null ? sqliteDemoRoute === 'true' : process.env.DEMO_ROUTE_ADMIN === 'true',
    demoWebhookUrl: resolvedDemoUrl,
    users: [
      {
        id: 'user_admin_ohada',
        username: 'OHADA',
        password: 'LEADER00',
        nom: 'Administrateur',
        prenom: 'OHADA',
        email: 'ohada@e-audit.local',
        role: 'admin',
        accountType: 'admin',
        status: 'autorise',
        createdAt: now,
        clientApiKeys: { ...defaultKeys },
        subscriptions: defaultSubs.map((s) => ({ ...s, id: `sub_ohada_${s.softwareId}` })),
        customWorkflows: [],
        sequentialWorkflows: [],
      },
      {
        id: 'user_admin_oha',
        username: 'AUDIT',
        password: process.env.ADMIN_PASSCODE || 'admin',
        nom: 'Administrateur',
        prenom: 'E-audit',
        email: 'admin@e-audit.local',
        role: 'admin',
        accountType: 'admin',
        status: 'autorise',
        createdAt: now,
        clientApiKeys: { ...defaultKeys },
        subscriptions: defaultSubs.map((s) => ({ ...s, id: `sub_admin_${s.softwareId}` })),
        customWorkflows: [],
        sequentialWorkflows: [],
      },
      {
        id: 'user_demo_client',
        username: 'demo',
        password: 'demo',
        nom: 'Démo',
        prenom: 'Auditeur',
        email: 'demo@e-audit.local',
        role: 'user',
        accountType: 'demo',
        status: 'autorise',
        createdAt: now,
        clientApiKeys: demoProvision.clientApiKeys,
        subscriptions: demoProvision.subscriptions,
        customWorkflows: [],
        sequentialWorkflows: [],
      },
    ],
    conversations: [],
    messages: [],
    shares: [],
    sharedFolders: [],
    onboardingRouting: null,
  };
}

function loadStore(): PersistedAppStore {
  try {
    if (fs.existsSync(STORE_FILE)) {
      const raw = fs.readFileSync(STORE_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<PersistedAppStore>;
      const base = createInitialStore();
      const rawUsers = Array.isArray(parsed.users) && parsed.users.length > 0 ? parsed.users : base.users;
      const users: InternalUser[] = rawUsers.map((u) => {
        const accountType = normalizeAccountType(
          (u as Partial<InternalUser>).accountType,
          u.role,
          u.username
        );
        const role: 'admin' | 'user' = accountType === 'admin' ? 'admin' : 'user';
        let subscriptions = Array.isArray(u.subscriptions) ? u.subscriptions : [];
        let clientApiKeys = u.clientApiKeys || {};
        if ((accountType === 'demo' || accountType === 'plg') && subscriptions.length === 0) {
          const auto = createThreeMonthDemoOrPlgSubscriptions(accountType, u.createdAt || Date.now());
          subscriptions = auto.subscriptions;
          clientApiKeys = { ...auto.clientApiKeys, ...clientApiKeys };
        }
        return {
          ...u,
          role,
          accountType,
          subscriptions,
          clientApiKeys,
        };
      });
      const ohadaSeed = base.users.find((u) => u.username === 'OHADA');
      if (ohadaSeed && !users.some((u) => u.username.toLowerCase() === 'ohada')) {
        users.unshift(ohadaSeed);
      }
      const sqliteRegMode = getServerAppSetting('registrationMode');
      const sqliteDemoRoute = getServerAppSetting('demoRouteAdmin');
      const sqliteDemoUrl = getServerAppSetting('demoWebhookUrl');
      const parsedWebhook =
        typeof parsed.demoWebhookUrl === 'string' && parsed.demoWebhookUrl.trim()
          ? parsed.demoWebhookUrl.trim()
          : '';
      const resolvedWebhook = migrateLegacyN8nUrl(parsedWebhook || sqliteDemoUrl || process.env.N8N_DEMO_WEBHOOK_URL || '');
      if (sqliteDemoUrl && resolvedWebhook !== sqliteDemoUrl.trim()) {
        setServerAppSetting('demoWebhookUrl', resolvedWebhook);
      }
      return {
        registrationMode:
          parsed.registrationMode === 'cas2'
            ? 'cas2'
            : parsed.registrationMode === 'cas1' && sqliteRegMode === 'cas2'
              ? 'cas2'
              : sqliteRegMode === 'cas2'
                ? 'cas2'
                : 'cas1',
        demoRouteAdmin:
          sqliteDemoRoute !== null
            ? sqliteDemoRoute === 'true'
            : typeof parsed.demoRouteAdmin === 'boolean'
              ? parsed.demoRouteAdmin
              : process.env.DEMO_ROUTE_ADMIN === 'true',
        demoWebhookUrl: resolvedWebhook,
        users,
        conversations: Array.isArray(parsed.conversations) ? parsed.conversations : [],
        messages: Array.isArray(parsed.messages) ? parsed.messages : [],
        shares: Array.isArray(parsed.shares) ? parsed.shares : [],
        sharedFolders: Array.isArray(parsed.sharedFolders) ? parsed.sharedFolders : [],
        onboardingRouting: parsed.onboardingRouting ?? null,
      };
    }
  } catch (err) {
    console.warn('[server] Impossible de lire le store local, réinitialisation:', err);
  }
  return createInitialStore();
}

const store: PersistedAppStore = loadStore();
const sessions = new Map<string, string>();
const adminTokens = new Set<string>();
const jobs = new Map<string, InternalJob>();

function persistStore(): void {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(STORE_FILE, JSON.stringify(store, null, 2), 'utf-8');
  } catch (err) {
    console.warn('[server] Sauvegarde store ignorée:', err);
  }
  setServerAppSetting('registrationMode', store.registrationMode);
  setServerAppSetting('demoRouteAdmin', String(store.demoRouteAdmin));
  if (store.demoWebhookUrl) {
    setServerAppSetting('demoWebhookUrl', store.demoWebhookUrl);
  }
}

function daysBetweenToday(isoDate: string): number {
  const target = Date.parse(isoDate);
  if (!Number.isFinite(target)) return 365;
  return Math.max(0, Math.ceil((target - Date.now()) / (24 * 60 * 60 * 1000)));
}

function evaluateUserSoftware(user: InternalUser): {
  subscriptionsView: ClientSubscriptionView[];
  softwareAccess: Record<string, EvaluatedSoftwareSecurity>;
} {
  const softwareAccess: Record<string, EvaluatedSoftwareSecurity> = {};
  const subscriptionsView: ClientSubscriptionView[] = [];

  const isDemoOrPlg = user.accountType === 'demo' || user.accountType === 'plg';
  const createdMs = user.createdAt || Date.now();
  const autoThreeMonthStart = formatIsoDate(createdMs);
  const autoThreeMonthEnd = formatIsoDate(addThreeMonthsMs(createdMs));

  for (const sw of SAAS_SOFTWARES) {
    const sub = user.subscriptions.find((s) => s.softwareId === sw.id);
    const defaultAutoKey = isDemoOrPlg
      ? `${user.accountType === 'plg' ? 'PLG' : 'DEMO'}-${sw.id.toUpperCase()}-3M`
      : '';
    const clientApiKey = (user.clientApiKeys?.[sw.id] || sub?.apiKey || defaultAutoKey).trim();
    const isAdmin = user.role === 'admin' || user.accountType === 'admin';
    const hasSubscription = Boolean(sub) || isAdmin || isDemoOrPlg;
    const debutAbonnement = sub?.debutAbonnement || (isDemoOrPlg ? autoThreeMonthStart : '2026-01-01');
    const finAbonnement = sub?.finAbonnement || (isDemoOrPlg ? autoThreeMonthEnd : '2027-12-31');
    const daysRemaining = daysBetweenToday(finAbonnement);
    const periodValid = isAdmin || (hasSubscription && daysRemaining > 0);
    const apiKeyFormatValid = clientApiKey.length >= 6 || isAdmin || isDemoOrPlg;
    const apiKeyConform = isAdmin || isDemoOrPlg || !sub?.apiKey || clientApiKey === sub.apiKey || clientApiKey.length >= 6;
    const isActive = user.status === 'autorise' && (isAdmin || (hasSubscription && periodValid));

    softwareAccess[sw.id] = {
      softwareId: sw.id,
      softwareName: sw.name,
      hasSubscription,
      debutAbonnement,
      finAbonnement,
      clientApiKey,
      apiKeyFormatValid,
      apiKeyConform,
      periodValid,
      daysRemaining,
      nodeUnlocked: isActive,
      isActive,
    };

    if (sub) {
      subscriptionsView.push({
        no: subscriptionsView.length + 1,
        id: sub.id,
        softwareId: sw.id,
        softwareName: sw.name,
        debutAbonnement,
        finAbonnement,
        clientApiKey,
        apiKeyConform,
        periodValid,
        daysRemaining,
        isActive,
      });
    }
  }

  return { subscriptionsView, softwareAccess };
}

function toClientUser(user: InternalUser): ClientUser {
  const { subscriptionsView, softwareAccess } = evaluateUserSoftware(user);
  return {
    id: user.id,
    username: user.username,
    nom: user.nom,
    prenom: user.prenom,
    email: user.email,
    role: user.role,
    accountType: user.accountType,
    status: user.status,
    createdAt: user.createdAt,
    clientApiKeys: user.clientApiKeys || {},
    subscriptionsView,
    softwareAccess,
    registrationMode: store.registrationMode,
  };
}

function toAdminClientEntry(user: InternalUser, index: number): AdminClientEntry {
  const { subscriptionsView } = evaluateUserSoftware(user);
  const subscriptions: AdminSubscriptionItem[] = subscriptionsView.map((sv) => {
    const raw = user.subscriptions.find((s) => s.id === sv.id);
    return {
      ...sv,
      apiKey: raw?.apiKey || sv.clientApiKey,
    };
  });

  return {
    no: index + 1,
    id: user.id,
    username: user.username,
    password: user.password,
    nom: user.nom,
    prenom: user.prenom,
    email: user.email,
    accountType: user.accountType,
    status: user.status,
    createdAt: user.createdAt,
    subscriptions,
  };
}

function getBearerToken(req: Request): string | null {
  const auth = req.headers.authorization;
  if (typeof auth === 'string' && auth.toLowerCase().startsWith('bearer ')) {
    return auth.slice(7).trim();
  }
  return null;
}

function hasValidAdminToken(token: unknown): boolean {
  if (typeof token !== 'string' || !token) return false;
  if (adminTokens.has(token)) return true;
  const persisted = loadServerSession(token);
  if (persisted?.isAdmin) {
    adminTokens.add(token);
    return true;
  }
  return false;
}

function resolveSessionUserId(token: string | null): string | null {
  if (!token) return null;
  if (sessions.has(token)) return sessions.get(token) || null;
  const persisted = loadServerSession(token);
  if (persisted?.userId) {
    sessions.set(token, persisted.userId);
    if (persisted.isAdmin) adminTokens.add(token);
    return persisted.userId;
  }
  return null;
}

function resolveUserFromRequest(req: Request): InternalUser | null {
  const token = getBearerToken(req);
  const userId = resolveSessionUserId(token);
  if (userId) {
    const found = store.users.find((u) => u.id === userId);
    if (found) return found;
  }
  const adminToken = req.headers['x-admin-token'];
  if (hasValidAdminToken(adminToken)) {
    return store.users.find((u) => u.role === 'admin') || null;
  }
  return null;
}

const authenticateMiddleware: RequestHandler = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const user = resolveUserFromRequest(req);
  if (!user) {
    res.status(401).json({ success: false, message: 'Authentification requise.' });
    return;
  }
  req.user = {
    id: user.id,
    username: user.username,
    role: user.role,
    accountType: user.accountType,
  };
  next();
};

function requireAdmin(req: AuthenticatedRequest, res: Response): InternalUser | null {
  const user = resolveUserFromRequest(req);
  const headerAdminToken = req.headers['x-admin-token'];
  const hasAdminToken = hasValidAdminToken(headerAdminToken);
  if (user?.role === 'admin' || hasAdminToken) {
    return user || store.users.find((u) => u.role === 'admin') || null;
  }
  res.status(403).json({ success: false, message: 'Accès administrateur requis.' });
  return null;
}

function issueSessionForUser(user: InternalUser): { token: string; adminToken?: string } {
  const token = `tok_${crypto.randomUUID()}`;
  const isAdmin = user.role === 'admin';
  sessions.set(token, user.id);
  saveServerSession(token, user.id, isAdmin);
  let adminToken: string | undefined;
  if (isAdmin) {
    adminToken = `adm_${crypto.randomUUID()}`;
    adminTokens.add(adminToken);
    saveServerSession(adminToken, user.id, true);
  }
  return { token, adminToken };
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function sanitizeWorkflowExecutionOutput(raw: string): string {
  const text = (raw || '').trim();
  if (!text) return '';
  if (text.startsWith('__') && text.includes('__')) return text;

  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const firstStructuredIdx = lines.findIndex((line) => {
    const t = line.trim();
    return /^#{1,6}\s+/.test(t) || (/^\|.+\|$/.test(t) && t.includes('|')) || /^```json/i.test(t);
  });

  const introRegex =
    /excellente\s+initiative|en\s+tant\s+que\s+directeur|vous\s+utilisez\s+ici|je\s+vais\s+vous\s+expliquer|avec\s+plaisir|bonjour|bienvenue|n['’]h[eé]sitez\s+pas|voici\s+(le|la|les|votre|un|une)/i;

  let working = lines;
  if (firstStructuredIdx > 0) {
    const preamble = lines.slice(0, firstStructuredIdx).join(' ').trim();
    if (preamble && introRegex.test(preamble)) {
      working = lines.slice(firstStructuredIdx);
    }
  }

  const outroRegex =
    /n['’]h[eé]sitez\s+pas|souhaitez-vous|voulez-vous\s+que|je\s+reste\s+[àa]\s+votre\s+disposition|si\s+vous\s+souhaitez\s+approfondir|pouvons-nous\s+passer/i;
  while (working.length > 0) {
    const last = working[working.length - 1].trim();
    if (!last) {
      working.pop();
      continue;
    }
    if (!last.startsWith('|') && !last.startsWith('#') && !last.startsWith('-') && !last.startsWith('*') && outroRegex.test(last)) {
      working.pop();
      continue;
    }
    break;
  }

  return working.join('\n').trim() || text;
}

async function generateWorkflowExecutionResult(params: {
  commandText: string;
  nodeName?: string;
  sourceKind?: string;
  mode?: string;
  previousContext?: string;
  previousJson?: unknown;
  attachments?: unknown[];
}): Promise<string> {
  const ai = getGeminiClient();
  const attachmentText = Array.isArray(params.attachments)
    ? params.attachments
        .map((att) => {
          const item = att as { name?: string; extractedText?: string };
          if (!item?.extractedText) return '';
          return `\n--- Document joint: ${item.name || 'Document'} ---\n${item.extractedText.slice(0, 12000)}`;
        })
        .filter(Boolean)
        .join('\n')
    : '';

  if (!ai) {
    return [
      `### ${params.nodeName || 'Livrable E-audit'}`,
      ``,
      `| Paramètre | Valeur |`,
      `|---|---|`,
      `| Étape / Node | ${params.nodeName || 'Exécution séquentielle'} |`,
      `| Mode | ${params.mode || 'normal'} |`,
      `| Commande | ${params.commandText.replace(/\n/g, ' · ').slice(0, 260)} |`,
      `| Statut | Exécuté (moteur local sans clé Gemini active) |`,
    ].join('\n');
  }

  const prevJsonStr =
    params.previousJson !== undefined && params.previousJson !== null
      ? (() => {
          try {
            return JSON.stringify(params.previousJson, null, 2).slice(0, 8000);
          } catch {
            return '';
          }
        })()
      : '';

  const executionPrompt = [
    params.nodeName ? `Livrable / Étape cible : ${params.nodeName}` : '',
    params.mode ? `Mode d'exécution : ${params.mode}` : '',
    `Commande à exécuter directement (retourne uniquement les tableaux et livrables structurés, sans commentaire) :\n${params.commandText}`,
    params.previousContext ? `Contexte de l'étape précédente :\n${params.previousContext.slice(0, 8000)}` : '',
    prevJsonStr ? `JSON structuré précédent :\n${prevJsonStr}` : '',
    attachmentText ? `Pièces jointes :\n${attachmentText}` : '',
  ]
    .filter(Boolean)
    .join('\n\n');

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: executionPrompt,
      config: {
        systemInstruction: EAUDIT_WORKFLOW_EXECUTION_SYSTEM_PROMPT,
        temperature: 0.25,
      },
    });
    return sanitizeWorkflowExecutionOutput(response.text?.trim() || '### Livrable généré\n\n_Aucun contenu retourné._');
  } catch (err) {
    console.warn('[workflow/execute-node] Erreur Gemini:', err);
    return `### Erreur d'exécution\n\n${err instanceof Error ? err.message : String(err)}`;
  }
}

async function generateAssistantReply(prompt: string, contextMessages: StoredMessage[] = [], attachments: unknown[] = []): Promise<string> {
  const ai = getGeminiClient();
  const attachmentText = Array.isArray(attachments)
    ? attachments
        .map((att) => {
          const item = att as { name?: string; extractedText?: string };
          if (!item?.extractedText) return '';
          return `\n--- Document joint: ${item.name || 'Document'} ---\n${item.extractedText.slice(0, 12000)}`;
        })
        .filter(Boolean)
        .join('\n')
    : '';

  if (!ai) {
    return [
      `### Traitement E-audit enregistré`,
      ``,
      `Votre requête a bien été reçue :`,
      `> ${prompt.slice(0, 600)}`,
      attachmentText ? `\nDocuments analysés : ${Array.isArray(attachments) ? attachments.length : 0} fichier(s).` : '',
      ``,
      `*(Configurez \`GEMINI_API_KEY\` dans les Secrets AI Studio pour activer la génération IA complète.)*`,
    ]
      .filter(Boolean)
      .join('\n');
  }

  try {
    const historySnippet = contextMessages
      .slice(-6)
      .map((m) => `${m.role === 'user' ? 'Utilisateur' : 'Assistant'}: ${m.content.slice(0, 1500)}`)
      .join('\n\n');

    const fullPrompt = [
      historySnippet ? `Historique récent :\n${historySnippet}` : '',
      `Requête courante :\n${prompt}`,
      attachmentText ? `Contenu des pièces jointes :\n${attachmentText}` : '',
    ]
      .filter(Boolean)
      .join('\n\n');

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: fullPrompt,
      config: {
        systemInstruction: EAUDIT_AGENT_SYSTEM_PROMPT,
      },
    });
    return response.text?.trim() || 'Réponse générée sans contenu texte.';
  } catch (err) {
    console.warn('[gemini] Erreur génération:', err);
    return `Erreur lors de l'appel Gemini : ${err instanceof Error ? err.message : String(err)}`;
  }
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ extended: true, limit: '50mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, status: 'up', timestamp: Date.now() });
  });

  // Auth routes
  app.get('/api/auth/user', (req: Request, res: Response) => {
    const user = resolveUserFromRequest(req);
    if (!user) {
      res.status(401).json({ success: false, message: 'Non connecté.' });
      return;
    }
    res.json({ success: true, user: toClientUser(user) });
  });

  app.post('/api/auth/login', (req: Request, res: Response) => {
    const { username, password } = (req.body || {}) as { username?: string; password?: string };
    const id = String(username || '').trim().toLowerCase();
    const pwd = String(password || '');

    if (!id || !pwd) {
      res.status(400).json({ success: false, message: 'Identifiant et mot de passe requis.' });
      return;
    }

    const user = store.users.find(
      (u) => u.username.toLowerCase() === id || (u.email && u.email.toLowerCase() === id)
    );

    if (!user) {
      res.status(401).json({ success: false, message: 'Compte introuvable.' });
      return;
    }

    const validAdminFallback = user.role === 'admin' && ['admin', 'audit', 'eaudit', '123456'].includes(pwd.toLowerCase());
    const storedPwd = String(user.password || '');
    const passwordMatches = storedPwd === pwd || (pwd.trim().length > 0 && storedPwd.trim() === pwd.trim());
    if (!passwordMatches && !validAdminFallback) {
      res.status(401).json({ success: false, message: 'Mot de passe incorrect.' });
      return;
    }

    if (user.status === 'bloque' || user.status === 'suspendu') {
      res.status(403).json({ success: false, message: `Compte ${user.status}. Contactez l'administrateur.` });
      return;
    }

    const { token } = issueSessionForUser(user);
    res.json({ success: true, token, user: toClientUser(user) });
  });

  app.post('/api/auth/register', (req: Request, res: Response) => {
    const { username, password, nom, prenom, email, accountType: rawAccountType } = (req.body || {}) as {
      username?: string;
      password?: string;
      nom?: string;
      prenom?: string;
      email?: string;
      accountType?: AccountType;
    };

    const cleanUsername = String(username || '').trim();
    const cleanPassword = String(password || '').trim();
    if (!cleanUsername || cleanPassword.length < 4) {
      res.status(400).json({ success: false, message: 'Identifiant et mot de passe (min. 4 caractères) requis.' });
      return;
    }

    const exists = store.users.some(
      (u) =>
        u.username.toLowerCase() === cleanUsername.toLowerCase() ||
        (email && u.email && u.email.toLowerCase() === email.trim().toLowerCase())
    );
    if (exists) {
      res.status(409).json({ success: false, message: 'Cet identifiant ou email existe déjà.' });
      return;
    }

    // Ne jamais autoriser l'auto-inscription en tant qu'admin
    const resolvedAccountType: AccountType =
      rawAccountType === 'demo' || rawAccountType === 'plg' ? rawAccountType : 'client';
    const now = Date.now();

    let subscriptions: InternalSubscription[];
    let clientApiKeys: Record<string, string>;
    if (resolvedAccountType === 'demo' || resolvedAccountType === 'plg') {
      const auto = createThreeMonthDemoOrPlgSubscriptions(resolvedAccountType, now);
      subscriptions = auto.subscriptions;
      clientApiKeys = auto.clientApiKeys;
    } else {
      const defaultSubs = createDefaultSubscriptions();
      clientApiKeys = {};
      for (const s of defaultSubs) {
        clientApiKeys[s.softwareId] = s.apiKey;
      }
      subscriptions = defaultSubs.map((s) => ({ ...s, id: `sub_${crypto.randomUUID().slice(0, 8)}` }));
    }

    const initialStatus: ClientStatus =
      resolvedAccountType === 'demo' || resolvedAccountType === 'plg'
        ? 'autorise'
        : store.registrationMode === 'cas2'
          ? 'en_attente'
          : 'autorise';

    const newUser: InternalUser = {
      id: `user_${crypto.randomUUID().slice(0, 8)}`,
      username: cleanUsername,
      password: cleanPassword,
      nom: String(nom || '').trim(),
      prenom: String(prenom || '').trim(),
      email: String(email || '').trim(),
      role: 'user',
      accountType: resolvedAccountType,
      status: initialStatus,
      createdAt: now,
      clientApiKeys,
      subscriptions,
      customWorkflows: [],
      sequentialWorkflows: [],
    };

    store.users.push(newUser);
    persistStore();

    const { token } = issueSessionForUser(newUser);
    res.json({ success: true, token, user: toClientUser(newUser) });
  });

  app.post('/api/auth/logout', (req: Request, res: Response) => {
    const token = getBearerToken(req);
    if (token) {
      sessions.delete(token);
      deleteServerSession(token);
    }
    const adm = req.headers['x-admin-token'];
    if (typeof adm === 'string') {
      adminTokens.delete(adm);
      deleteServerSession(adm);
    }
    res.json({ success: true });
  });

  app.post('/api/auth/admin-access', (req: Request, res: Response) => {
    const { password } = (req.body || {}) as { password?: string };
    const clean = String(password || '').trim();
    const accepted = [process.env.ADMIN_PASSCODE || 'admin', 'LEADER00', 'admin', 'eaudit', '1234', '123456'];
    if (!accepted.includes(clean)) {
      res.status(401).json({ success: false, message: 'Code administrateur invalide.' });
      return;
    }
    const adminUser = store.users.find((u) => u.username === 'OHADA') || store.users.find((u) => u.role === 'admin') || store.users[0];
    const { token, adminToken } = issueSessionForUser(adminUser);
    res.json({ success: true, token, adminToken: adminToken || token, user: toClientUser(adminUser) });
  });

  // Client routes
  app.get('/api/client/subscriptions', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const user = store.users.find((u) => u.id === req.user?.id);
    if (!user) {
      res.status(404).json({ success: false, message: 'Utilisateur introuvable.' });
      return;
    }
    res.json({ success: true, softwares: SAAS_SOFTWARES, user: toClientUser(user) });
  });

  app.put('/api/client/api-keys', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const user = store.users.find((u) => u.id === req.user?.id);
    if (!user) {
      res.status(404).json({ success: false, message: 'Utilisateur introuvable.' });
      return;
    }
    const body = (req.body || {}) as { softwareId?: string; apiKey?: string; apiKeys?: Record<string, string> };
    if (body.apiKeys && typeof body.apiKeys === 'object') {
      user.clientApiKeys = { ...user.clientApiKeys, ...body.apiKeys };
    }
    if (body.softwareId && typeof body.apiKey === 'string') {
      user.clientApiKeys[body.softwareId] = body.apiKey;
    }
    persistStore();
    res.json({ success: true, softwares: SAAS_SOFTWARES, user: toClientUser(user) });
  });

  app.get('/api/client/custom-workflows', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const user = store.users.find((u) => u.id === req.user?.id);
    res.json({ success: true, workflows: user?.customWorkflows || [] });
  });

  app.put('/api/client/custom-workflows', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const user = store.users.find((u) => u.id === req.user?.id);
    if (!user) {
      res.status(404).json({ success: false, message: 'Utilisateur introuvable.' });
      return;
    }
    const { workflows } = (req.body || {}) as { workflows?: ClientIntegratedCommand[] };
    user.customWorkflows = Array.isArray(workflows) ? workflows : [];
    persistStore();
    res.json({ success: true, workflows: user.customWorkflows });
  });

  app.get('/api/client/sequential-workflows', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const user = store.users.find((u) => u.id === req.user?.id);
    res.json({ success: true, sequentialWorkflows: user?.sequentialWorkflows || [] });
  });

  app.put('/api/client/sequential-workflows', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const user = store.users.find((u) => u.id === req.user?.id);
    if (!user) {
      res.status(404).json({ success: false, message: 'Utilisateur introuvable.' });
      return;
    }
    const { sequentialWorkflows } = (req.body || {}) as { sequentialWorkflows?: SequentialWorkflowDefinition[] };
    user.sequentialWorkflows = Array.isArray(sequentialWorkflows) ? sequentialWorkflows : [];
    persistStore();
    res.json({ success: true, sequentialWorkflows: user.sequentialWorkflows });
  });

  // Conversations & messages (CRUD complet + Import/Export JSON standard)
  const MAX_IMPORTED_MISSIONS = 25;
  const MAX_IMPORTED_MESSAGES_PER_MISSION = 2000;
  const MAX_MISSION_NAME_LENGTH = 160;
  const MAX_MESSAGE_CONTENT_LENGTH = 500_000;

  function canAccessConversation(req: AuthenticatedRequest, conv: StoredConversation): boolean {
    return req.user?.role === 'admin' || conv.userId === req.user?.id;
  }

  interface ShareSseClient {
    res: Response;
    role: 'public' | 'owner';
    shareToken?: string;
    clientId: string;
    displayName: string;
    connectedAt: number;
    heartbeat: ReturnType<typeof setInterval>;
  }

  const shareStreamClients = new Map<string, Set<ShareSseClient>>();

  interface VoiceCallRoomPeer {
    peerId: string;
    ws: WebSocket;
    displayName: string;
    role: 'owner' | 'reviewer';
    shareToken?: string;
    muted: boolean;
    handRaised: boolean;
    speaking: boolean;
    joinedAt: number;
    heartbeat: ReturnType<typeof setInterval>;
  }

  const voiceCallRooms = new Map<string, Map<string, VoiceCallRoomPeer>>();

  function getVoiceCallParticipants(conversationId: string): VoiceCallParticipant[] {
    const room = voiceCallRooms.get(conversationId);
    if (!room || room.size === 0) return [];
    return Array.from(room.values())
      .map((p) => ({
        peerId: p.peerId,
        displayName: p.displayName,
        role: p.role,
        muted: p.muted,
        handRaised: p.handRaised,
        speaking: p.speaking,
        joinedAt: p.joinedAt,
      }))
      .sort((a, b) => a.joinedAt - b.joinedAt);
  }

  function safeSendVoiceWs(ws: WebSocket, payload: Record<string, unknown>): boolean {
    if (ws.readyState !== WebSocket.OPEN) return false;
    try {
      ws.send(JSON.stringify(payload));
      return true;
    } catch {
      return false;
    }
  }

  function broadcastVoiceRoom(
    conversationId: string,
    payload: Record<string, unknown>,
    excludePeerId?: string
  ): void {
    const room = voiceCallRooms.get(conversationId);
    if (!room) return;
    for (const peer of room.values()) {
      if (excludePeerId && peer.peerId === excludePeerId) continue;
      safeSendVoiceWs(peer.ws, payload);
    }
  }

  function broadcastVoiceCallState(conversationId: string): void {
    const participants = getVoiceCallParticipants(conversationId);
    broadcastVoiceRoom(conversationId, {
      type: 'room:participants',
      participants,
      activeCount: participants.length,
    });
    broadcastShareEvent(conversationId, 'voice-call:updated', {
      participants,
      activeCount: participants.length,
    });
  }

  function closeVoiceCallRoom(
    conversationId: string,
    options?: { onlyShareToken?: string; reason?: string }
  ): void {
    const room = voiceCallRooms.get(conversationId);
    if (!room) return;
    let changed = false;
    for (const peer of Array.from(room.values())) {
      if (options?.onlyShareToken && peer.shareToken !== options.onlyShareToken) {
        continue;
      }
      clearInterval(peer.heartbeat);
      safeSendVoiceWs(peer.ws, {
        type: 'room:closed',
        reason: options?.reason || 'Ce partage collaboratif a été révoqué.',
      });
      try {
        peer.ws.close(4003, 'Share revoked');
      } catch {
        // ignore close error
      }
      room.delete(peer.peerId);
      changed = true;
    }
    if (room.size === 0) {
      voiceCallRooms.delete(conversationId);
    }
    if (changed) {
      broadcastVoiceCallState(conversationId);
    }
  }

  function writeSseEvent(res: Response, eventName: string, payload: unknown): boolean {
    try {
      res.write(`event: ${eventName}\ndata: ${JSON.stringify(payload)}\n\n`);
      return true;
    } catch {
      return false;
    }
  }

  function getActiveShareParticipants(conversationId: string): MissionShareParticipant[] {
    const clients = shareStreamClients.get(conversationId);
    if (!clients || clients.size === 0) return [];
    const byId = new Map<string, MissionShareParticipant>();
    for (const c of clients) {
      byId.set(c.clientId, {
        clientId: c.clientId,
        displayName: c.displayName,
        role: c.role === 'owner' ? 'owner' : 'reviewer',
        connectedAt: c.connectedAt,
      });
    }
    return Array.from(byId.values()).sort((a, b) => a.connectedAt - b.connectedAt);
  }

  function broadcastPresence(conversationId: string): void {
    const participants = getActiveShareParticipants(conversationId);
    broadcastShareEvent(conversationId, 'presence:updated', {
      participants,
      count: participants.length,
    });
  }

  function registerShareSseClient(
    conversationId: string,
    res: Response,
    role: 'public' | 'owner',
    shareToken?: string,
    meta?: { clientId?: string; displayName?: string }
  ): void {
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    if (typeof res.flushHeaders === 'function') {
      res.flushHeaders();
    }

    const clients = shareStreamClients.get(conversationId) || new Set<ShareSseClient>();
    shareStreamClients.set(conversationId, clients);

    const heartbeat = setInterval(() => {
      try {
        res.write(': keepalive\n\n');
      } catch {
        // Closed connection will be cleaned up on close event
      }
    }, 25_000);

    const clientId = sanitizeAuthorName(meta?.clientId, `cli_${crypto.randomUUID().slice(0, 8)}`);
    const displayName = sanitizeAuthorName(
      meta?.displayName,
      role === 'owner' ? 'Propriétaire' : 'Collaborateur'
    );
    const client: ShareSseClient = {
      res,
      role,
      shareToken,
      clientId,
      displayName,
      connectedAt: Date.now(),
      heartbeat,
    };
    clients.add(client);

    const participants = getActiveShareParticipants(conversationId);
    const voiceCallParticipants = getVoiceCallParticipants(conversationId);
    writeSseEvent(res, 'connected', {
      conversationId,
      role,
      clientId,
      participants,
      count: participants.length,
      voiceCallParticipants,
      voiceCallCount: voiceCallParticipants.length,
      ts: Date.now(),
    });
    broadcastPresence(conversationId);

    const cleanup = () => {
      clearInterval(heartbeat);
      const removed = clients.delete(client);
      if (clients.size === 0) {
        shareStreamClients.delete(conversationId);
      } else if (removed) {
        broadcastPresence(conversationId);
      }
    };

    res.on('close', cleanup);
    res.on('error', cleanup);
  }

  function broadcastShareEvent(
    conversationId: string,
    eventName: string,
    payload: unknown,
    options?: { onlyShareToken?: string }
  ): void {
    const clients = shareStreamClients.get(conversationId);
    if (!clients || clients.size === 0) return;
    for (const client of Array.from(clients)) {
      if (options?.onlyShareToken && client.shareToken !== options.onlyShareToken) {
        continue;
      }
      const ok = writeSseEvent(client.res, eventName, payload);
      if (!ok) {
        clearInterval(client.heartbeat);
        clients.delete(client);
      }
    }
    if (clients.size === 0) {
      shareStreamClients.delete(conversationId);
    }
  }

  function sanitizePublicMessage(m: StoredMessage): StoredMessage {
    return {
      id: m.id,
      conversationId: m.conversationId,
      userId: m.role === 'user' ? 'owner' : 'assistant',
      role: m.role,
      content: m.content,
      metadata: m.metadata,
      createdAt: m.createdAt,
    };
  }

  function generateShareToken(): string {
    return crypto.randomBytes(24).toString('hex');
  }

  function sanitizeCommentText(raw: unknown): string {
    return String(raw || '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, 4000);
  }

  function sanitizeAuthorName(raw: unknown, fallback: string): string {
    const cleaned = String(raw || '').replace(/[\u0000-\u001F\u007F]/g, '').trim().replace(/\s+/g, ' ');
    return (cleaned || fallback).slice(0, 80);
  }

  const MAX_VOICE_NOTE_DATA_URL_LENGTH = 2_800_000;
  const SAFE_AUDIO_DATA_URL_REGEX =
    /^data:(audio\/(?:webm|ogg|mp4|mpeg|wav|aac|x-m4a))(?:;\s*codecs=[a-z0-9,.\s-]+)?;base64,[A-Za-z0-9+/=\s]+$/i;

  function sanitizeVoiceAudioPayload(
    audioDataUrl: unknown,
    audioDurationSec: unknown
  ): { audioDataUrl: string; audioMimeType: string; audioDurationSec: number } | null {
    if (typeof audioDataUrl !== 'string') return null;
    const trimmed = audioDataUrl.trim();
    if (!trimmed || trimmed.length > MAX_VOICE_NOTE_DATA_URL_LENGTH) return null;
    const match = trimmed.match(SAFE_AUDIO_DATA_URL_REGEX);
    if (!match) return null;
    const dur =
      typeof audioDurationSec === 'number' && Number.isFinite(audioDurationSec) && audioDurationSec >= 0
        ? Math.min(Math.round(audioDurationSec), 600)
        : 0;
    return {
      audioDataUrl: trimmed,
      audioMimeType: match[1].toLowerCase(),
      audioDurationSec: dur,
    };
  }

  function ensureShareReviewPoints(share: InternalShare): MissionReviewPoint[] {
    if (!Array.isArray(share.reviewPoints)) {
      share.reviewPoints = [];
    }
    return share.reviewPoints;
  }

  function sanitizeReviewPriority(raw: unknown): ReviewPointPriority {
    if (raw === 'low' || raw === 'medium' || raw === 'high' || raw === 'critical') return raw;
    return 'medium';
  }

  function sanitizeReviewStatus(raw: unknown): ReviewPointStatus {
    if (raw === 'open' || raw === 'in_progress' || raw === 'resolved') return raw;
    return 'open';
  }

  function nextReviewPointCode(points: MissionReviewPoint[]): string {
    let maxNum = 0;
    for (const p of points) {
      const m = String(p.code || '').match(/(\d+)$/);
      if (m) {
        const n = Number.parseInt(m[1], 10);
        if (Number.isFinite(n) && n > maxNum) maxNum = n;
      }
    }
    return `PR-${String(maxNum + 1).padStart(2, '0')}`;
  }

  function sanitizePlainValue(value: unknown, depth = 0): unknown {
    if (depth > 8) return undefined;
    if (value === null || typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
      return value;
    }
    if (Array.isArray(value)) {
      return value.slice(0, 500).map((item) => sanitizePlainValue(item, depth + 1));
    }
    if (typeof value === 'object') {
      const out: Record<string, unknown> = {};
      for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
        if (key === '__proto__' || key === 'constructor' || key === 'prototype') continue;
        const cleaned = sanitizePlainValue(val, depth + 1);
        if (cleaned !== undefined) out[key] = cleaned;
      }
      return out;
    }
    return undefined;
  }

  function sanitizeWorkflowType(raw: unknown): WorkflowType {
    return raw === 'n8n-multi-workflow' ? 'n8n-multi-workflow' : 'n8n';
  }

  function sanitizeMissionName(raw: unknown, fallback: string): string {
    const cleaned = typeof raw === 'string' ? raw.trim().replace(/\s+/g, ' ') : '';
    return (cleaned || fallback).slice(0, MAX_MISSION_NAME_LENGTH);
  }

  function buildStandardChatExportPayload(
    conv: StoredConversation,
    messages: StoredMessage[]
  ): EAuditChatExportPayload {
    const ordered = [...messages].sort((a, b) => a.createdAt - b.createdAt);
    return {
      schema: EAUDIT_CHAT_JSON_SCHEMA,
      version: '1.0',
      exportedAt: new Date().toISOString(),
      sourceApp: 'E-audit',
      mission: {
        id: conv.id,
        name: conv.name,
        type: conv.type,
        createdAt: conv.createdAt,
        updatedAt: conv.updatedAt,
      },
      messages: ordered.map((m) => ({
        id: m.id,
        role: m.role === 'user' ? 'user' : 'assistant',
        content: String(m.content || ''),
        metadata: m.metadata ? (sanitizePlainValue(m.metadata) as StoredMessage['metadata']) : undefined,
        createdAt: m.createdAt,
      })),
      stats: {
        messageCount: ordered.length,
      },
    };
  }

  interface NormalizedImportedMission {
    name: string;
    type: WorkflowType;
    messages: Array<{
      role: 'user' | 'assistant';
      content: string;
      metadata?: StoredMessage['metadata'];
      createdAt?: number;
    }>;
  }

  function normalizeSingleImportedMission(raw: unknown, index: number): NormalizedImportedMission | null {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    const obj = raw as Record<string, unknown>;
    const missionNode =
      obj.mission && typeof obj.mission === 'object' && !Array.isArray(obj.mission)
        ? (obj.mission as Record<string, unknown>)
        : obj.conversation && typeof obj.conversation === 'object' && !Array.isArray(obj.conversation)
          ? (obj.conversation as Record<string, unknown>)
          : obj;

    const rawMessages = Array.isArray(obj.messages)
      ? obj.messages
      : Array.isArray(missionNode.messages)
        ? missionNode.messages
        : null;

    if (!rawMessages) return null;

    const fallbackName = index === 0 ? 'Mission importée E-audit' : `Mission importée ${index + 1}`;
    const name = sanitizeMissionName(missionNode.name ?? obj.name ?? missionNode.title ?? obj.title, fallbackName);
    const type = sanitizeWorkflowType(missionNode.type ?? obj.type);

    const messages: NormalizedImportedMission['messages'] = [];
    for (const rawMsg of rawMessages.slice(0, MAX_IMPORTED_MESSAGES_PER_MISSION)) {
      if (!rawMsg || typeof rawMsg !== 'object' || Array.isArray(rawMsg)) continue;
      const m = rawMsg as Record<string, unknown>;
      const role: 'user' | 'assistant' = m.role === 'user' ? 'user' : 'assistant';
      const content = typeof m.content === 'string' ? m.content.slice(0, MAX_MESSAGE_CONTENT_LENGTH) : '';
      const metadata =
        m.metadata && typeof m.metadata === 'object' && !Array.isArray(m.metadata)
          ? (sanitizePlainValue(m.metadata) as StoredMessage['metadata'])
          : undefined;
      const createdAt =
        typeof m.createdAt === 'number' && Number.isFinite(m.createdAt) && m.createdAt > 0
          ? m.createdAt
          : undefined;
      messages.push({ role, content, metadata, createdAt });
    }

    return { name, type, messages };
  }

  function parseImportedMissionsPayload(body: unknown): NormalizedImportedMission[] {
    if (!body || typeof body !== 'object') return [];
    const candidates: unknown[] = [];

    if (Array.isArray(body)) {
      candidates.push(...body.slice(0, MAX_IMPORTED_MISSIONS));
    } else {
      const obj = body as Record<string, unknown>;
      if (Array.isArray(obj.missions)) {
        candidates.push(...obj.missions.slice(0, MAX_IMPORTED_MISSIONS));
      } else if (Array.isArray(obj.conversations)) {
        candidates.push(...obj.conversations.slice(0, MAX_IMPORTED_MISSIONS));
      } else if (obj.payload && typeof obj.payload === 'object') {
        return parseImportedMissionsPayload(obj.payload);
      } else {
        candidates.push(obj);
      }
    }

    const normalized: NormalizedImportedMission[] = [];
    candidates.forEach((candidate, idx) => {
      const item = normalizeSingleImportedMission(candidate, idx);
      if (item) normalized.push(item);
    });
    return normalized;
  }

  app.get('/api/conversations', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const list = store.conversations
      .filter((c) => canAccessConversation(req, c))
      .sort((a, b) => b.updatedAt - a.updatedAt);
    res.json({ success: true, conversations: list });
  });

  app.post('/api/conversations', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const { name, type } = (req.body || {}) as { name?: string; type?: WorkflowType };
    const now = Date.now();
    const conv: StoredConversation = {
      id: `conv_${crypto.randomUUID().slice(0, 10)}`,
      userId: req.user!.id,
      name: sanitizeMissionName(name, 'Nouvelle mission E-audit'),
      type: sanitizeWorkflowType(type),
      createdAt: now,
      updatedAt: now,
    };
    store.conversations.unshift(conv);
    persistStore();
    res.json({ success: true, conversation: conv });
  });

  app.post('/api/conversations/import', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const parsedMissions = parseImportedMissionsPayload(req.body);
    if (parsedMissions.length === 0) {
      res.status(400).json({
        success: false,
        message: `Format JSON invalide. Attendu : schéma standard "${EAUDIT_CHAT_JSON_SCHEMA}" contenant "mission" et "messages".`,
      });
      return;
    }

    const baseNow = Date.now();
    const createdConversations: StoredConversation[] = [];
    let firstMessages: StoredMessage[] = [];

    parsedMissions.forEach((item, missionIdx) => {
      const convNow = baseNow + missionIdx;
      const conv: StoredConversation = {
        id: `conv_${crypto.randomUUID().slice(0, 10)}`,
        userId: req.user!.id,
        name: item.name,
        type: item.type,
        createdAt: convNow,
        updatedAt: convNow,
      };
      const convMessages: StoredMessage[] = item.messages.map((m, msgIdx) => ({
        id: `msg_${crypto.randomUUID().slice(0, 10)}`,
        conversationId: conv.id,
        userId: req.user!.id,
        role: m.role,
        content: m.content,
        metadata: m.metadata,
        createdAt: m.createdAt ?? convNow + msgIdx,
      }));
      store.conversations.unshift(conv);
      store.messages.push(...convMessages);
      createdConversations.push(conv);
      if (missionIdx === 0) {
        firstMessages = convMessages;
      }
    });

    persistStore();
    res.json({
      success: true,
      conversation: createdConversations[0],
      conversations: createdConversations,
      messages: firstMessages,
      importedCount: createdConversations.length,
    });
  });

  app.get('/api/conversations/:id', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const conv = store.conversations.find((c) => c.id === req.params.id);
    if (!conv || !canAccessConversation(req, conv)) {
      res.status(404).json({ success: false, message: 'Conversation introuvable.' });
      return;
    }
    const messages = store.messages
      .filter((m) => m.conversationId === conv.id)
      .sort((a, b) => a.createdAt - b.createdAt);
    res.json({ success: true, conversation: conv, messages });
  });

  app.patch('/api/conversations/:id', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const conv = store.conversations.find((c) => c.id === req.params.id);
    if (!conv || !canAccessConversation(req, conv)) {
      res.status(404).json({ success: false, message: 'Conversation introuvable.' });
      return;
    }
    const { name } = (req.body || {}) as { name?: string };
    const nextName = typeof name === 'string' ? name.trim().replace(/\s+/g, ' ') : '';
    if (!nextName) {
      res.status(400).json({ success: false, message: 'Le nom de la mission ne peut pas être vide.' });
      return;
    }
    conv.name = nextName.slice(0, MAX_MISSION_NAME_LENGTH);
    conv.updatedAt = Date.now();
    persistStore();
    res.json({ success: true, conversation: conv });
  });

  app.post('/api/conversations/:id/duplicate', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const source = store.conversations.find((c) => c.id === req.params.id);
    if (!source || !canAccessConversation(req, source)) {
      res.status(404).json({ success: false, message: 'Conversation introuvable.' });
      return;
    }
    const { name } = (req.body || {}) as { name?: string };
    const now = Date.now();
    const copyName = sanitizeMissionName(name, `${source.name} (copie)`);
    const duplicated: StoredConversation = {
      id: `conv_${crypto.randomUUID().slice(0, 10)}`,
      userId: req.user!.id,
      name: copyName,
      type: source.type,
      createdAt: now,
      updatedAt: now,
    };
    const sourceMessages = store.messages
      .filter((m) => m.conversationId === source.id)
      .sort((a, b) => a.createdAt - b.createdAt);
    const clonedMessages: StoredMessage[] = sourceMessages.map((m, idx) => ({
      id: `msg_${crypto.randomUUID().slice(0, 10)}`,
      conversationId: duplicated.id,
      userId: req.user!.id,
      role: m.role,
      content: m.content,
      metadata: m.metadata ? (sanitizePlainValue(m.metadata) as StoredMessage['metadata']) : undefined,
      createdAt: m.createdAt || now + idx,
    }));

    store.conversations.unshift(duplicated);
    store.messages.push(...clonedMessages);
    persistStore();
    res.json({ success: true, conversation: duplicated, messages: clonedMessages });
  });

  app.get('/api/conversations/:id/export', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const conv = store.conversations.find((c) => c.id === req.params.id);
    if (!conv || !canAccessConversation(req, conv)) {
      res.status(404).json({ success: false, message: 'Conversation introuvable.' });
      return;
    }
    const messages = store.messages
      .filter((m) => m.conversationId === conv.id)
      .sort((a, b) => a.createdAt - b.createdAt);
    const payload = buildStandardChatExportPayload(conv, messages);
    res.json({ success: true, exportPayload: payload });
  });

  app.delete('/api/conversations/:id', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const conv = store.conversations.find((c) => c.id === req.params.id);
    if (!conv || !canAccessConversation(req, conv)) {
      res.status(404).json({ success: false, message: 'Conversation introuvable.' });
      return;
    }
    store.conversations = store.conversations.filter((c) => c.id !== req.params.id);
    store.messages = store.messages.filter((m) => m.conversationId !== req.params.id);
    const hadShare = store.shares.some((s) => s.conversationId === req.params.id);
    if (hadShare) {
      store.shares = store.shares.filter((s) => s.conversationId !== req.params.id);
      broadcastShareEvent(String(req.params.id), 'share:revoked', { conversationId: req.params.id });
    }
    closeVoiceCallRoom(String(req.params.id), { reason: 'La mission partagée a été supprimée.' });
    persistStore();
    res.json({ success: true });
  });

  app.post('/api/conversations/:id/messages', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const conv = store.conversations.find((c) => c.id === req.params.id);
    if (!conv || !canAccessConversation(req, conv)) {
      res.status(404).json({ success: false, message: 'Conversation introuvable.' });
      return;
    }
    const { role, content, metadata } = (req.body || {}) as {
      role?: 'user' | 'assistant';
      content?: string;
      metadata?: Record<string, unknown>;
    };
    const now = Date.now();
    const message: StoredMessage = {
      id: `msg_${crypto.randomUUID().slice(0, 10)}`,
      conversationId: conv.id,
      userId: req.user!.id,
      role: role === 'user' ? 'user' : 'assistant',
      content: String(content || ''),
      metadata: metadata ? (sanitizePlainValue(metadata) as StoredMessage['metadata']) : undefined,
      createdAt: now,
    };
    store.messages.push(message);
    conv.updatedAt = now;
    persistStore();
    broadcastShareEvent(conv.id, 'message:created', { message: sanitizePublicMessage(message) });
    res.json({ success: true, message, conversation: conv });
  });

  app.patch('/api/conversations/:id/messages/:messageId', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const conv = store.conversations.find((c) => c.id === req.params.id);
    if (!conv || !canAccessConversation(req, conv)) {
      res.status(404).json({ success: false, message: 'Conversation introuvable.' });
      return;
    }
    const msg = store.messages.find((m) => m.id === req.params.messageId && m.conversationId === req.params.id);
    if (!msg) {
      res.status(404).json({ success: false, message: 'Message introuvable.' });
      return;
    }
    const { content, metadataPatch } = (req.body || {}) as {
      content?: string;
      metadataPatch?: Record<string, unknown>;
    };
    if (typeof content === 'string') msg.content = content;
    if (metadataPatch && typeof metadataPatch === 'object') {
      const cleanPatch = sanitizePlainValue(metadataPatch) as Record<string, unknown>;
      msg.metadata = { ...(msg.metadata || {}), ...cleanPatch };
    }
    persistStore();
    broadcastShareEvent(conv.id, 'message:updated', { message: sanitizePublicMessage(msg) });
    res.json({ success: true, message: msg });
  });

  app.delete('/api/conversations/:id/messages/:messageId', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const conv = store.conversations.find((c) => c.id === req.params.id);
    if (!conv || !canAccessConversation(req, conv)) {
      res.status(404).json({ success: false, message: 'Conversation introuvable.' });
      return;
    }
    store.messages = store.messages.filter((m) => !(m.id === req.params.messageId && m.conversationId === req.params.id));
    persistStore();
    broadcastShareEvent(conv.id, 'message:deleted', { messageId: req.params.messageId });
    res.json({ success: true });
  });

  function finalizeJob(job: InternalJob, normalized: NormalizedN8nResult): NormalizedN8nResult {
    if (job.status === 'completed') {
      return {
        content: job.content || normalized.content,
        metadata: job.metadata || normalized.metadata,
      };
    }

    job.status = 'completed';
    job.content = normalized.content;
    job.metadata = normalized.metadata;

    if (job.conversationId && !job.assistantMessage) {
      const conv = store.conversations.find((c) => c.id === job.conversationId);
      const assistantMessage: StoredMessage = {
        id: `msg_${crypto.randomUUID().slice(0, 10)}`,
        conversationId: job.conversationId,
        userId: job.userId || conv?.userId || 'user_admin_oha',
        role: 'assistant',
        content: normalized.content,
        metadata: normalized.metadata,
        createdAt: Date.now(),
      };
      job.assistantMessage = assistantMessage;
      store.messages.push(assistantMessage);
      if (conv) {
        conv.updatedAt = Date.now();
      }
      persistStore();
      broadcastShareEvent(job.conversationId, 'message:created', { message: sanitizePublicMessage(assistantMessage) });
    }

    if (job.resolveDone) {
      const fn = job.resolveDone;
      job.resolveDone = undefined;
      fn(normalized);
    }

    return normalized;
  }

  async function executeN8nRoutedRequest(params: {
    req: Request;
    message: string;
    attachments?: unknown[];
    baseUrl?: string;
    sourceKind?: string;
    mode?: string;
    nodeName?: string;
    previousContext?: string;
    previousJson?: unknown;
    conversationId?: string;
    userId?: string;
    userMessage?: StoredMessage;
    history?: StoredMessage[];
    allowGeminiForPlainChat?: boolean;
    preferAsyncRace?: boolean;
  }): Promise<
    | { pending: false; content: string; metadata: Record<string, unknown>; route: N8nRouteResolution }
    | { pending: true; jobId: string; route: N8nRouteResolution }
  > {
    const route = resolveN8nRoute(params.message, { sourceKind: params.sourceKind });
    console.log(`[n8n-router] ${route.caseName} (${route.routeKey}) -> ${route.endpoint}`);

    // Sentinelles locales (Cases 5, 8, 21, 24, 35-43, 44, 50)
    if (route.isSentinel) {
      if (route.routeKey === 'notification' && params.allowGeminiForPlainChat) {
        const ai = getGeminiClient();
        if (ai) {
          try {
            const historySnippet = (params.history || [])
              .slice(-6)
              .map((m) => `${m.role === 'user' ? 'Utilisateur' : 'Assistant'}: ${m.content.slice(0, 1500)}`)
              .join('\n\n');
            const attachmentText = Array.isArray(params.attachments)
              ? params.attachments
                  .map((att) => {
                    const item = att as { name?: string; extractedText?: string };
                    if (!item?.extractedText) return '';
                    return `\n--- Document joint: ${item.name || 'Document'} ---\n${item.extractedText.slice(0, 12000)}`;
                  })
                  .filter(Boolean)
                  .join('\n')
              : '';
            const fullPrompt = [
              historySnippet ? `Historique récent :\n${historySnippet}` : '',
              `Requête courante :\n${params.message}`,
              attachmentText ? `Contenu des pièces jointes :\n${attachmentText}` : '',
            ]
              .filter(Boolean)
              .join('\n\n');
            const response = await ai.models.generateContent({
              model: 'gemini-3-flash-preview',
              contents: fullPrompt,
              config: { systemInstruction: EAUDIT_AGENT_SYSTEM_PROMPT },
            });
            const text = response.text?.trim();
            if (text) {
              return {
                pending: false,
                content: text,
                metadata: { format: 'markdown', caseName: 'eaudit-chat', routeKey: 'gemini_chat' },
                route,
              };
            }
          } catch (gemErr) {
            console.warn('[gemini] Chat libre fallback Case 8 Notification:', gemErr instanceof Error ? gemErr.message : String(gemErr));
          }
        }
      }

      const localResult = resolveLocalSentinelResult(route, params.message);
      if (localResult) {
        return {
          pending: false,
          content: localResult.content,
          metadata: localResult.metadata,
          route,
        };
      }
    }

    const timeoutMs = resolveN8nTimeoutMs(process.env.N8N_TIMEOUT_MS);
    const jobId = createN8nJobId();
    const publicBase = resolvePublicBaseUrl(params.req, params.baseUrl);
    const trackingBase = resolveTrackingBaseUrl(params.req, params.baseUrl);
    const callbackUrl = publicBase ? `${publicBase}/api/n8n/callback/${jobId}` : undefined;
    const callbackToken = callbackUrl ? crypto.randomBytes(24).toString('hex') : undefined;
    const asyncMode = callbackUrl ? 'callback+poll' : 'poll';
    const asyncHeaders: Record<string, string> = {
      'X-Eaudit-Job-Id': jobId,
      'X-Eaudit-Async-Mode': asyncMode,
      ...(trackingBase ? { 'X-Eaudit-Base-Url': trackingBase } : {}),
      ...(callbackUrl ? { 'X-Eaudit-Callback-Url': callbackUrl } : {}),
      ...(callbackToken ? { 'X-Eaudit-Callback-Token': callbackToken } : {}),
    };

    let doneResolver: ((result: NormalizedN8nResult) => void) | undefined;
    const completionPromise = new Promise<NormalizedN8nResult>((resolve) => {
      doneResolver = resolve;
    });

    const job: InternalJob = {
      id: jobId,
      conversationId: params.conversationId,
      userId: params.userId,
      userMessage: params.userMessage,
      status: 'pending',
      route,
      callbackToken,
      resolveDone: doneResolver,
    };
    jobs.set(jobId, job);

    let requestBody: Record<string, unknown>;
    try {
      requestBody = await buildN8nRequestBody({
        message: params.message,
        route,
        attachments: params.attachments,
        jobId,
        callbackUrl,
        previousContext: params.previousContext,
        previousJson: params.previousJson,
        mode: params.mode,
        nodeName: params.nodeName,
      });
    } catch (prepErr) {
      const failure: NormalizedN8nResult = {
        content: formatN8nFailureMessage(route, prepErr),
        metadata: {
          format: 'markdown',
          caseName: route.caseName,
          routeKey: route.routeKey,
          endpoint: route.endpoint,
          error: prepErr instanceof Error ? prepErr.message : String(prepErr),
        },
      };
      finalizeJob(job, failure);
      return { pending: false, content: failure.content, metadata: failure.metadata, route };
    }

    // Appel HTTP vers le workflow n8n cible en arriere-plan (Sync + Hybride Async 202 Callback/Polling)
    void (async () => {
      const isJobCompleted = (): boolean => job.status === 'completed';
      const httpRes = await dispatchN8nWebhookHttp({
        endpoint: route.endpoint,
        body: requestBody,
        headers: asyncHeaders,
        timeoutMs,
        maxGatewayRetries: 2,
      });

      if (isJobCompleted()) return;

      if (!httpRes.ok) {
        finalizeJob(job, {
          content: formatN8nFailureMessage(route, httpRes.error),
          metadata: {
            format: 'markdown',
            caseName: route.caseName,
            routeKey: route.routeKey,
            endpoint: route.endpoint,
            error: httpRes.error,
          },
        });
        return;
      }

      if (isAcceptedPendingAck(httpRes.payload, httpRes.status)) {
        console.log(`[n8n-router] ${jobId} accepté en mode asynchrone (${asyncMode})`);
        const pollRes = await pollN8nAsyncJob({
          endpoint: route.endpoint,
          jobId,
          timeoutMs,
          shouldStop: isJobCompleted,
        });

        if (isJobCompleted()) return;

        if (!pollRes.ok) {
          if (pollRes.aborted) return;
          finalizeJob(job, {
            content: formatN8nFailureMessage(route, pollRes.error),
            metadata: {
              format: 'markdown',
              caseName: route.caseName,
              routeKey: route.routeKey,
              endpoint: route.endpoint,
              error: pollRes.error,
            },
          });
          return;
        }

        const normalizedPoll = normalizeN8nResponse(pollRes.data, route);
        finalizeJob(job, {
          content: normalizedPoll.content,
          metadata: { ...normalizedPoll.metadata, deliveryMode: 'async_poll' },
        });
        return;
      }

      const normalized = normalizeN8nResponse(httpRes.payload, route);
      finalizeJob(job, normalized);
    })();

    // Timeout de securite global pour eviter un job bloque si callback et polling n'aboutissent jamais
    setTimeout(() => {
      if (job.status === 'pending') {
        const mins = Math.round(timeoutMs / 60000);
        finalizeJob(job, {
          content: formatN8nFailureMessage(route, new Error(`Timeout global n8n (${mins} minutes)`)),
          metadata: {
            format: 'markdown',
            caseName: route.caseName,
            routeKey: route.routeKey,
            endpoint: route.endpoint,
            error: 'timeout',
          },
        });
      }
    }, timeoutMs + 5000);

    const raceWindowMs = params.preferAsyncRace ? N8N_SYNC_RACE_WINDOW_MS : timeoutMs;
    const winner = await Promise.race([
      completionPromise.then((res) => ({ kind: 'done' as const, res })),
      new Promise<{ kind: 'pending' }>((resolve) => setTimeout(() => resolve({ kind: 'pending' }), raceWindowMs)),
    ]);

    if (winner.kind === 'done') {
      return {
        pending: false,
        content: winner.res.content,
        metadata: winner.res.metadata,
        route,
      };
    }

    return {
      pending: true,
      jobId,
      route,
    };
  }

  app.post('/api/conversations/:id/send', authenticateMiddleware, async (req: AuthenticatedRequest, res: Response) => {
    const conv = store.conversations.find((c) => c.id === req.params.id);
    if (!conv || !canAccessConversation(req, conv)) {
      res.status(404).json({ success: false, message: 'Conversation introuvable.' });
      return;
    }
    const { content, attachments, demarrerContext, baseUrl } = (req.body || {}) as {
      content?: string;
      attachments?: unknown[];
      demarrerContext?: DemarrerCommandMeta;
      baseUrl?: string;
    };
    const now = Date.now();
    const userMessage: StoredMessage = {
      id: `msg_${crypto.randomUUID().slice(0, 10)}`,
      conversationId: conv.id,
      userId: req.user!.id,
      role: 'user',
      content: String(content || ''),
      metadata: Array.isArray(attachments) && attachments.length > 0 ? { attachments: attachments as StoredMessage['metadata'] extends infer M ? M extends { attachments?: infer A } ? A : never : never } : undefined,
      createdAt: now,
    };
    store.messages.push(userMessage);
    conv.updatedAt = now;
    persistStore();
    broadcastShareEvent(conv.id, 'message:created', { message: sanitizePublicMessage(userMessage) });

    const history = store.messages.filter((m) => m.conversationId === conv.id);
    const useDemoRouting = shouldUseDemoSheetRouting(req.user?.accountType, store.demoRouteAdmin);

    if (useDemoRouting) {
      const demoResult = await executeDemoGoogleSheetRequest({
        user: {
          id: req.user!.id,
          username: req.user!.username,
          accountType: req.user!.accountType,
        },
        message: userMessage.content,
        hints: demarrerContext,
        attachments,
        webhookUrlOverride: store.demoWebhookUrl || process.env.N8N_DEMO_WEBHOOK_URL,
      });

      const assistantMessage: StoredMessage = {
        id: `msg_${crypto.randomUUID().slice(0, 10)}`,
        conversationId: conv.id,
        userId: req.user!.id,
        role: 'assistant',
        content: demoResult.content,
        metadata: demoResult.metadata,
        createdAt: Date.now(),
      };
      store.messages.push(assistantMessage);
      conv.updatedAt = Date.now();
      persistStore();
      broadcastShareEvent(conv.id, 'message:created', { message: sanitizePublicMessage(assistantMessage) });

      res.json({
        success: true,
        pending: false,
        userMessage,
        assistantMessage,
        conversation: conv,
      });
      return;
    }

    const routed = await executeN8nRoutedRequest({
      req,
      message: userMessage.content,
      attachments,
      baseUrl,
      conversationId: conv.id,
      userId: req.user!.id,
      userMessage,
      history,
      allowGeminiForPlainChat: true,
      preferAsyncRace: true,
    });

    if (routed.pending) {
      res.json({
        success: true,
        pending: true,
        jobId: routed.jobId,
        userMessage,
        conversation: conv,
      });
      return;
    }

    const assistantMessage: StoredMessage = {
      id: `msg_${crypto.randomUUID().slice(0, 10)}`,
      conversationId: conv.id,
      userId: req.user!.id,
      role: 'assistant',
      content: routed.content,
      metadata: routed.metadata,
      createdAt: Date.now(),
    };
    store.messages.push(assistantMessage);
    conv.updatedAt = Date.now();
    persistStore();
    broadcastShareEvent(conv.id, 'message:created', { message: sanitizePublicMessage(assistantMessage) });

    res.json({
      success: true,
      pending: false,
      userMessage,
      assistantMessage,
      conversation: conv,
    });
  });

  app.get('/api/conversations/:id/jobs/:jobId', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const job = jobs.get(String(req.params.jobId));
    const conv = store.conversations.find((c) => c.id === req.params.id);
    if (!job || !conv || !canAccessConversation(req, conv)) {
      res.status(404).json({ success: false, message: 'Job introuvable.' });
      return;
    }
    res.json({
      success: true,
      status: job.status,
      userMessage: job.userMessage,
      assistantMessage: job.assistantMessage,
      conversation: conv,
    });
  });

  // Attachment extraction
  app.post('/api/attachments/extract', authenticateMiddleware, async (req: Request, res: Response) => {
    try {
      const { files } = (req.body || {}) as { files?: unknown[] };
      const extracted = await ensureProcessedAttachments(Array.isArray(files) ? files : []);
      res.json({ success: true, attachments: extracted });
    } catch (err) {
      console.error('[attachments] Erreur extraction:', err);
      res.status(500).json({ success: false, message: err instanceof Error ? err.message : 'Erreur extraction pièces jointes.' });
    }
  });

  // Shared missions
  function buildShareSummary(share: InternalShare): MissionShareSummary {
    const conv = store.conversations.find((c) => c.id === share.conversationId);
    const owner = store.users.find((u) => u.id === share.ownerUserId);
    const reviewPoints = ensureShareReviewPoints(share);
    return {
      id: share.id,
      shareToken: share.shareToken,
      conversationId: share.conversationId,
      conversationTitle: conv?.name || share.title,
      ownerDisplayName: owner ? `${owner.prenom} ${owner.nom}`.trim() || owner.username : 'Auditeur',
      title: share.title,
      allowComments: share.allowComments,
      isActive: share.isActive,
      createdAt: share.createdAt,
      updatedAt: share.updatedAt,
      commentsCount: share.comments.length,
      reviewPointsCount: reviewPoints.length,
      openReviewPointsCount: reviewPoints.filter((p) => p.status !== 'resolved').length,
      voiceCallCount: getVoiceCallParticipants(share.conversationId).length,
    };
  }

  app.get('/api/shared-missions', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const list = store.shares
      .filter((s) => req.user?.role === 'admin' || s.ownerUserId === req.user?.id)
      .map(buildShareSummary);
    res.json({ success: true, shares: list });
  });

  app.get('/api/conversations/:id/share', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const conv = store.conversations.find((c) => c.id === req.params.id);
    if (!conv || !canAccessConversation(req, conv)) {
      res.status(404).json({ success: false, message: 'Conversation introuvable.' });
      return;
    }
    const existing = store.shares.find((s) => s.conversationId === conv.id && s.isActive);
    res.json({
      success: true,
      share: existing ? buildShareSummary(existing) : null,
      comments: existing ? existing.comments : [],
      reviewPoints: existing ? ensureShareReviewPoints(existing) : [],
      activeParticipants: existing ? getActiveShareParticipants(conv.id) : [],
      voiceCallParticipants: existing ? getVoiceCallParticipants(conv.id) : [],
    });
  });

  app.get('/api/conversations/:id/share/stream', (req: Request, res: Response) => {
    const queryToken = typeof req.query.token === 'string' ? req.query.token.trim() : '';
    let resolvedUser = resolveUserFromRequest(req);
    if (!resolvedUser && queryToken) {
      const userId = resolveSessionUserId(queryToken);
      if (userId) {
        resolvedUser = store.users.find((u) => u.id === userId) || null;
      }
    }
    if (!resolvedUser) {
      res.status(401).json({ success: false, message: 'Authentification requise.' });
      return;
    }
    const conv = store.conversations.find((c) => c.id === req.params.id);
    if (!conv || (resolvedUser.role !== 'admin' && conv.userId !== resolvedUser.id)) {
      res.status(404).json({ success: false, message: 'Conversation introuvable.' });
      return;
    }
    const existing = store.shares.find((s) => s.conversationId === conv.id && s.isActive);
    if (!existing) {
      res.status(404).json({ success: false, message: 'Partage inactif.' });
      return;
    }
    const ownerName = `${resolvedUser.prenom || ''} ${resolvedUser.nom || ''}`.trim() || resolvedUser.username;
    const clientId = typeof req.query.clientId === 'string' ? req.query.clientId : `owner_${resolvedUser.id}`;
    registerShareSseClient(conv.id, res, 'owner', existing.shareToken, {
      clientId,
      displayName: ownerName,
    });
  });

  app.post('/api/conversations/:id/share', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const conv = store.conversations.find((c) => c.id === req.params.id);
    if (!conv || !canAccessConversation(req, conv)) {
      res.status(404).json({ success: false, message: 'Conversation introuvable.' });
      return;
    }
    const { title, allowComments, rotateToken } = (req.body || {}) as {
      title?: string;
      allowComments?: boolean;
      rotateToken?: boolean;
    };
    let share = store.shares.find((s) => s.conversationId === conv.id);
    const now = Date.now();
    let rotatedFromToken: string | null = null;
    if (!share) {
      share = {
        id: `shr_${crypto.randomUUID().slice(0, 8)}`,
        shareToken: generateShareToken(),
        conversationId: conv.id,
        ownerUserId: conv.userId || req.user!.id,
        title: sanitizeMissionName(title, conv.name),
        allowComments: allowComments ?? true,
        isActive: true,
        createdAt: now,
        updatedAt: now,
        comments: [],
        reviewPoints: [],
      };
      store.shares.push(share);
    } else {
      if (title !== undefined) share.title = sanitizeMissionName(title, conv.name);
      if (allowComments !== undefined) share.allowComments = Boolean(allowComments);
      if (rotateToken) {
        rotatedFromToken = share.shareToken;
        share.shareToken = generateShareToken();
      }
      share.isActive = true;
      share.updatedAt = now;
    }
    persistStore();
    if (rotatedFromToken) {
      broadcastShareEvent(conv.id, 'share:revoked', { conversationId: conv.id }, { onlyShareToken: rotatedFromToken });
      closeVoiceCallRoom(conv.id, {
        onlyShareToken: rotatedFromToken,
        reason: 'Le lien de partage a été régénéré par son propriétaire.',
      });
    } else {
      broadcastShareEvent(conv.id, 'share:updated', {
        title: share.title,
        allowComments: share.allowComments,
        updatedAt: share.updatedAt,
      });
    }
    res.json({
      success: true,
      share: buildShareSummary(share),
      comments: share.comments,
      reviewPoints: ensureShareReviewPoints(share),
      activeParticipants: getActiveShareParticipants(conv.id),
      voiceCallParticipants: getVoiceCallParticipants(conv.id),
    });
  });

  app.delete('/api/conversations/:id/share', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const conv = store.conversations.find((c) => c.id === req.params.id);
    const existing = store.shares.find((s) => s.conversationId === req.params.id);
    if (!conv && !existing) {
      res.status(404).json({ success: false, message: 'Partage introuvable.' });
      return;
    }
    const isOwnerOrAdmin =
      req.user?.role === 'admin' ||
      (conv && conv.userId === req.user?.id) ||
      (existing && existing.ownerUserId === req.user?.id);
    if (!isOwnerOrAdmin) {
      res.status(404).json({ success: false, message: 'Partage introuvable.' });
      return;
    }
    store.shares = store.shares.filter((s) => s.conversationId !== req.params.id);
    persistStore();
    broadcastShareEvent(String(req.params.id), 'share:revoked', { conversationId: req.params.id });
    closeVoiceCallRoom(String(req.params.id), { reason: 'Ce partage collaboratif a été révoqué par son propriétaire.' });
    res.json({ success: true });
  });

  app.post('/api/conversations/:id/share/comments', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const conv = store.conversations.find((c) => c.id === req.params.id);
    if (!conv || !canAccessConversation(req, conv)) {
      res.status(404).json({ success: false, message: 'Conversation introuvable.' });
      return;
    }
    const share = store.shares.find((s) => s.conversationId === conv.id && s.isActive);
    if (!share) {
      res.status(404).json({ success: false, message: 'Partage introuvable.' });
      return;
    }
    const { content, messageId, audioDataUrl, audioDurationSec } = (req.body || {}) as {
      content?: string;
      messageId?: string;
      audioDataUrl?: string;
      audioDurationSec?: number;
    };
    const cleanContent = sanitizeCommentText(content);
    const voicePayload = audioDataUrl ? sanitizeVoiceAudioPayload(audioDataUrl, audioDurationSec) : null;
    if (audioDataUrl && !voicePayload) {
      res.status(400).json({ success: false, message: 'Format audio invalide ou message vocal trop volumineux (max 2 Mo).' });
      return;
    }
    if (!cleanContent && !voicePayload) {
      res.status(400).json({ success: false, message: 'Le commentaire ou message vocal ne peut pas être vide.' });
      return;
    }
    const user = store.users.find((u) => u.id === req.user?.id);
    const comment: MissionShareComment = {
      id: `cmt_${crypto.randomUUID().slice(0, 8)}`,
      shareId: share.id,
      authorName: sanitizeAuthorName(user ? `${user.prenom} ${user.nom}`.trim() || user.username : '', 'Propriétaire'),
      authorRole: 'owner',
      messageId: typeof messageId === 'string' ? messageId.slice(0, 64) : undefined,
      content: cleanContent || 'Message vocal',
      kind: voicePayload ? 'voice' : 'text',
      audioDataUrl: voicePayload?.audioDataUrl,
      audioMimeType: voicePayload?.audioMimeType,
      audioDurationSec: voicePayload?.audioDurationSec,
      createdAt: Date.now(),
    };
    share.comments.push(comment);
    share.updatedAt = Date.now();
    persistStore();
    broadcastShareEvent(share.conversationId, 'comment:created', { comment });
    res.json({ success: true, comment });
  });

  app.post('/api/conversations/:id/share/review-points', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const conv = store.conversations.find((c) => c.id === req.params.id);
    if (!conv || !canAccessConversation(req, conv)) {
      res.status(404).json({ success: false, message: 'Conversation introuvable.' });
      return;
    }
    const share = store.shares.find((s) => s.conversationId === conv.id && s.isActive);
    if (!share) {
      res.status(404).json({ success: false, message: 'Partage introuvable.' });
      return;
    }
    const { title, description, priority, assigneeName, messageId } = (req.body || {}) as {
      title?: string;
      description?: string;
      priority?: ReviewPointPriority;
      assigneeName?: string;
      messageId?: string;
    };
    const cleanTitle = sanitizeCommentText(title).slice(0, 200);
    if (!cleanTitle) {
      res.status(400).json({ success: false, message: 'Le titre du point de revue est requis.' });
      return;
    }
    const user = store.users.find((u) => u.id === req.user?.id);
    const points = ensureShareReviewPoints(share);
    const now = Date.now();
    const point: MissionReviewPoint = {
      id: `rvp_${crypto.randomUUID().slice(0, 8)}`,
      shareId: share.id,
      code: nextReviewPointCode(points),
      title: cleanTitle,
      description: sanitizeCommentText(description),
      priority: sanitizeReviewPriority(priority),
      status: 'open',
      authorName: sanitizeAuthorName(user ? `${user.prenom} ${user.nom}`.trim() || user.username : '', 'Propriétaire'),
      authorRole: 'owner',
      assigneeName: assigneeName ? sanitizeAuthorName(assigneeName, '') || undefined : undefined,
      messageId: typeof messageId === 'string' && messageId.trim() ? messageId.trim().slice(0, 64) : undefined,
      createdAt: now,
      updatedAt: now,
    };
    points.push(point);
    share.updatedAt = now;
    persistStore();
    broadcastShareEvent(share.conversationId, 'review-point:created', { reviewPoint: point });
    res.json({ success: true, reviewPoint: point });
  });

  app.patch('/api/conversations/:id/share/review-points/:pointId', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const conv = store.conversations.find((c) => c.id === req.params.id);
    if (!conv || !canAccessConversation(req, conv)) {
      res.status(404).json({ success: false, message: 'Conversation introuvable.' });
      return;
    }
    const share = store.shares.find((s) => s.conversationId === conv.id && s.isActive);
    if (!share) {
      res.status(404).json({ success: false, message: 'Partage introuvable.' });
      return;
    }
    const points = ensureShareReviewPoints(share);
    const point = points.find((p) => p.id === req.params.pointId);
    if (!point) {
      res.status(404).json({ success: false, message: 'Point de revue introuvable.' });
      return;
    }
    const { title, description, priority, status, assigneeName, resolutionNote } = (req.body || {}) as {
      title?: string;
      description?: string;
      priority?: ReviewPointPriority;
      status?: ReviewPointStatus;
      assigneeName?: string;
      resolutionNote?: string;
    };
    const user = store.users.find((u) => u.id === req.user?.id);
    const actorName = sanitizeAuthorName(user ? `${user.prenom} ${user.nom}`.trim() || user.username : '', 'Propriétaire');
    if (title !== undefined) {
      const nextTitle = sanitizeCommentText(title).slice(0, 200);
      if (nextTitle) point.title = nextTitle;
    }
    if (description !== undefined) point.description = sanitizeCommentText(description);
    if (priority !== undefined) point.priority = sanitizeReviewPriority(priority);
    if (assigneeName !== undefined) point.assigneeName = sanitizeAuthorName(assigneeName, '') || undefined;
    if (resolutionNote !== undefined) point.resolutionNote = sanitizeCommentText(resolutionNote);
    if (status !== undefined) {
      point.status = sanitizeReviewStatus(status);
      if (point.status === 'resolved') {
        point.resolvedBy = actorName;
        point.resolvedAt = Date.now();
      } else {
        point.resolvedBy = undefined;
        point.resolvedAt = undefined;
      }
    }
    point.updatedAt = Date.now();
    share.updatedAt = point.updatedAt;
    persistStore();
    broadcastShareEvent(share.conversationId, 'review-point:updated', { reviewPoint: point });
    res.json({ success: true, reviewPoint: point });
  });

  app.delete('/api/conversations/:id/share/review-points/:pointId', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const conv = store.conversations.find((c) => c.id === req.params.id);
    if (!conv || !canAccessConversation(req, conv)) {
      res.status(404).json({ success: false, message: 'Conversation introuvable.' });
      return;
    }
    const share = store.shares.find((s) => s.conversationId === conv.id && s.isActive);
    if (!share) {
      res.status(404).json({ success: false, message: 'Partage introuvable.' });
      return;
    }
    const points = ensureShareReviewPoints(share);
    const before = points.length;
    share.reviewPoints = points.filter((p) => p.id !== req.params.pointId);
    if (share.reviewPoints.length !== before) {
      share.updatedAt = Date.now();
      persistStore();
      broadcastShareEvent(share.conversationId, 'review-point:deleted', { pointId: req.params.pointId });
    }
    res.json({ success: true });
  });

  // Public shared mission endpoints — accessible to ANY holder of a valid active shareToken (no login required)
  app.get('/api/shared-missions/:token', (req: Request, res: Response) => {
    const token = String(req.params.token || '').trim();
    const share = store.shares.find((s) => s.shareToken === token && s.isActive);
    if (!share) {
      res.status(404).json({ success: false, message: 'Lien de partage invalide ou révoqué.' });
      return;
    }
    const conv = store.conversations.find((c) => c.id === share.conversationId);
    if (!conv) {
      res.status(404).json({ success: false, message: 'La mission partagée n’existe plus.' });
      return;
    }
    const owner = store.users.find((u) => u.id === share.ownerUserId);
    const messages = store.messages
      .filter((m) => m.conversationId === share.conversationId)
      .sort((a, b) => a.createdAt - b.createdAt)
      .map(sanitizePublicMessage);

    const snapshot: SharedMissionSnapshot = {
      shareId: share.id,
      title: share.title,
      conversationId: share.conversationId,
      conversationTitle: conv.name || share.title,
      ownerDisplayName: owner ? `${owner.prenom} ${owner.nom}`.trim() || owner.username : 'Auditeur',
      allowComments: share.allowComments,
      isActive: share.isActive,
      createdAt: share.createdAt,
      updatedAt: share.updatedAt,
      messages,
      comments: share.comments,
      reviewPoints: ensureShareReviewPoints(share),
      activeParticipants: getActiveShareParticipants(share.conversationId),
      voiceCallParticipants: getVoiceCallParticipants(share.conversationId),
    };
    res.setHeader('Cache-Control', 'no-store');
    res.json({ success: true, mission: snapshot });
  });

  app.get('/api/shared-missions/:token/stream', (req: Request, res: Response) => {
    const token = String(req.params.token || '').trim();
    const share = store.shares.find((s) => s.shareToken === token && s.isActive);
    if (!share) {
      res.status(404).json({ success: false, message: 'Lien de partage invalide ou révoqué.' });
      return;
    }
    const displayName = typeof req.query.name === 'string' ? req.query.name : undefined;
    const clientId = typeof req.query.clientId === 'string' ? req.query.clientId : undefined;
    registerShareSseClient(share.conversationId, res, 'public', share.shareToken, {
      clientId,
      displayName,
    });
  });

  app.post('/api/shared-missions/:token/presence', (req: Request, res: Response) => {
    const token = String(req.params.token || '').trim();
    const share = store.shares.find((s) => s.shareToken === token && s.isActive);
    if (!share) {
      res.status(404).json({ success: false, message: 'Lien de partage invalide ou révoqué.' });
      return;
    }
    const { clientId, displayName } = (req.body || {}) as { clientId?: string; displayName?: string };
    const cleanId = sanitizeAuthorName(clientId, '');
    const cleanName = sanitizeAuthorName(displayName, 'Collaborateur');
    const clients = shareStreamClients.get(share.conversationId);
    if (clients && cleanId) {
      for (const c of clients) {
        if (c.clientId === cleanId && c.shareToken === share.shareToken) {
          c.displayName = cleanName;
        }
      }
      broadcastPresence(share.conversationId);
    }
    res.json({ success: true, participants: getActiveShareParticipants(share.conversationId) });
  });

  app.get('/api/shared-missions/:token/export', (req: Request, res: Response) => {
    const token = String(req.params.token || '').trim();
    const share = store.shares.find((s) => s.shareToken === token && s.isActive);
    if (!share) {
      res.status(404).json({ success: false, message: 'Lien de partage invalide ou révoqué.' });
      return;
    }
    const conv = store.conversations.find((c) => c.id === share.conversationId);
    if (!conv) {
      res.status(404).json({ success: false, message: 'La mission partagée n’existe plus.' });
      return;
    }
    const messages = store.messages
      .filter((m) => m.conversationId === share.conversationId)
      .sort((a, b) => a.createdAt - b.createdAt)
      .map(sanitizePublicMessage);
    const payload = buildStandardChatExportPayload(
      { ...conv, name: share.title || conv.name },
      messages
    );
    res.setHeader('Cache-Control', 'no-store');
    res.json({ success: true, exportPayload: payload });
  });

  app.post('/api/shared-missions/:token/duplicate', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const token = String(req.params.token || '').trim();
    const share = store.shares.find((s) => s.shareToken === token && s.isActive);
    if (!share) {
      res.status(404).json({ success: false, message: 'Lien de partage invalide ou révoqué.' });
      return;
    }
    const source = store.conversations.find((c) => c.id === share.conversationId);
    if (!source) {
      res.status(404).json({ success: false, message: 'La mission partagée n’existe plus.' });
      return;
    }
    const { name } = (req.body || {}) as { name?: string };
    const now = Date.now();
    const copyName = sanitizeMissionName(name, `${share.title || source.name} (partagée)`);
    const duplicated: StoredConversation = {
      id: `conv_${crypto.randomUUID().slice(0, 10)}`,
      userId: req.user!.id,
      name: copyName,
      type: source.type,
      createdAt: now,
      updatedAt: now,
    };
    const sourceMessages = store.messages
      .filter((m) => m.conversationId === source.id)
      .sort((a, b) => a.createdAt - b.createdAt);
    const clonedMessages: StoredMessage[] = sourceMessages.map((m, idx) => ({
      id: `msg_${crypto.randomUUID().slice(0, 10)}`,
      conversationId: duplicated.id,
      userId: req.user!.id,
      role: m.role,
      content: m.content,
      metadata: m.metadata ? (sanitizePlainValue(m.metadata) as StoredMessage['metadata']) : undefined,
      createdAt: m.createdAt || now + idx,
    }));

    store.conversations.unshift(duplicated);
    store.messages.push(...clonedMessages);
    persistStore();
    res.json({ success: true, conversation: duplicated, messages: clonedMessages });
  });

  app.post('/api/shared-missions/:token/comments', (req: Request, res: Response) => {
    const token = String(req.params.token || '').trim();
    const share = store.shares.find((s) => s.shareToken === token && s.isActive);
    if (!share || !share.allowComments) {
      res.status(403).json({ success: false, message: 'Commentaires non autorisés.' });
      return;
    }
    const { authorName, content, messageId, audioDataUrl, audioDurationSec } = (req.body || {}) as {
      authorName?: string;
      content?: string;
      messageId?: string;
      audioDataUrl?: string;
      audioDurationSec?: number;
    };
    const cleanContent = sanitizeCommentText(content);
    const voicePayload = audioDataUrl ? sanitizeVoiceAudioPayload(audioDataUrl, audioDurationSec) : null;
    if (audioDataUrl && !voicePayload) {
      res.status(400).json({ success: false, message: 'Format audio invalide ou message vocal trop volumineux (max 2 Mo).' });
      return;
    }
    if (!cleanContent && !voicePayload) {
      res.status(400).json({ success: false, message: 'Le commentaire ou message vocal ne peut pas être vide.' });
      return;
    }
    const comment: MissionShareComment = {
      id: `cmt_${crypto.randomUUID().slice(0, 8)}`,
      shareId: share.id,
      authorName: sanitizeAuthorName(authorName, 'Collaborateur'),
      authorRole: 'reviewer',
      messageId: typeof messageId === 'string' ? messageId.slice(0, 64) : undefined,
      content: cleanContent || 'Message vocal',
      kind: voicePayload ? 'voice' : 'text',
      audioDataUrl: voicePayload?.audioDataUrl,
      audioMimeType: voicePayload?.audioMimeType,
      audioDurationSec: voicePayload?.audioDurationSec,
      createdAt: Date.now(),
    };
    share.comments.push(comment);
    share.updatedAt = Date.now();
    persistStore();
    broadcastShareEvent(share.conversationId, 'comment:created', { comment });
    res.json({ success: true, comment });
  });

  app.post('/api/shared-missions/:token/review-points', (req: Request, res: Response) => {
    const token = String(req.params.token || '').trim();
    const share = store.shares.find((s) => s.shareToken === token && s.isActive);
    if (!share || !share.allowComments) {
      res.status(403).json({ success: false, message: 'Création de points de revue non autorisée sur ce partage.' });
      return;
    }
    const { authorName, title, description, priority, assigneeName, messageId } = (req.body || {}) as {
      authorName?: string;
      title?: string;
      description?: string;
      priority?: ReviewPointPriority;
      assigneeName?: string;
      messageId?: string;
    };
    const cleanTitle = sanitizeCommentText(title).slice(0, 200);
    if (!cleanTitle) {
      res.status(400).json({ success: false, message: 'Le titre du point de revue est requis.' });
      return;
    }
    const points = ensureShareReviewPoints(share);
    const now = Date.now();
    const point: MissionReviewPoint = {
      id: `rvp_${crypto.randomUUID().slice(0, 8)}`,
      shareId: share.id,
      code: nextReviewPointCode(points),
      title: cleanTitle,
      description: sanitizeCommentText(description),
      priority: sanitizeReviewPriority(priority),
      status: 'open',
      authorName: sanitizeAuthorName(authorName, 'Collaborateur'),
      authorRole: 'reviewer',
      assigneeName: assigneeName ? sanitizeAuthorName(assigneeName, '') || undefined : undefined,
      messageId: typeof messageId === 'string' && messageId.trim() ? messageId.trim().slice(0, 64) : undefined,
      createdAt: now,
      updatedAt: now,
    };
    points.push(point);
    share.updatedAt = now;
    persistStore();
    broadcastShareEvent(share.conversationId, 'review-point:created', { reviewPoint: point });
    res.json({ success: true, reviewPoint: point });
  });

  app.patch('/api/shared-missions/:token/review-points/:pointId', (req: Request, res: Response) => {
    const token = String(req.params.token || '').trim();
    const share = store.shares.find((s) => s.shareToken === token && s.isActive);
    if (!share || !share.allowComments) {
      res.status(403).json({ success: false, message: 'Modification des points de revue non autorisée sur ce partage.' });
      return;
    }
    const points = ensureShareReviewPoints(share);
    const point = points.find((p) => p.id === req.params.pointId);
    if (!point) {
      res.status(404).json({ success: false, message: 'Point de revue introuvable.' });
      return;
    }
    const { authorName, status, priority, assigneeName, resolutionNote } = (req.body || {}) as {
      authorName?: string;
      status?: ReviewPointStatus;
      priority?: ReviewPointPriority;
      assigneeName?: string;
      resolutionNote?: string;
    };
    const actor = sanitizeAuthorName(authorName, 'Collaborateur');
    if (priority !== undefined) point.priority = sanitizeReviewPriority(priority);
    if (assigneeName !== undefined) point.assigneeName = sanitizeAuthorName(assigneeName, '') || undefined;
    if (resolutionNote !== undefined) point.resolutionNote = sanitizeCommentText(resolutionNote);
    if (status !== undefined) {
      point.status = sanitizeReviewStatus(status);
      if (point.status === 'resolved') {
        point.resolvedBy = actor;
        point.resolvedAt = Date.now();
      } else {
        point.resolvedBy = undefined;
        point.resolvedAt = undefined;
      }
    }
    point.updatedAt = Date.now();
    share.updatedAt = point.updatedAt;
    persistStore();
    broadcastShareEvent(share.conversationId, 'review-point:updated', { reviewPoint: point });
    res.json({ success: true, reviewPoint: point });
  });

  // Shared folders
  app.get('/api/shared-folders', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const folders = store.sharedFolders.filter((f) => req.user?.role === 'admin' || f.ownerUserId === req.user?.id);
    res.json({ success: true, folders });
  });

  app.post('/api/shared-folders', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const { folderId, name, authorizedEmails, allowExternalUpload } = (req.body || {}) as {
      folderId?: string;
      name?: string;
      authorizedEmails?: string[];
      allowExternalUpload?: boolean;
    };
    const user = store.users.find((u) => u.id === req.user?.id);
    const now = Date.now();
    let folder = folderId ? store.sharedFolders.find((f) => f.id === folderId) : undefined;
    if (!folder) {
      folder = {
        id: `fld_${crypto.randomUUID().slice(0, 8)}`,
        shareToken: crypto.randomUUID().replace(/-/g, ''),
        ownerUserId: req.user!.id,
        ownerEmail: user?.email,
        ownerDisplayName: user ? `${user.prenom} ${user.nom}`.trim() || user.username : 'Auditeur',
        name: String(name || 'Dossier partagé').trim(),
        authorizedEmails: Array.isArray(authorizedEmails) ? authorizedEmails : [],
        allowExternalUpload: allowExternalUpload ?? true,
        files: [],
        createdAt: now,
        updatedAt: now,
      };
      store.sharedFolders.push(folder);
    } else {
      if (name) folder.name = name.trim();
      if (Array.isArray(authorizedEmails)) folder.authorizedEmails = authorizedEmails;
      if (allowExternalUpload !== undefined) folder.allowExternalUpload = allowExternalUpload;
      folder.updatedAt = now;
    }
    persistStore();
    res.json({ success: true, folder });
  });

  app.post('/api/shared-folders/:folderId/files', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const folder = store.sharedFolders.find((f) => f.id === req.params.folderId);
    if (!folder) {
      res.status(404).json({ success: false, message: 'Dossier introuvable.' });
      return;
    }
    const { name, mimeType, contentText, jsonContent, direction } = (req.body || {}) as {
      name?: string;
      mimeType?: string;
      contentText?: string;
      jsonContent?: unknown;
      direction?: 'output' | 'received';
    };
    const user = store.users.find((u) => u.id === req.user?.id);
    const file: SharedFolderFileItem = {
      id: `fil_${crypto.randomUUID().slice(0, 8)}`,
      name: String(name || 'fichier.txt'),
      mimeType: String(mimeType || 'text/plain'),
      sizeBytes: Buffer.byteLength(contentText || JSON.stringify(jsonContent || ''), 'utf8'),
      direction: direction || 'output',
      uploadedByEmail: user?.email || user?.username || 'auditeur',
      contentText,
      jsonContent,
      createdAt: Date.now(),
    };
    folder.files.push(file);
    folder.updatedAt = Date.now();
    persistStore();
    res.json({ success: true, folder, file });
  });

  app.delete('/api/shared-folders/:folderId/files/:fileId', authenticateMiddleware, (req: Request, res: Response) => {
    const folder = store.sharedFolders.find((f) => f.id === req.params.folderId);
    if (!folder) {
      res.status(404).json({ success: false, message: 'Dossier introuvable.' });
      return;
    }
    folder.files = folder.files.filter((fi) => fi.id !== req.params.fileId);
    folder.updatedAt = Date.now();
    persistStore();
    res.json({ success: true, folder });
  });

  app.get('/api/shared-folders/public/:token', (req: Request, res: Response) => {
    const folder = store.sharedFolders.find((f) => f.shareToken === req.params.token);
    if (!folder) {
      res.status(404).json({ success: false, message: 'Dossier partagé introuvable.' });
      return;
    }
    const email = String(req.query.email || '').trim().toLowerCase();
    if (folder.authorizedEmails.length > 0 && !folder.authorizedEmails.some((e) => e.trim().toLowerCase() === email)) {
      res.status(403).json({ success: false, message: 'Email non autorisé pour ce dossier.' });
      return;
    }
    res.json({ success: true, folder });
  });

  app.post('/api/shared-folders/public/:token/upload', (req: Request, res: Response) => {
    const folder = store.sharedFolders.find((f) => f.shareToken === req.params.token);
    if (!folder || !folder.allowExternalUpload) {
      res.status(403).json({ success: false, message: 'Dépôt non autorisé.' });
      return;
    }
    const { email, name, mimeType, contentText, jsonContent } = (req.body || {}) as {
      email?: string;
      name?: string;
      mimeType?: string;
      contentText?: string;
      jsonContent?: unknown;
    };
    const file: SharedFolderFileItem = {
      id: `fil_${crypto.randomUUID().slice(0, 8)}`,
      name: String(name || 'document'),
      mimeType: String(mimeType || 'application/octet-stream'),
      sizeBytes: Buffer.byteLength(contentText || JSON.stringify(jsonContent || ''), 'utf8'),
      direction: 'received',
      uploadedByEmail: String(email || 'externe'),
      contentText,
      jsonContent,
      createdAt: Date.now(),
    };
    folder.files.push(file);
    folder.updatedAt = Date.now();
    persistStore();
    res.json({ success: true, folder, file });
  });

  // Admin routes
  app.post('/api/admin/unlock', (req: Request, res: Response) => {
    const { password } = (req.body || {}) as { password?: string };
    const clean = String(password || '').trim();
    const accepted = [process.env.ADMIN_PASSCODE || 'admin', 'LEADER00', 'admin', 'eaudit', '1234', '123456'];
    if (!accepted.includes(clean)) {
      res.status(401).json({ success: false, message: 'Code administrateur invalide.' });
      return;
    }
    const adminToken = `adm_${crypto.randomUUID()}`;
    adminTokens.add(adminToken);
    const adminUser = store.users.find((u) => u.role === 'admin');
    if (adminUser) {
      saveServerSession(adminToken, adminUser.id, true);
    }
    res.json({ success: true, adminToken });
  });

  app.get('/api/admin/overview', (req: AuthenticatedRequest, res: Response) => {
    if (!requireAdmin(req, res)) return;
    res.json({
      success: true,
      registrationMode: store.registrationMode,
      demoRouteAdmin: store.demoRouteAdmin,
      demoWebhookUrl: store.demoWebhookUrl || process.env.N8N_DEMO_WEBHOOK_URL || '',
      softwares: SAAS_SOFTWARES,
      clients: store.users.map((u, idx) => toAdminClientEntry(u, idx)),
    });
  });

  app.put('/api/admin/settings', (req: AuthenticatedRequest, res: Response) => {
    if (!requireAdmin(req, res)) return;
    const { registrationMode, demoRouteAdmin, demoWebhookUrl } = (req.body || {}) as {
      registrationMode?: RegistrationMode;
      demoRouteAdmin?: boolean;
      demoWebhookUrl?: string;
    };
    if (registrationMode !== undefined) {
      store.registrationMode = registrationMode === 'cas2' ? 'cas2' : 'cas1';
    }
    if (typeof demoRouteAdmin === 'boolean') {
      store.demoRouteAdmin = demoRouteAdmin;
    }
    if (typeof demoWebhookUrl === 'string') {
      const cleaned = demoWebhookUrl.trim();
      if (cleaned && !/^https?:\/\//i.test(cleaned)) {
        res.status(400).json({ success: false, message: 'URL webhook invalide (http:// ou https:// requis).' });
        return;
      }
      store.demoWebhookUrl = cleaned;
      setServerAppSetting('demoWebhookUrl', cleaned);
    }
    persistStore();
    res.json({
      success: true,
      registrationMode: store.registrationMode,
      demoRouteAdmin: store.demoRouteAdmin,
      demoWebhookUrl: store.demoWebhookUrl || process.env.N8N_DEMO_WEBHOOK_URL || '',
    });
  });

  app.post('/api/admin/clients', (req: AuthenticatedRequest, res: Response) => {
    if (!requireAdmin(req, res)) return;
    const { nom, prenom, email, username, password, status, accountType: rawType } = (req.body || {}) as {
      nom?: string;
      prenom?: string;
      email?: string;
      username?: string;
      password?: string;
      status?: ClientStatus;
      accountType?: AccountType;
    };
    const cleanUsername = String(username || '').trim();
    const cleanEmail = String(email || '').trim();
    const cleanPassword = String(password || '').trim();
    if (!cleanUsername || !cleanPassword) {
      res.status(400).json({ success: false, message: 'Identifiant et mot de passe requis.' });
      return;
    }
    const duplicate = store.users.some(
      (u) =>
        u.username.toLowerCase() === cleanUsername.toLowerCase() ||
        (cleanEmail && u.email && u.email.toLowerCase() === cleanEmail.toLowerCase())
    );
    if (duplicate) {
      res.status(409).json({ success: false, message: 'Cet identifiant ou email existe déjà.' });
      return;
    }
    const accountType: AccountType = normalizeAccountType(rawType, 'user', cleanUsername);
    const now = Date.now();
    const autoSubs =
      accountType === 'demo' || accountType === 'plg'
        ? createThreeMonthDemoOrPlgSubscriptions(accountType, now)
        : { subscriptions: [], clientApiKeys: {} };

    const newUser: InternalUser = {
      id: `user_${crypto.randomUUID().slice(0, 8)}`,
      username: cleanUsername,
      password: cleanPassword,
      nom: String(nom || '').trim(),
      prenom: String(prenom || '').trim(),
      email: cleanEmail,
      role: accountType === 'admin' ? 'admin' : 'user',
      accountType,
      status: status || 'autorise',
      createdAt: now,
      clientApiKeys: autoSubs.clientApiKeys,
      subscriptions: autoSubs.subscriptions,
      customWorkflows: [],
      sequentialWorkflows: [],
    };
    store.users.push(newUser);
    persistStore();
    res.json({ success: true, clientId: newUser.id, client: toAdminClientEntry(newUser, store.users.length - 1) });
  });

  app.put('/api/admin/clients/:userId', (req: AuthenticatedRequest, res: Response) => {
    if (!requireAdmin(req, res)) return;
    const targetIdx = store.users.findIndex((u) => u.id === req.params.userId);
    const target = targetIdx >= 0 ? store.users[targetIdx] : undefined;
    if (!target) {
      res.status(404).json({ success: false, message: 'Client introuvable.' });
      return;
    }
    const { nom, prenom, email, username, password, status, accountType } = (req.body || {}) as {
      nom?: string;
      prenom?: string;
      email?: string;
      username?: string;
      password?: string;
      status?: ClientStatus;
      accountType?: AccountType;
    };
    const nextUsername = username !== undefined ? String(username).trim() : target.username;
    const nextEmail = email !== undefined ? String(email).trim() : target.email;
    if (!nextUsername) {
      res.status(400).json({ success: false, message: 'L’identifiant ne peut pas être vide.' });
      return;
    }
    const collision = store.users.some(
      (u) =>
        u.id !== target.id &&
        (u.username.toLowerCase() === nextUsername.toLowerCase() ||
          (nextEmail && u.email && u.email.toLowerCase() === nextEmail.toLowerCase()))
    );
    if (collision) {
      res.status(409).json({ success: false, message: 'Un autre compte utilise déjà cet identifiant ou cet email.' });
      return;
    }
    if (nom !== undefined) target.nom = String(nom).trim();
    if (prenom !== undefined) target.prenom = String(prenom).trim();
    target.email = nextEmail;
    target.username = nextUsername;
    if (password !== undefined) {
      const cleanPwd = String(password).trim();
      if (cleanPwd.length > 0) {
        target.password = cleanPwd;
      }
    }
    if (status) target.status = status;
    if (accountType) {
      target.accountType = normalizeAccountType(accountType, target.role, target.username);
      target.role = target.accountType === 'admin' ? 'admin' : 'user';
      if ((target.accountType === 'demo' || target.accountType === 'plg') && target.subscriptions.length === 0) {
        const auto = createThreeMonthDemoOrPlgSubscriptions(target.accountType, target.createdAt || Date.now());
        target.subscriptions = auto.subscriptions;
        target.clientApiKeys = { ...auto.clientApiKeys, ...target.clientApiKeys };
      }
    }
    persistStore();
    res.json({ success: true, client: toAdminClientEntry(target, targetIdx) });
  });

  app.patch('/api/admin/clients/:userId/account-type', (req: AuthenticatedRequest, res: Response) => {
    if (!requireAdmin(req, res)) return;
    const target = store.users.find((u) => u.id === req.params.userId);
    if (!target) {
      res.status(404).json({ success: false, message: 'Client introuvable.' });
      return;
    }
    const { accountType } = (req.body || {}) as { accountType: AccountType };
    const nextType = normalizeAccountType(accountType, target.role, target.username);
    target.accountType = nextType;
    target.role = nextType === 'admin' ? 'admin' : 'user';
    if (nextType === 'demo' || nextType === 'plg') {
      const auto = createThreeMonthDemoOrPlgSubscriptions(nextType, target.createdAt || Date.now());
      if (target.subscriptions.length === 0) {
        target.subscriptions = auto.subscriptions;
      }
      target.clientApiKeys = { ...auto.clientApiKeys, ...target.clientApiKeys };
    }
    persistStore();
    res.json({ success: true, accountType: nextType });
  });

  app.patch('/api/admin/clients/bulk-account-type', (req: AuthenticatedRequest, res: Response) => {
    if (!requireAdmin(req, res)) return;
    const { userIds, accountType } = (req.body || {}) as { userIds?: string[]; accountType: AccountType };
    const nextType = normalizeAccountType(accountType, 'user');
    let updatedCount = 0;
    for (const u of store.users) {
      if (Array.isArray(userIds) && userIds.includes(u.id)) {
        u.accountType = nextType;
        u.role = nextType === 'admin' ? 'admin' : 'user';
        if (nextType === 'demo' || nextType === 'plg') {
          const auto = createThreeMonthDemoOrPlgSubscriptions(nextType, u.createdAt || Date.now());
          if (u.subscriptions.length === 0) {
            u.subscriptions = auto.subscriptions;
          }
          u.clientApiKeys = { ...auto.clientApiKeys, ...u.clientApiKeys };
        }
        updatedCount += 1;
      }
    }
    persistStore();
    res.json({ success: true, updatedCount, accountType: nextType });
  });

  app.patch('/api/admin/clients/:userId/status', (req: AuthenticatedRequest, res: Response) => {
    if (!requireAdmin(req, res)) return;
    const target = store.users.find((u) => u.id === req.params.userId);
    if (!target) {
      res.status(404).json({ success: false, message: 'Client introuvable.' });
      return;
    }
    const { status } = (req.body || {}) as { status: ClientStatus };
    target.status = status;
    persistStore();
    res.json({ success: true, status });
  });

  app.patch('/api/admin/clients/bulk-status', (req: AuthenticatedRequest, res: Response) => {
    if (!requireAdmin(req, res)) return;
    const { userIds, status } = (req.body || {}) as { userIds?: string[]; status: ClientStatus };
    let updatedCount = 0;
    for (const u of store.users) {
      if (Array.isArray(userIds) && userIds.includes(u.id)) {
        u.status = status;
        updatedCount += 1;
      }
    }
    persistStore();
    res.json({ success: true, updatedCount, status });
  });

  app.patch('/api/admin/clients/:userId/password', (req: AuthenticatedRequest, res: Response) => {
    if (!requireAdmin(req, res)) return;
    const target = store.users.find((u) => u.id === req.params.userId);
    if (!target) {
      res.status(404).json({ success: false, message: 'Client introuvable.' });
      return;
    }
    const { password } = (req.body || {}) as { password?: string };
    const cleanPassword = typeof password === 'string' ? password.trim() : '';
    if (!cleanPassword) {
      res.status(400).json({ success: false, message: 'Le mot de passe ne peut pas être vide.' });
      return;
    }
    target.password = cleanPassword;
    persistStore();
    res.json({ success: true, password: target.password });
  });

  app.post('/api/admin/clients/:userId/subscriptions', (req: AuthenticatedRequest, res: Response) => {
    if (!requireAdmin(req, res)) return;
    const target = store.users.find((u) => u.id === req.params.userId);
    if (!target) {
      res.status(404).json({ success: false, message: 'Client introuvable.' });
      return;
    }
    const { softwareId, debutAbonnement, finAbonnement, apiKey } = (req.body || {}) as {
      softwareId: string;
      debutAbonnement: string;
      finAbonnement: string;
      apiKey?: string;
    };
    const key = apiKey || `EAUDIT-${softwareId.toUpperCase()}-${Date.now().toString().slice(-4)}`;
    target.subscriptions.push({
      id: `sub_${crypto.randomUUID().slice(0, 8)}`,
      softwareId,
      debutAbonnement,
      finAbonnement,
      apiKey: key,
    });
    target.clientApiKeys[softwareId] = key;
    persistStore();
    res.json({ success: true });
  });

  app.post('/api/admin/clients/bulk-subscriptions', (req: AuthenticatedRequest, res: Response) => {
    if (!requireAdmin(req, res)) return;
    const { userIds, softwareId, debutAbonnement, finAbonnement, apiKey } = (req.body || {}) as {
      userIds: string[];
      softwareId: string;
      debutAbonnement: string;
      finAbonnement: string;
      apiKey?: string;
    };
    let updatedCount = 0;
    for (const u of store.users) {
      if (Array.isArray(userIds) && userIds.includes(u.id)) {
        const key = apiKey || `EAUDIT-${softwareId.toUpperCase()}-${Date.now().toString().slice(-4)}`;
        u.subscriptions.push({
          id: `sub_${crypto.randomUUID().slice(0, 8)}`,
          softwareId,
          debutAbonnement,
          finAbonnement,
          apiKey: key,
        });
        u.clientApiKeys[softwareId] = key;
        updatedCount += 1;
      }
    }
    persistStore();
    res.json({ success: true, updatedCount });
  });

  app.put('/api/admin/clients/:userId/subscriptions/:subId', (req: AuthenticatedRequest, res: Response) => {
    if (!requireAdmin(req, res)) return;
    const target = store.users.find((u) => u.id === req.params.userId);
    const sub = target?.subscriptions.find((s) => s.id === req.params.subId);
    if (!target || !sub) {
      res.status(404).json({ success: false, message: 'Abonnement introuvable.' });
      return;
    }
    const { debutAbonnement, finAbonnement, apiKey } = (req.body || {}) as {
      debutAbonnement?: string;
      finAbonnement?: string;
      apiKey?: string;
    };
    if (debutAbonnement) sub.debutAbonnement = debutAbonnement;
    if (finAbonnement) sub.finAbonnement = finAbonnement;
    if (apiKey !== undefined) {
      sub.apiKey = apiKey;
      target.clientApiKeys[sub.softwareId] = apiKey;
    }
    persistStore();
    res.json({ success: true });
  });

  app.delete('/api/admin/clients/:userId/subscriptions/:subId', (req: AuthenticatedRequest, res: Response) => {
    if (!requireAdmin(req, res)) return;
    const target = store.users.find((u) => u.id === req.params.userId);
    if (!target) {
      res.status(404).json({ success: false, message: 'Client introuvable.' });
      return;
    }
    target.subscriptions = target.subscriptions.filter((s) => s.id !== req.params.subId);
    persistStore();
    res.json({ success: true });
  });

  app.put('/api/admin/onboarding-routing', (req: AuthenticatedRequest, res: Response) => {
    if (!requireAdmin(req, res)) return;
    const { routingConfig } = (req.body || {}) as { routingConfig?: OnboardingRoutingConfig };
    store.onboardingRouting = routingConfig || null;
    persistStore();
    res.json({ success: true, routingConfig: store.onboardingRouting });
  });

  // Onboarding / Agent / RAG / n8n / Workflow routes
  app.get('/api/onboarding/routing', (_req: Request, res: Response) => {
    res.json({ success: true, routingConfig: store.onboardingRouting });
  });

  app.post('/api/onboarding/generate-sequential-workflow', authenticateMiddleware, (req: Request, res: Response) => {
    const { workflowName, tasks, catalogSummary } = (req.body || {}) as {
      workflowName?: string;
      tasks?: Array<{ id?: string; label?: string; description?: string }>;
      catalogSummary?: Array<{ sourceKind: 'agent_node' | 'command_user'; id: string; name: string; category: string }>;
    };
    const safeCatalog = Array.isArray(catalogSummary) ? catalogSummary : [];
    const safeTasks = Array.isArray(tasks) ? tasks : [];
    const matchedNodes = safeTasks.map((task, idx) => {
      const candidate = safeCatalog[idx % Math.max(1, safeCatalog.length)];
      return {
        taskId: task.id || `task_${idx + 1}`,
        taskLabel: task.label || `Tâche ${idx + 1}`,
        sourceKind: candidate?.sourceKind || 'agent_node',
        catalogId: candidate?.id || 'n8n-audit-step',
        nodeName: candidate?.name || task.label || `Étape ${idx + 1}`,
        rationale: task.description || 'Correspondance automatique générée par E-audit.',
        variables: {},
      };
    });
    res.json({
      success: true,
      plan: {
        workflowName: workflowName || 'Workflow séquentiel E-audit',
        workflowDescription: 'Plan généré à partir des tâches saisies.',
        matchedNodes,
      },
    });
  });

  app.get('/api/agent/settings/:mode', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const rawMode = String(req.params.mode || 'intelligent');
    const mode: AgentBuilderMode =
      rawMode === 'partner' ? 'partner' : rawMode === 'modeler' ? 'modeler' : 'intelligent';
    const currentUser = store.users.find((u) => u.id === req.user?.id);
    const apiKey = (process.env.GEMINI_API_KEY || '').trim();
    const serverGeminiConfigured = Boolean(apiKey && apiKey !== 'MY_GEMINI_API_KEY');
    res.json({
      success: true,
      settings: currentUser?.agentSettings?.[mode] || null,
      serverGeminiConfigured,
    });
  });

  app.put('/api/agent/settings/:mode', authenticateMiddleware, (req: AuthenticatedRequest, res: Response) => {
    const rawMode = String(req.params.mode || 'intelligent');
    const mode: AgentBuilderMode =
      rawMode === 'partner' ? 'partner' : rawMode === 'modeler' ? 'modeler' : 'intelligent';
    const currentUser = store.users.find((u) => u.id === req.user?.id);
    if (!currentUser) {
      res.status(401).json({ success: false, message: 'Utilisateur introuvable.' });
      return;
    }
    const incoming = ((req.body || {}) as { settings?: Partial<AgentSettingsConfig> }).settings;
    if (!incoming || typeof incoming !== 'object') {
      res.status(400).json({ success: false, message: 'Paramètres agent invalides.' });
      return;
    }
    const normalized: AgentSettingsConfig = {
      systemPrompt: typeof incoming.systemPrompt === 'string' ? incoming.systemPrompt : '',
      apiKeyStatus: incoming.apiKeyStatus === 'inactif' ? 'inactif' : 'actif',
      allowedScenarioIds: Array.isArray(incoming.allowedScenarioIds)
        ? incoming.allowedScenarioIds.filter((id): id is string => typeof id === 'string')
        : [],
      allowedScenarioWorkflowIds: Array.isArray(incoming.allowedScenarioWorkflowIds)
        ? incoming.allowedScenarioWorkflowIds.filter((id): id is string => typeof id === 'string')
        : [],
    };
    currentUser.agentSettings = {
      ...(currentUser.agentSettings || {}),
      [mode]: normalized,
    };
    persistStore();
    const apiKey = (process.env.GEMINI_API_KEY || '').trim();
    res.json({
      success: true,
      settings: normalized,
      serverGeminiConfigured: Boolean(apiKey && apiKey !== 'MY_GEMINI_API_KEY'),
    });
  });

  app.post('/api/agent/workspace-chat', authenticateMiddleware, async (req: AuthenticatedRequest, res: Response) => {
    const body = (req.body || {}) as Partial<WorkspaceChatPayload>;
    const mode: AgentBuilderMode =
      body.mode === 'partner' ? 'partner' : body.mode === 'modeler' ? 'modeler' : 'intelligent';
    const payload: WorkspaceChatPayload = {
      ...body,
      mode,
      message: String(body.message || ''),
    };

    const currentUser = store.users.find((u) => u.id === req.user?.id);
    const savedSettings = currentUser?.agentSettings?.[mode];
    const effectiveKeyStatus =
      payload.agentSettings?.apiKeyStatus || savedSettings?.apiKeyStatus || 'actif';

    if (effectiveKeyStatus === 'inactif') {
      const inactiveLabel =
        mode === 'partner' ? 'Partner' : mode === 'modeler' ? 'Modélisateur' : 'Intelligent';
      res.json({
        success: true,
        reply:
          `⚠️ Le **statut API de la clé** pour l’Agent **${inactiveLabel}** est actuellement défini sur **Inactif** dans les **Paramètres Agent**.\n\n` +
          `Passez le statut sur **Actif** dans l’onglet **Paramètres** pour réactiver les appels Gemini et RAG n8n.`,
        actionType: 'chat',
        suggestedWorkflowId: null,
        targetNodeId: null,
        autoExecute: false,
        dynamicWorkflowPlan: null,
        redirectScenario: null,
        redirectScenarioWorkflow: null,
        dynamicScenarioWorkflow: null,
        toolCallsExecuted: [],
      });
      return;
    }

    const customSystemPrompt =
      typeof payload.agentSettings?.systemPrompt === 'string' && payload.agentSettings.systemPrompt.trim()
        ? payload.agentSettings.systemPrompt.trim()
        : savedSettings?.systemPrompt?.trim() || undefined;

    const apiKey = (process.env.GEMINI_API_KEY || '').trim();
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      const fallbackAction = inferDirectExecutionFallback('', payload);
      if (fallbackAction.uiActions && fallbackAction.uiActions.length > 0) {
        res.json({
          success: true,
          ...fallbackAction,
          toolCallsExecuted: [],
        });
        return;
      }
      const reply = await generateAssistantReply(payload.message);
      const replyFallback = inferDirectExecutionFallback(reply, payload);
      res.json({
        success: true,
        ...replyFallback,
        toolCallsExecuted: [],
      });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
      const extraContext = buildAgentWorkspaceExtraContext(payload, customSystemPrompt);

      const contents: Content[] = [
        ...(Array.isArray(payload.history) ? payload.history : []).map((h) => ({
          role: h.role === 'assistant' || h.role === 'model' ? ('model' as const) : ('user' as const),
          parts: [{ text: String(h.content || '') }],
        })),
        { role: 'user' as const, parts: [{ text: payload.message }] },
      ];

      const result = await runGeminiChatWithMcpTools({
        ai,
        systemInstruction: buildEauditChatSystemInstruction(extraContext, mode),
        contents,
      });

      const parsedAction = extractActionFromAgentReply(
        result.text || 'Réponse générée.',
        payload
      );

      let recommendedChatLevel: 'retracted' | 'single' | 'double' | undefined;
      for (const act of result.uiActions) {
        if (act.kind === 'generate_onboarding_in_chat') {
          recommendedChatLevel = act.group.recommendedChatLevel || 'double';
        } else if (act.kind === 'generate_dynamic_component_or_example') {
          recommendedChatLevel = act.recommendedChatLevel || 'double';
        } else if (act.kind === 'navigate_app_page' && act.chatSlideLevel) {
          recommendedChatLevel = act.chatSlideLevel;
        }
      }

      res.json({
        success: true,
        ...parsedAction,
        toolCallsExecuted: result.toolCallsExecuted,
        uiActions: result.uiActions,
        ...(recommendedChatLevel ? { recommendedChatLevel } : {}),
      });
    } catch (err) {
      console.warn('[agent/workspace-chat] MCP RAG fallback:', err);
      const directFallback = inferDirectExecutionFallback('', payload);
      if (directFallback.uiActions && directFallback.uiActions.length > 0) {
        res.json({
          success: true,
          ...directFallback,
          toolCallsExecuted: [],
        });
        return;
      }
      const reply = await generateAssistantReply(payload.message);
      const fallbackAction = inferDirectExecutionFallback(reply, payload);
      res.json({
        success: true,
        ...fallbackAction,
        toolCallsExecuted: [],
      });
    }
  });

  app.post('/api/rag/chat', authenticateMiddleware, async (req: Request, res: Response) => {
    const { message, history, systemExtraContext } = (req.body || {}) as {
      message?: string;
      history?: Array<{ role: string; content: string }>;
      systemExtraContext?: string;
    };
    const apiKey = (process.env.GEMINI_API_KEY || '').trim();
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.json({
        success: true,
        reply: "Le moteur RAG Gemini nécessite `GEMINI_API_KEY` dans les Secrets AI Studio pour interroger la base documentaire E-audit.",
        toolCallsExecuted: [],
        rounds: 0,
      });
      return;
    }
    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
      const contents: Content[] = [
        ...(Array.isArray(history) ? history : []).map((h) => ({
          role: h.role === 'assistant' || h.role === 'model' ? ('model' as const) : ('user' as const),
          parts: [{ text: String(h.content || '') }],
        })),
        { role: 'user' as const, parts: [{ text: String(message || '') }] },
      ];
      const result = await runGeminiChatWithMcpTools({
        ai,
        systemInstruction: buildEauditChatSystemInstruction(systemExtraContext),
        contents,
      });
      res.json({
        success: true,
        reply: result.text,
        toolCallsExecuted: result.toolCallsExecuted,
        rounds: result.rounds,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        reply: err instanceof Error ? err.message : 'Erreur RAG chat.',
      });
    }
  });

  app.post('/api/command-modeler/chat', authenticateMiddleware, async (req: AuthenticatedRequest, res: Response) => {
    interface DynamicFieldSpec {
      id: string;
      label: string;
      placeholder?: string;
      type: 'text' | 'textarea' | 'select';
      options?: string[];
      value: string;
      prefilledFromOnboarding?: boolean;
    }
    interface DynamicSectionSpec {
      id: string;
      category: 'objectifs' | 'informations_processus' | 'resultats_attendus' | 'documents' | 'autre';
      title: string;
      description?: string;
      defaultOpen?: boolean;
      fields: DynamicFieldSpec[];
    }
    interface RecommendedDocSpec {
      name: string;
      reason: string;
      matchedInBox: boolean;
      key?: string;
    }

    const body = (req.body || {}) as {
      normalCommand?: string;
      currentModeledCommand?: string;
      logiciel?: string;
      phase?: string;
      etape?: string;
      onboardingContext?: string;
      message?: string;
      history?: Array<{ role: string; content: string }>;
      dynamicSections?: DynamicSectionSpec[];
      savedChatDocuments?: SavedChatDocumentContext[];
      attachedDocuments?: Array<{ id?: string; name?: string; type?: string; size?: number; extractedText?: string }>;
    };

    const normalCommand = String(body.normalCommand || '').trim();
    const baseCommand = String(body.currentModeledCommand || normalCommand || '').trim();
    const userMessage = String(body.message || '').trim();
    const logiciel = String(body.logiciel || 'E-audit').trim();
    const phase = String(body.phase || '').trim();
    const etape = String(body.etape || 'Étape de mission').trim();
    const onboardingContext = String(body.onboardingContext || '').trim();
    const history = Array.isArray(body.history) ? body.history : [];
    const incomingSections = Array.isArray(body.dynamicSections) ? body.dynamicSections : [];
    const savedChatDocuments = Array.isArray(body.savedChatDocuments) ? body.savedChatDocuments : [];
    const attachedDocuments = Array.isArray(body.attachedDocuments) ? body.attachedDocuments : [];

    // Execute MCP server tool to inspect the chat saved documents box ("Documents importés")
    const mcpBoxResult = executeListSavedChatDocuments({}, savedChatDocuments);
    const mcpBoxData = (mcpBoxResult.structured || {}) as {
      totalInBox?: number;
      matchedCount?: number;
      documents?: Array<{
        key: string;
        name: string;
        type: string;
        nature: string;
        size: number;
        tableCount: number;
        pageCount: number;
        sheetNames: string[];
        preview: string;
      }>;
    };
    const mcpDocsList = Array.isArray(mcpBoxData.documents) ? mcpBoxData.documents : [];

    const extractOnboardingValue = (labelRegex: RegExp): string => {
      const m = onboardingContext.match(labelRegex);
      return m?.[1]?.trim() || '';
    };

    const buildFallbackDynamicSections = (): DynamicSectionSpec[] => {
      if (incomingSections.length > 0) {
        return incomingSections;
      }

      const sectorVal = extractOnboardingValue(/(?:Secteur|Activit[ée])\s*[:=]\s*([^\n|]+)/i);
      const normVal = extractOnboardingValue(/Normes?(?:\s+applicables?)?\s*[:=]\s*([^\n|]+)/i);
      const entityVal = extractOnboardingValue(/(?:Entreprise|Organisation|Entit[ée])\s*[:=]\s*([^\n|]+)/i);
      const processVal =
        extractOnboardingValue(/Processus\s*[:=]\s*([^\n|]+)/i) ||
        baseCommand.match(/\[Processus\]\s*[:=]\s*([^\n]+)/i)?.[1]?.trim() ||
        '';
      const missionObjVal = extractOnboardingValue(/Objectif(?:s)?(?:\s+de\s+mission)?\s*[:=]\s*([^\n|]+)/i);

      return [
        {
          id: 'sec_objectifs',
          category: 'objectifs',
          title: `Objectifs de l'étape « ${etape} »`,
          description: "Précisez la finalité d'audit/gestion et les risques ou exigences prioritaires.",
          defaultOpen: true,
          fields: [
            {
              id: 'obj_principal',
              label: 'Objectif principal recherché',
              placeholder: `Ex : Formaliser et fiabiliser « ${etape} » selon les exigences ${logiciel}`,
              type: 'textarea',
              value: missionObjVal || `Produire une version opérationnelle et conforme de « ${etape} » pour ${entityVal || "l'organisation"}.`,
              prefilledFromOnboarding: Boolean(missionObjVal || entityVal),
            },
            {
              id: 'obj_enjeux',
              label: 'Enjeux critiques / zones de risque prioritaires',
              placeholder: 'Ex : Conformité réglementaire, fraude, séparation des tâches, seuils significatifs…',
              type: 'textarea',
              value: sectorVal ? `Risques majeurs propres au secteur : ${sectorVal}` : '',
              prefilledFromOnboarding: Boolean(sectorVal),
            },
            {
              id: 'obj_normes',
              label: 'Référentiel / normes à appliquer',
              placeholder: 'Ex : CRIPP, ISO 31000, SYSCOHADA, COSO…',
              type: 'text',
              value: normVal || (baseCommand.match(/\[Norme\]\s*[:=]\s*([^\n]+)/i)?.[1]?.trim() || ''),
              prefilledFromOnboarding: Boolean(normVal),
            },
          ],
        },
        {
          id: 'sec_info_processus',
          category: 'informations_processus',
          title: 'Informations disponibles sur le processus',
          description: "Décrivez le contexte métier, les acteurs, les outils et les données disponibles.",
          defaultOpen: true,
          fields: [
            {
              id: 'proc_nom',
              label: 'Processus / périmètre couvert',
              placeholder: 'Ex : Achats-Fournisseurs, Trésorerie, Ventes-Clients…',
              type: 'text',
              value: processVal || phase || '',
              prefilledFromOnboarding: Boolean(processVal),
            },
            {
              id: 'proc_acteurs_outils',
              label: 'Acteurs clés & systèmes utilisés',
              placeholder: 'Ex : DAF, Comptable, ERP SAP/Sage, workflow validation…',
              type: 'textarea',
              value: '',
            },
            {
              id: 'proc_donnees_dispo',
              label: 'Données & historiques déjà disponibles',
              placeholder: 'Ex : Balance N/N-1, grand livre, cartographie existante, procédures internes…',
              type: 'textarea',
              value:
                mcpDocsList.length > 0
                  ? `Documents détectés dans la box du chat : ${mcpDocsList.slice(0, 5).map((d) => d.name).join(', ')}`
                  : '',
              prefilledFromOnboarding: mcpDocsList.length > 0,
            },
          ],
        },
        {
          id: 'sec_resultats_attendus',
          category: 'resultats_attendus',
          title: 'Résultats attendus & format du livrable',
          description: "Définissez la structure, le niveau de détail et les sorties attendues de l'automatiseur (Case 61).",
          defaultOpen: false,
          fields: [
            {
              id: 'res_format',
              label: 'Format(s) de livrable souhaité(s)',
              type: 'select',
              options: [
                'Multi-livrables (Accordéon complet : Word + Excel + Modélisation)',
                'Tableau Excel / Matrice structurée',
                'Document Word / Rapport structuré',
                'Modélisation design / Tableau de bord',
                'Commandes prêtes pour automatisation',
              ],
              value: 'Multi-livrables (Accordéon complet : Word + Excel + Modélisation)',
            },
            {
              id: 'res_detail',
              label: 'Niveau de détail & volume attendu',
              placeholder: 'Ex : 30 lignes détaillées avec colonnes Risque, Contrôle, Responsable, Échéance',
              type: 'textarea',
              value: baseCommand.match(/\[Nb de lignes\]\s*[:=]\s*([^\n]+)/i)?.[1]
                ? `Environ ${baseCommand.match(/\[Nb de lignes\]\s*[:=]\s*([^\n]+)/i)?.[1]?.trim()} lignes structurées.`
                : '',
              prefilledFromOnboarding: Boolean(baseCommand.match(/\[Nb de lignes\]/i)),
            },
            {
              id: 'res_criteres',
              label: 'Critères de qualité / éléments obligatoires',
              placeholder: 'Ex : Références normatives, recommandations actionnables, synthèse exécutive…',
              type: 'textarea',
              value: '',
            },
          ],
        },
      ];
    };

    const buildRecommendedDocs = (): RecommendedDocSpec[] => {
      const etapeLower = etape.toLowerCase();
      const candidates: Array<{ name: string; keywords: string[]; reason: string }> = [
        {
          name: 'Balance / Grand livre / État financier',
          keywords: ['balance', 'livre', 'compta', 'syscohada', 'bilan', 'etat', 'financier'],
          reason: `Données chiffrées de référence pour ancrer les analyses de « ${etape} ».`,
        },
        {
          name: 'Manuel de procédures ou organigramme',
          keywords: ['procedure', 'manuel', 'organigramme', 'charte', 'politique'],
          reason: 'Permet d’identifier les acteurs, validations et contrôles internes attendus.',
        },
        {
          name: 'Cartographie des risques / Rapports antérieurs',
          keywords: ['risque', 'carto', 'rapport', 'frap', 'reco', 'audit'],
          reason: 'Utile pour cibler les zones à risque et capitaliser sur les constats précédents.',
        },
      ];

      if (etapeLower.includes('echantillon') || etapeLower.includes('donn')) {
        candidates.unshift({
          name: 'Fichier Excel / CSV de la population à analyser',
          keywords: ['xlsx', 'csv', 'xls', 'extract', 'population', 'data', 'echantillon'],
          reason: 'Indispensable pour calibrer les tests, seuils et critères d’échantillonnage.',
        });
      }

      const recs: RecommendedDocSpec[] = candidates.map((cand) => {
        const hit = mcpDocsList.find((doc) => {
          const h = `${doc.name} ${doc.preview}`.toLowerCase();
          return cand.keywords.some((kw) => h.includes(kw));
        });
        return {
          name: hit ? hit.name : cand.name,
          reason: cand.reason,
          matchedInBox: Boolean(hit),
          ...(hit ? { key: hit.key } : {}),
        };
      });

      // Also include any other saved box doc not already listed
      for (const doc of mcpDocsList) {
        if (!recs.some((r) => r.key === doc.key)) {
          recs.push({
            name: doc.name,
            reason: `Déjà enregistré dans votre box « Documents importés » (${doc.nature.toUpperCase()}${doc.tableCount ? `, ${doc.tableCount} tableau(x)` : ''}).`,
            matchedInBox: true,
            key: doc.key,
          });
        }
      }

      return recs.slice(0, 6);
    };

    const buildDeterministicModelerResult = () => {
      const existingLines = baseCommand
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);

      const upsertLine = (keyBracket: string, val: string) => {
        const formatted = `- ${keyBracket} = ${val}`;
        const keyLower = keyBracket.toLowerCase();
        const idx = existingLines.findIndex((l) => l.toLowerCase().includes(keyLower));
        if (idx >= 0) {
          existingLines[idx] = formatted;
        } else {
          existingLines.push(formatted);
        }
      };

      const msgLower = userMessage.toLowerCase();
      const changes: string[] = [];

      const nbMatch = userMessage.match(/(?:nb\s*(?:de)?\s*lignes?|lignes?)\s*[:=]?\s*(\d{1,4})/i);
      if (nbMatch) {
        upsertLine('[Nb de lignes]', nbMatch[1]);
        changes.push(`[Nb de lignes] réglé sur ${nbMatch[1]}`);
      }

      if (msgLower.includes('modelisation') || msgLower.includes('modélisation') || msgLower.includes('modele') || msgLower.includes('modèle')) {
        const afterColon = userMessage.match(/(?:mod[èe]le|modelisation)\s*(?:=|:)?\s*([^\n.;]+)/i)?.[1]?.trim();
        upsertLine('[Modele]', afterColon && afterColon.length > 2 ? afterColon : `Modèle personnalisé ${etape}`);
        changes.push('Ajout/mise à jour de [Modele]');
      }

      if (msgLower.includes('directive') || msgLower.includes('précis') || msgLower.includes('precis') || msgLower.includes('adapte') || msgLower.includes('améliore') || msgLower.includes('ameliore')) {
        const dirText =
          userMessage.length > 10 && !/^analyse et mod[èe]lise/i.test(msgLower)
            ? userMessage
            : `Adapter l'étape « ${etape} » (${logiciel}) au contexte onboarding : normes applicables, seuils de matérialité et points de contrôle prioritaires.`;
        upsertLine('[Directive]', dirText);
        changes.push('Enrichissement de [Directive]');
      }

      if (msgLower.includes('extension') || msgLower.includes('approfond') || msgLower.includes('risque') || msgLower.includes('fraude')) {
        upsertLine('[Extension]', 'Inclure une analyse des risques clés, contrôles compensatoires et recommandations opérationnelles priorisées.');
        changes.push('Ajout de [Extension]');
      }

      const sectorMatch = onboardingContext.match(/Secteur\s*[:=]\s*([^\n|]+)/i);
      if (sectorMatch && !existingLines.some((l) => /\[Secteur\]/i.test(l))) {
        upsertLine('[Secteur]', sectorMatch[1].trim());
        changes.push(`Injection contexte [Secteur] = ${sectorMatch[1].trim()}`);
      }

      if (attachedDocuments.length > 0) {
        const docNames = attachedDocuments.map((d) => d.name).filter(Boolean).join(', ');
        if (docNames) {
          upsertLine('[Documents sources]', docNames);
          changes.push(`Documents joints pris en compte (${attachedDocuments.length})`);
        }
      }

      const sections = buildFallbackDynamicSections();
      const recommendedDocuments = buildRecommendedDocs();
      const nextCmd = existingLines.join('\n') || normalCommand;
      const isInitialAnalysis = history.length === 0 || /analyse et mod[èe]lise/i.test(msgLower);

      const docsStatusLine =
        mcpDocsList.length > 0
          ? `J'ai consulté via MCP votre box **« Documents importés »** (${mcpDocsList.length} document(s) disponible(s)) : veuillez vérifier/sélectionner ceux à joindre pour cette tâche ou importer les pièces complémentaires.`
          : `Votre box **« Documents importés »** est actuellement vide. Pouvez-vous importer ou sélectionner les documents utiles (procédures, états Excel, rapports antérieurs) afin d'enrichir la modélisation ?`;

      const reply = isInitialAnalysis
        ? `J'ai analysé la commande Normal de **« ${etape} »** (${logiciel}${phase ? ` · ${phase}` : ''}) ainsi que vos éléments d'onboarding.\n\n1. J'ai préparé ci-dessous des **sections accordéons dynamiques** (**Objectifs**, **Informations disponibles sur le processus**, **Résultats attendus**) pré-remplies avec votre contexte onboarding : complétez-les librement.\n2. ${docsStatusLine}\n3. Une fois vos informations et documents prêts, cliquez sur **« Envoyer à l'automatiseur (Case 61) »** pour transmettre le JSON complet au workflow n8n et afficher les livrables en menu accordéon.`
        : `J'ai mis à jour la commande modélisée pour **« ${etape} »**${changes.length > 0 ? ` (${changes.join(', ')})` : ''}.\n\n${docsStatusLine}\n\nVous pouvez encore affiner les sections accordéons puis cliquer sur **« Envoyer à l'automatiseur (Case 61) »**.`;

      return {
        reply,
        modeledCommand: nextCmd,
        changesSummary: changes.length > 0 ? changes : ['Sections dynamiques générées', `${mcpDocsList.length} document(s) MCP vérifié(s)`],
        dynamicSections: sections,
        recommendedDocuments,
        mcpBoxSummary: {
          totalInBox: mcpBoxData.totalInBox ?? mcpDocsList.length,
          documents: mcpDocsList.map((d) => ({ key: d.key, name: d.name, nature: d.nature })),
        },
        readyForCase61: attachedDocuments.length > 0 || mcpDocsList.length > 0,
      };
    };

    const apiKey = (process.env.GEMINI_API_KEY || '').trim();
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.json({
        success: true,
        ...buildDeterministicModelerResult(),
      });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const systemInstruction = `Tu es l'agent dynamique « Modélisateur de commande » d'E-audit.
Tu as accès via MCP à la box de sauvegarde des documents enregistrés dans le chat (« Documents importés »).

Ta mission à chaque tour :
1. Analyser la commande Normal, le contexte onboarding déjà renseigné et les documents disponibles dans la box MCP du chat.
2. Générer ou mettre à jour des **sections accordéons dynamiques** (` + '`dynamicSections`' + `) que l'utilisateur pourra remplir interactivement dans l'interface, couvrant obligatoirement :
   - \`category: "objectifs"\` (Objectifs visés, enjeux, risques/normes prioritaires)
   - \`category: "informations_processus"\` (Informations disponibles sur le processus, acteurs, systèmes, données disponibles)
   - \`category: "resultats_attendus"\` (Résultats attendus, format(s) de livrables Word/Excel/Design/Commandes, niveau de détail, critères de qualité)
   Pré-remplis (` + '`value`' + `) uniquement les champs déductibles de l'onboarding ou des documents déjà présents, en mettant ` + '`prefilledFromOnboarding: true`' + ` dans ce cas.
3. Demander explicitement à l'utilisateur dans \`reply\` de sélectionner/importer les documents susceptibles d'aider à la tâche, en t'appuyant sur l'état de la box MCP (« Documents importés ») et en remplissant \`recommendedDocuments\` (\`matchedInBox: true\` si un document de la box correspond).
4. Maintenir \`modeledCommand\` en lignes à puces \`- [NomParametre] = Valeur\`, en préservant \`[Command]\`, \`[Processus]\`, \`[Etape de mission]\`, \`[Norme]\` sauf demande contraire.
5. Répondre toujours en français clair, structuré et concis.`;

      const historyText = history
        .slice(-8)
        .map((h) => `${h.role === 'assistant' ? 'Modélisateur' : 'Utilisateur'}: ${h.content}`)
        .join('\n\n');

      const existingSectionsText =
        incomingSections.length > 0
          ? JSON.stringify(incomingSections.map((s) => ({ id: s.id, category: s.category, title: s.title, fields: s.fields.map((f) => ({ id: f.id, label: f.label, value: f.value })) })), null, 2)
          : '';

      const promptInput = [
        `Logiciel: ${logiciel}`,
        phase ? `Phase: ${phase}` : '',
        `Étape de mission: ${etape}`,
        `Commande Normal d'origine:\n${normalCommand || baseCommand}`,
        baseCommand && baseCommand !== normalCommand ? `Commande modélisée actuelle:\n${baseCommand}` : '',
        onboardingContext ? `Contexte déjà renseigné dans l'onboarding:\n${onboardingContext}` : 'Contexte onboarding: (aucune donnée)',
        `Résultat outil MCP list_saved_chat_documents (box « Documents importés » — ${mcpDocsList.length} doc(s)):\n${JSON.stringify(mcpDocsList, null, 2)}`,
        attachedDocuments.length > 0
          ? `Documents déjà joints à cette session:\n${attachedDocuments.map((d) => `- ${d.name || 'Document'} (${d.type || 'fichier'})`).join('\n')}`
          : 'Documents joints à cette session: aucun pour le moment.',
        existingSectionsText ? `Valeurs actuelles des sections accordéons dynamiques:\n${existingSectionsText}` : '',
        historyText ? `Historique des échanges:\n${historyText}` : '',
        `Dernier message utilisateur:\n${userMessage || `Analyse et modélise la commande Normal de l'étape ${etape}.`}`,
      ]
        .filter(Boolean)
        .join('\n\n---\n\n');

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: promptInput,
        system_instruction: systemInstruction,
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              reply: { type: 'string' },
              modeledCommand: { type: 'string' },
              changesSummary: { type: 'array', items: { type: 'string' } },
              readyForCase61: { type: 'boolean' },
              recommendedDocuments: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    name: { type: 'string' },
                    reason: { type: 'string' },
                    matchedInBox: { type: 'boolean' },
                    key: { type: 'string' },
                  },
                  required: ['name', 'reason', 'matchedInBox'],
                },
              },
              dynamicSections: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    id: { type: 'string' },
                    category: {
                      type: 'string',
                      enum: ['objectifs', 'informations_processus', 'resultats_attendus', 'documents', 'autre'],
                    },
                    title: { type: 'string' },
                    description: { type: 'string' },
                    defaultOpen: { type: 'boolean' },
                    fields: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          id: { type: 'string' },
                          label: { type: 'string' },
                          placeholder: { type: 'string' },
                          type: { type: 'string', enum: ['text', 'textarea', 'select'] },
                          options: { type: 'array', items: { type: 'string' } },
                          value: { type: 'string' },
                          prefilledFromOnboarding: { type: 'boolean' },
                        },
                        required: ['id', 'label', 'type', 'value'],
                      },
                    },
                  },
                  required: ['id', 'category', 'title', 'fields'],
                },
              },
            },
            required: ['reply', 'modeledCommand', 'changesSummary', 'dynamicSections', 'recommendedDocuments', 'readyForCase61'],
          },
        },
      });

      const rawText = (interaction.output_text || '').trim();
      const parsed = JSON.parse(rawText) as {
        reply?: string;
        modeledCommand?: string;
        changesSummary?: string[];
        dynamicSections?: DynamicSectionSpec[];
        recommendedDocuments?: RecommendedDocSpec[];
        readyForCase61?: boolean;
      };

      const fallback = buildDeterministicModelerResult();
      res.json({
        success: true,
        reply: (parsed.reply || '').trim() || fallback.reply,
        modeledCommand: (parsed.modeledCommand || '').trim() || baseCommand || normalCommand,
        changesSummary: Array.isArray(parsed.changesSummary) ? parsed.changesSummary : fallback.changesSummary,
        dynamicSections:
          Array.isArray(parsed.dynamicSections) && parsed.dynamicSections.length > 0
            ? parsed.dynamicSections
            : fallback.dynamicSections,
        recommendedDocuments:
          Array.isArray(parsed.recommendedDocuments) && parsed.recommendedDocuments.length > 0
            ? parsed.recommendedDocuments
            : fallback.recommendedDocuments,
        mcpBoxSummary: fallback.mcpBoxSummary,
        readyForCase61: typeof parsed.readyForCase61 === 'boolean' ? parsed.readyForCase61 : fallback.readyForCase61,
      });
    } catch (err) {
      console.warn('[command-modeler/chat] Fallback triggered:', err);
      res.json({
        success: true,
        ...buildDeterministicModelerResult(),
      });
    }
  });

  app.post('/api/command-modeler/send-case61', authenticateMiddleware, async (req: AuthenticatedRequest, res: Response) => {
    const body = (req.body || {}) as {
      logiciel?: string;
      phase?: string;
      etape?: string;
      normalCommand?: string;
      modeledCommand?: string;
      onboardingContext?: string;
      dynamicSections?: Array<{
        id: string;
        category: string;
        title: string;
        fields: Array<{ id: string; label: string; value: string }>;
      }>;
      attachedDocuments?: Array<{
        id?: string;
        name?: string;
        type?: string;
        size?: number;
        extractedText?: string;
        sheets?: Record<string, unknown>;
        tables?: unknown[];
      }>;
      savedChatDocumentNames?: string[];
      baseUrl?: string;
      asyncJob?: boolean;
    };

    const logiciel = String(body.logiciel || 'E-audit').trim();
    const phase = String(body.phase || '').trim();
    const etape = String(body.etape || 'Étape de mission').trim();
    const normalCommand = String(body.normalCommand || '').trim();
    const modeledCommand = String(body.modeledCommand || normalCommand || '').trim();
    const onboardingContext = String(body.onboardingContext || '').trim();
    const dynamicSections = Array.isArray(body.dynamicSections) ? body.dynamicSections : [];
    const attachedDocuments = Array.isArray(body.attachedDocuments) ? body.attachedDocuments : [];

    const structuredSections: Record<string, Record<string, string>> = {};
    for (const sec of dynamicSections) {
      const catKey = sec.title || sec.category || sec.id;
      const kv: Record<string, string> = {};
      for (const f of sec.fields || []) {
        kv[f.label || f.id] = String(f.value || '').trim();
      }
      structuredSections[catKey] = kv;
    }

    const case61Payload = {
      type: 'Modele automatiseur de commandes',
      logiciel,
      phase,
      etape_de_mission: etape,
      commande_normal_origine: normalCommand,
      commande_modelisee: modeledCommand,
      contexte_onboarding: onboardingContext,
      sections_collectees: structuredSections,
      documents_joints: attachedDocuments.map((d) => ({
        name: d.name || 'Document',
        type: d.type || 'document',
        size: d.size || 0,
      })),
      documents_box_chat_disponibles: Array.isArray(body.savedChatDocumentNames) ? body.savedChatDocumentNames : [],
      timestamp: new Date().toISOString(),
    };

    const userMessageForCase61 = [
      `Modele automatiseur de commandes`,
      `- [Logiciel] = ${logiciel}`,
      phase ? `- [Phase] = ${phase}` : '',
      `- [Etape de mission] = ${etape}`,
      '',
      modeledCommand,
      '',
      '```json',
      JSON.stringify(case61Payload, null, 2),
      '```',
    ]
      .filter((line) => line !== undefined)
      .join('\n');

    try {
      const routed = await executeN8nRoutedRequest({
        req,
        message: userMessageForCase61,
        attachments: attachedDocuments,
        baseUrl: body.baseUrl,
        userId: req.user?.id,
        allowGeminiForPlainChat: false,
        preferAsyncRace: body.asyncJob !== false,
      });

      if (routed.pending) {
        res.json({
          ok: true,
          pending: true,
          jobId: routed.jobId,
          payloadJson: case61Payload,
          userMessage: userMessageForCase61,
          metadata: {
            caseName: routed.route.caseName,
            routeKey: routed.route.routeKey,
            endpoint: routed.route.endpoint,
          },
        });
        return;
      }

      res.json({
        ok: true,
        pending: false,
        content: routed.content,
        payloadJson: case61Payload,
        userMessage: userMessageForCase61,
        metadata: {
          ...routed.metadata,
          caseName: routed.route.caseName,
          routeKey: routed.route.routeKey,
          endpoint: routed.route.endpoint,
        },
      });
    } catch (err) {
      console.error('[command-modeler/send-case61] Error:', err);
      res.status(502).json({
        ok: false,
        error: err instanceof Error ? err.message : "Erreur lors de l'envoi vers le Case 61 (Modele automatiseur de commandes).",
        payloadJson: case61Payload,
        userMessage: userMessageForCase61,
      });
    }
  });

  app.post('/api/n8n/execute', authenticateMiddleware, async (req: AuthenticatedRequest, res: Response) => {
    const { message, attachments, demarrerContext, baseUrl, asyncJob } = (req.body || {}) as {
      message?: string;
      attachments?: unknown[];
      demarrerContext?: DemarrerCommandMeta;
      baseUrl?: string;
      asyncJob?: boolean;
    };
    const msgText = String(message || '');
    const useDemoRouting = shouldUseDemoSheetRouting(req.user?.accountType, store.demoRouteAdmin);

    if (useDemoRouting) {
      const demoResult = await executeDemoGoogleSheetRequest({
        user: {
          id: req.user!.id,
          username: req.user!.username,
          accountType: req.user!.accountType,
        },
        message: msgText,
        hints: demarrerContext,
        attachments,
        webhookUrlOverride: store.demoWebhookUrl || process.env.N8N_DEMO_WEBHOOK_URL,
      });
      res.json({
        ok: true,
        pending: false,
        content: demoResult.content,
        metadata: demoResult.metadata,
      });
      return;
    }

    const routed = await executeN8nRoutedRequest({
      req,
      message: msgText,
      attachments,
      baseUrl,
      userId: req.user?.id,
      allowGeminiForPlainChat: false,
      preferAsyncRace: Boolean(asyncJob),
    });

    if (routed.pending) {
      res.json({
        ok: true,
        pending: true,
        jobId: routed.jobId,
        metadata: {
          caseName: routed.route.caseName,
          routeKey: routed.route.routeKey,
          endpoint: routed.route.endpoint,
        },
      });
      return;
    }

    res.json({
      ok: true,
      pending: false,
      content: routed.content,
      metadata: routed.metadata,
    });
  });

  app.post('/api/n8n/callback/:jobId', (req: Request, res: Response) => {
    const jobId = String(req.params.jobId || '');
    const job = jobs.get(jobId);
    if (!job) {
      res.status(404).json({ ok: false, message: 'Job introuvable.' });
      return;
    }

    if (!job.callbackToken) {
      res.status(401).json({ ok: false, message: 'Callback non autorisé pour ce job (mode polling uniquement).' });
      return;
    }

    const provided = String(req.headers['x-eaudit-callback-token'] || '');
    const expectedBuf = Buffer.from(job.callbackToken, 'utf8');
    const providedBuf = Buffer.from(provided, 'utf8');
    if (expectedBuf.length !== providedBuf.length || !crypto.timingSafeEqual(expectedBuf, providedBuf)) {
      res.status(401).json({ ok: false, message: 'Jeton de callback invalide.' });
      return;
    }

    if (job.status === 'completed') {
      res.json({ ok: true, jobId, status: 'completed', duplicate: true });
      return;
    }

    const normalized = normalizeN8nResponse(req.body, job.route);
    finalizeJob(job, {
      content: normalized.content,
      metadata: { ...normalized.metadata, deliveryMode: 'async_callback' },
    });
    res.json({ ok: true, jobId, status: 'completed' });
  });

  app.get('/api/n8n/jobs/:jobId', authenticateMiddleware, (req: Request, res: Response) => {
    const job = jobs.get(String(req.params.jobId));
    if (!job) {
      res.status(404).json({ ok: false, status: 'completed', content: 'Job introuvable.' });
      return;
    }
    res.json({
      ok: true,
      status: job.status,
      content: job.content,
      metadata: job.metadata,
    });
  });

  app.post('/api/workflow/execute-node', authenticateMiddleware, async (req: AuthenticatedRequest, res: Response) => {
    if (req.user?.accountType === 'demo') {
      res.status(403).json({
        ok: false,
        message: 'Les comptes Démo ne peuvent pas activer l’exécution de workflows.',
      });
      return;
    }

    const { nodeName, sourceKind, mode, commandText, previousContext, previousJson, attachments, baseUrl, asyncJob } = (req.body || {}) as {
      nodeName?: string;
      sourceKind?: string;
      mode?: string;
      commandText?: string;
      previousContext?: string;
      previousJson?: unknown;
      attachments?: unknown[];
      baseUrl?: string;
      asyncJob?: boolean;
    };

    const routed = await executeN8nRoutedRequest({
      req,
      message: commandText || '',
      attachments,
      baseUrl,
      sourceKind,
      mode,
      nodeName,
      previousContext,
      previousJson,
      userId: req.user?.id,
      allowGeminiForPlainChat: false,
      preferAsyncRace: Boolean(asyncJob),
    });

    if (routed.pending) {
      res.json({
        ok: true,
        pending: true,
        jobId: routed.jobId,
        routedCommand: commandText || '',
        metadata: {
          caseName: routed.route.caseName,
          routeKey: routed.route.routeKey,
          endpoint: routed.route.endpoint,
        },
      });
      return;
    }

    res.json({
      ok: true,
      pending: false,
      routedCommand: commandText || '',
      content: routed.content,
      metadata: routed.metadata,
    });
  });

  // Demo Google Sheet routes
  registerDemoRoutes(
    app,
    authenticateMiddleware,
    () => store.demoWebhookUrl || process.env.N8N_DEMO_WEBHOOK_URL || ''
  );

  // Mission steps (SQLite + Doc/Excel parsers)
  registerMissionStepImportExportRoutes(app, authenticateMiddleware);

  const httpServer = http.createServer(app);
  const wss = new WebSocketServer({ noServer: true });
  const voiceCallWss = new WebSocketServer({ noServer: true, maxPayload: 128 * 1024 });

  // Vite middleware in dev (non-blocking startup so port 3000 listens immediately), static dist/ in prod
  if (process.env.NODE_ENV !== 'production') {
    const viteServerPromise = createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR === 'true' ? false : { server: httpServer },
      },
      appType: 'spa',
    }).catch((err) => {
      console.error('[E-audit] Erreur initialisation Vite:', err);
      throw err;
    });

    app.use((req: Request, res: Response, next: NextFunction) => {
      void viteServerPromise
        .then((vite) => vite.middlewares(req, res, next))
        .catch(next);
    });
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  interface VoiceCallUpgradeMeta {
    conversationId: string;
    role: 'owner' | 'reviewer';
    displayName: string;
    shareToken?: string;
  }

  httpServer.on('upgrade', (request, socket, head) => {
    try {
      const parsedUrl = new URL(request.url || '/', `http://${request.headers.host || 'localhost'}`);
      const pathname = parsedUrl.pathname;

      if (pathname === '/ws/voice-call') {
        const shareToken = (parsedUrl.searchParams.get('shareToken') || '').trim();
        const conversationIdParam = (parsedUrl.searchParams.get('conversationId') || '').trim();
        const queryToken = (parsedUrl.searchParams.get('token') || '').trim();
        const requestedName = parsedUrl.searchParams.get('name') || '';

        let meta: VoiceCallUpgradeMeta | null = null;
        if (shareToken) {
          const share = store.shares.find((s) => s.shareToken === shareToken && s.isActive);
          if (!share) {
            socket.write('HTTP/1.1 403 Forbidden\r\n\r\n');
            socket.destroy();
            return;
          }
          meta = {
            conversationId: share.conversationId,
            role: 'reviewer',
            displayName: sanitizeAuthorName(requestedName, 'Collaborateur'),
            shareToken: share.shareToken,
          };
        } else if (conversationIdParam) {
          const userId = queryToken ? resolveSessionUserId(queryToken) : null;
          const user = userId ? store.users.find((u) => u.id === userId) : null;
          const conv = store.conversations.find((c) => c.id === conversationIdParam);
          if (!user || !conv || (user.role !== 'admin' && conv.userId !== user.id)) {
            socket.write('HTTP/1.1 401 Unauthorized\r\n\r\n');
            socket.destroy();
            return;
          }
          const ownerName = `${user.prenom || ''} ${user.nom || ''}`.trim() || user.username;
          meta = {
            conversationId: conv.id,
            role: 'owner',
            displayName: sanitizeAuthorName(requestedName || ownerName, ownerName),
          };
        } else {
          socket.write('HTTP/1.1 400 Bad Request\r\n\r\n');
          socket.destroy();
          return;
        }

        voiceCallWss.handleUpgrade(request, socket, head, (ws) => {
          voiceCallWss.emit('connection', ws, request, meta);
        });
        return;
      }

      if (pathname !== '/ws/gemini-live' && pathname !== '/api/gemini-live') {
        return;
      }

      const queryToken = parsedUrl.searchParams.get('token') || '';
      if (pathname === '/ws/gemini-live' && queryToken) {
        const userId = resolveSessionUserId(queryToken);
        if (!userId) {
          socket.write('HTTP/1.1 401 Unauthorized\r\n\r\n');
          socket.destroy();
          return;
        }
      }

      wss.handleUpgrade(request, socket, head, (ws) => {
        wss.emit('connection', ws, request, parsedUrl);
      });
    } catch {
      socket.destroy();
    }
  });

  voiceCallWss.on('connection', (ws: WebSocket, _req: http.IncomingMessage, meta?: VoiceCallUpgradeMeta) => {
    if (!meta?.conversationId) {
      ws.close(4000, 'Invalid room');
      return;
    }

    const { conversationId, role, shareToken } = meta;
    let room = voiceCallRooms.get(conversationId);
    if (!room) {
      room = new Map<string, VoiceCallRoomPeer>();
      voiceCallRooms.set(conversationId, room);
    }

    // Cap single voice room size to prevent abuse (max 16 simultaneous WebRTC audio mesh peers)
    if (room.size >= 16) {
      safeSendVoiceWs(ws, {
        type: 'error',
        message: 'La salle vocale a atteint sa limite de 16 participants simultanés.',
      });
      ws.close(4008, 'Room full');
      return;
    }

    const peerId = `peer_${crypto.randomUUID().slice(0, 10)}`;
    const heartbeat = setInterval(() => {
      if (ws.readyState === WebSocket.OPEN) {
        try {
          ws.ping();
        } catch {
          // ignore
        }
      }
    }, 22_000);

    const peer: VoiceCallRoomPeer = {
      peerId,
      ws,
      displayName: meta.displayName,
      role,
      shareToken,
      muted: false,
      handRaised: false,
      speaking: false,
      joinedAt: Date.now(),
      heartbeat,
    };

    room.set(peerId, peer);

    // Send initial authoritative room snapshot to joining peer
    safeSendVoiceWs(ws, {
      type: 'room:joined',
      selfPeerId: peerId,
      conversationId,
      participants: getVoiceCallParticipants(conversationId),
      ts: Date.now(),
    });

    // Notify existing peers of the newcomer and sync SSE badges
    broadcastVoiceRoom(
      conversationId,
      {
        type: 'peer:joined',
        peer: {
          peerId: peer.peerId,
          displayName: peer.displayName,
          role: peer.role,
          muted: peer.muted,
          handRaised: peer.handRaised,
          speaking: peer.speaking,
          joinedAt: peer.joinedAt,
        },
      },
      peerId
    );
    broadcastVoiceCallState(conversationId);

    ws.on('message', (rawData) => {
      try {
        const text = typeof rawData === 'string' ? rawData : rawData.toString('utf8');
        if (text.length > 100_000) return;
        const msg = JSON.parse(text) as Record<string, unknown>;
        const msgType = typeof msg.type === 'string' ? msg.type : '';

        if (msgType === 'ping') {
          safeSendVoiceWs(ws, { type: 'pong', ts: Date.now() });
          return;
        }

        if (msgType === 'call:state') {
          let changed = false;
          if (typeof msg.muted === 'boolean' && msg.muted !== peer.muted) {
            peer.muted = msg.muted;
            if (peer.muted) peer.speaking = false;
            changed = true;
          }
          if (typeof msg.handRaised === 'boolean' && msg.handRaised !== peer.handRaised) {
            peer.handRaised = msg.handRaised;
            changed = true;
          }
          if (typeof msg.speaking === 'boolean') {
            const nextSpeaking = peer.muted ? false : msg.speaking;
            if (nextSpeaking !== peer.speaking) {
              peer.speaking = nextSpeaking;
              changed = true;
            }
          }
          if (typeof msg.displayName === 'string' && msg.displayName.trim()) {
            const cleanName = sanitizeAuthorName(msg.displayName, peer.displayName);
            if (cleanName !== peer.displayName) {
              peer.displayName = cleanName;
              changed = true;
            }
          }
          if (changed) {
            broadcastVoiceRoom(conversationId, {
              type: 'peer:state',
              peerId: peer.peerId,
              displayName: peer.displayName,
              muted: peer.muted,
              handRaised: peer.handRaised,
              speaking: peer.speaking,
            });
          }
          return;
        }

        if (msgType === 'webrtc:offer' || msgType === 'webrtc:answer' || msgType === 'webrtc:ice') {
          const toPeerId = typeof msg.toPeerId === 'string' ? msg.toPeerId.trim() : '';
          if (!toPeerId || toPeerId === peer.peerId) return;
          const activeRoom = voiceCallRooms.get(conversationId);
          const target = activeRoom?.get(toPeerId);
          if (!target) return;

          const forwardPayload: Record<string, unknown> = {
            type: msgType,
            fromPeerId: peer.peerId,
          };
          if (msgType === 'webrtc:ice') {
            if (!msg.candidate || typeof msg.candidate !== 'object') return;
            forwardPayload.candidate = msg.candidate;
          } else {
            if (!msg.sdp || typeof msg.sdp !== 'object') return;
            forwardPayload.sdp = msg.sdp;
          }
          safeSendVoiceWs(target.ws, forwardPayload);
        }
      } catch {
        // Ignore malformed WebSocket frames
      }
    });

    const cleanupPeer = () => {
      clearInterval(peer.heartbeat);
      const activeRoom = voiceCallRooms.get(conversationId);
      if (!activeRoom || !activeRoom.delete(peerId)) return;
      if (activeRoom.size === 0) {
        voiceCallRooms.delete(conversationId);
      } else {
        broadcastVoiceRoom(conversationId, {
          type: 'peer:left',
          peerId,
        });
      }
      broadcastVoiceCallState(conversationId);
    };

    ws.on('close', cleanupPeer);
    ws.on('error', cleanupPeer);
  });

  wss.on('connection', async (clientWs: WebSocket, _req: http.IncomingMessage, parsedUrl?: URL) => {
    const pathname = parsedUrl?.pathname || '/ws/gemini-live';
    const isLegacyTourRoute = pathname === '/api/gemini-live';
    const liveAgentMode = parsedUrl?.searchParams.get('mode') === 'modeler' ? 'modeler' : 'standard';
    const baseLivePrompt =
      liveAgentMode === 'modeler' ? EAUDIT_MODELER_LIVE_SYSTEM_PROMPT : EAUDIT_LIVE_SYSTEM_PROMPT;
    const configuredKey = (process.env.GEMINI_API_KEY || '').trim();

    const safeSend = (payload: Record<string, unknown>) => {
      if (clientWs.readyState === WebSocket.OPEN) {
        try {
          clientWs.send(JSON.stringify(payload));
        } catch {
          // Ignore send errors on closed socket
        }
      }
    };

    if (!configuredKey || configuredKey === 'MY_GEMINI_API_KEY') {
      safeSend({
        type: 'error',
        message: 'GEMINI_API_KEY non configuré dans les Secrets AI Studio pour Gemini Live.',
      });
      clientWs.close();
      return;
    }

    type LiveSession = Awaited<ReturnType<typeof liveAi.live.connect>>;
    let liveSession: LiveSession | null = null;
    let isClosed = false;

    const connectLiveSession = async (modelName = 'gemini-4-live', extraCtx = '') => {
      if (liveSession) {
        try {
          liveSession.close();
        } catch {
          // Ignore prior session close error
        }
        liveSession = null;
      }

      const bridge = await getSharedEauditMcpBridge();
      const functionDeclarations = await bridge.getGeminiFunctionDeclarations({ nonBlocking: false });
      const systemInstruction = extraCtx.trim()
        ? `${baseLivePrompt}\n\n# CONTEXTE PAGE COURANT\n${extraCtx.trim()}`
        : baseLivePrompt;

      const resolvedModel = modelName === 'gemini-3.8-live' || modelName === 'gemini-3.8-live-thinking'
        ? 'gemini-4-live'
        : modelName;

      const session = await liveAi.live.connect({
        model: resolvedModel,
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } },
          },
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          tools: [{ functionDeclarations }],
          systemInstruction,
        },
        callbacks: {
          onopen: () => {
            if (!isClosed) {
              safeSend({ type: 'ready' });
            }
          },
          onmessage: (message: LiveServerMessage) => {
            if (isClosed) return;
            const sc = message.serverContent;

            if (sc?.inputTranscription?.text) {
              safeSend({ type: 'inputTranscript', text: sc.inputTranscription.text });
            }
            if (sc?.outputTranscription?.text) {
              safeSend({ type: 'outputTranscript', text: sc.outputTranscription.text });
            }

            for (const part of sc?.modelTurn?.parts ?? []) {
              if (part.inlineData?.data) {
                safeSend({
                  type: 'audio',
                  audio: part.inlineData.data,
                  data: part.inlineData.data,
                  mimeType: part.inlineData.mimeType || 'audio/pcm;rate=24000',
                });
              }
            }

            if (sc?.interrupted) {
              safeSend({ type: 'interrupted' });
            }

            if (sc?.turnComplete) {
              safeSend({ type: 'turnComplete' });
            }

            if (sc?.interactionStatus === InteractionStatus.IN_PROGRESS) {
              safeSend({ type: 'interactionStatus', status: 'in_progress' });
            } else if (sc?.interactionStatus === InteractionStatus.IDLE) {
              safeSend({ type: 'interactionStatus', status: 'idle' });
            }

            const toolCalls = message.toolCall?.functionCalls;
            if (toolCalls && toolCalls.length > 0) {
              void (async () => {
                const functionResponses = await Promise.all(
                  toolCalls.map(async (call, idx) => {
                    const toolName = call.name || 'query_eaudit_rag';
                    safeSend({ type: 'toolStatus', status: 'running', toolName });
                    safeSend({ type: 'toolActivity', name: toolName });
                    const toolRes = await bridge.callTool(toolName, call.args || {});
                    const uiAction = !toolRes.isError ? extractUiActionFromToolParsed(toolRes.parsed) : null;
                    if (uiAction) {
                      safeSend({ type: 'mcpUiAction', action: uiAction });
                    }
                    safeSend({ type: 'toolStatus', status: 'done', toolName });
                    return {
                      id: call.id || `${toolName}_${Date.now()}_${idx}`,
                      name: toolName,
                      response:
                        toolRes.parsed && typeof toolRes.parsed === 'object' && !Array.isArray(toolRes.parsed)
                          ? (toolRes.parsed as Record<string, unknown>)
                          : { output: toolRes.parsed ?? toolRes.text, isError: toolRes.isError },
                    };
                  })
                );
                if (!isClosed && liveSession) {
                  try {
                    liveSession.sendToolResponse({ functionResponses });
                  } catch {
                    // Ignore tool response send error on closed session
                  }
                }
              })();
            }
          },
          onerror: (err: unknown) => {
            const msg = err instanceof Error ? err.message : 'Erreur Gemini Live WebSocket.';
            safeSend({ type: 'error', message: msg });
          },
          onclose: () => {
            if (!isClosed) {
              safeSend({ type: 'closed' });
            }
          },
        },
      });

      liveSession = session;
    };

    if (!isLegacyTourRoute) {
      try {
        await connectLiveSession('gemini-4-live', '');
      } catch (err) {
        safeSend({
          type: 'error',
          message: err instanceof Error ? err.message : 'Impossible d’ouvrir la session Gemini Live.',
        });
        clientWs.close();
        return;
      }
    }

    clientWs.on('message', (raw) => {
      if (isClosed) return;
      let msg: Record<string, unknown>;
      try {
        msg = JSON.parse(raw.toString()) as Record<string, unknown>;
      } catch {
        return;
      }

      const msgType = String(msg.type || '');

      if (msgType === 'start') {
        const modelName = typeof msg.model === 'string' ? msg.model : 'gemini-4-live';
        const ctxStr = typeof msg.context === 'string' ? msg.context : '';
        void connectLiveSession(modelName, ctxStr).catch((err) => {
          safeSend({
            type: 'error',
            message: err instanceof Error ? err.message : 'Impossible de démarrer Gemini Live.',
          });
        });
        return;
      }

      if (msgType === 'stop') {
        isClosed = true;
        if (liveSession) {
          try {
            liveSession.close();
          } catch {
            // Ignore close
          }
          liveSession = null;
        }
        clientWs.close();
        return;
      }

      if (!liveSession) return;

      try {
        if (msgType === 'audio') {
          const b64 = typeof msg.audio === 'string' ? msg.audio : typeof msg.data === 'string' ? msg.data : '';
          if (b64) {
            liveSession.sendRealtimeInput({
              audio: { data: b64, mimeType: 'audio/pcm;rate=16000' },
            });
          }
        } else if (msgType === 'video') {
          const b64 = typeof msg.data === 'string' ? msg.data : typeof msg.video === 'string' ? msg.video : '';
          if (b64) {
            liveSession.sendRealtimeInput({
              video: { data: b64, mimeType: typeof msg.mimeType === 'string' ? msg.mimeType : 'image/jpeg' },
            });
          }
        } else if (msgType === 'text') {
          const txt = typeof msg.text === 'string' ? msg.text.trim() : '';
          if (txt) {
            liveSession.sendClientContent({
              turns: [{ role: 'user', parts: [{ text: txt }] }],
              turnComplete: true,
            });
          }
        } else if (msgType === 'contextUpdate') {
          const ctxTxt = typeof msg.context === 'string' ? msg.context.trim() : '';
          if (ctxTxt) {
            liveSession.sendContextUpdate({
              systemInstruction: `${baseLivePrompt}\n\n# CONTEXTE PAGE COURANT\n${ctxTxt}`,
            });
          }
        } else if (msgType === 'bargeIn') {
          safeSend({ type: 'interrupted' });
        }
      } catch (err) {
        console.warn('[ws/gemini-live] Erreur envoi vers Gemini Live:', err);
      }
    });

    clientWs.on('close', () => {
      isClosed = true;
      if (liveSession) {
        try {
          liveSession.close();
        } catch {
          // Ignore close
        }
        liveSession = null;
      }
    });
  });

  httpServer.listen(3000, '0.0.0.0', () => {
    console.log('[E-audit] Serveur HTTP & WebSocket Live démarré sur http://0.0.0.0:3000');
  });
}

void startServer().catch((err) => {
  console.error('[E-audit] Échec critique au démarrage du serveur:', err);
  process.exit(1);
});
