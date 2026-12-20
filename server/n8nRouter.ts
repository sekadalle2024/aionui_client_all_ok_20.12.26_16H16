import crypto from 'node:crypto';
import type { Request } from 'express';
import { claraPapierTravailService } from '../src/client/services/claraPapierTravailService';
import type { MissionStepDocBlock, MissionStepDocumentData } from '../src/client/types/missionStepDocument';
import type { DesignModelingPresetId, N8nDesignBlock, TableHeaderCell } from '../src/client/types/tableDesign';
import { applyDesignBlocksToTable, parseDesignObjectToBlocks } from '../src/client/utils/n8nDesignModeling';
import {
  buildDefaultMissionStepReportDocument,
  syncDocumentWithTables,
} from '../src/client/utils/missionStepDocumentModel';
import {
  normalizeWorkflowBaseTables,
  renderParsedTableToChatHtml,
  type ParsedBaseTable,
} from '../src/client/utils/missionStepsFormatData';
import {
  applyDesignModelingToTable,
  applyDesignModelingToTables,
  hasActiveDesignModeling,
  stripDesignModelingFromTables,
} from '../src/client/utils/tableDesignModeling';
import {
  buildN8nDocumentPayload,
  ensureProcessedAttachments,
  formatDataForN8nStructured,
} from './claraAttachmentService';

export interface N8nRouteResolution {
  endpoint: string;
  caseName: string;
  routeKey: string;
  isSentinel: boolean;
}

export interface NormalizedN8nResult {
  content: string;
  metadata: Record<string, unknown>;
}

export interface Case52SectionOutput {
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
  commandText?: string;
  nature?: string;
}

export const SENTINEL_DATABASE = '__INTERNAL__DATABASE__';
export const SENTINEL_NOTIFICATION = '__INTERNAL__NOTIFICATION__';
export const SENTINEL_LEAD_BALANCE = '__INTERNAL__LEAD_BALANCE__';
export const SENTINEL_ETAT_FIN = '__INTERNAL__ETAT_FIN__';
export const SENTINEL_TEMPLATE_TABLE = '__INTERNAL__TEMPLATE_TABLE__';
export const SENTINEL_EDITEUR = '__INTERNAL__EDITEUR__';
export const SENTINEL_DATA_ANALYST = '__INTERNAL__DATA_ANALYST__';

export const N8N_BASE_URL = 'https://amandapie.app.n8n.cloud';
export const CASE52_ENDPOINT = 'https://amandapie.app.n8n.cloud/webhook/architecture_conception_design';
export const CASE53_ENDPOINT = 'https://amandapie.app.n8n.cloud/webhook/bdb53066-5491-4b10-8901-2b74169b8f4a';
export const CASE54_ENDPOINT = 'https://amandapie.app.n8n.cloud/webhook/modelisation_design';
export const CASE55_ENDPOINT = 'https://amandapie.app.n8n.cloud/webhook/re_modelisation_design';
export const CASE56_ENDPOINT = 'https://amandapie.app.n8n.cloud/webhook/modele_document';
export const CASE57_ENDPOINT = 'https://amandapie.app.n8n.cloud/webhook/modele_excel';
export const CASE58_ENDPOINT = 'https://amandapie.app.n8n.cloud/webhook/Modele_integrale';
export const CASE59_ENDPOINT = 'https://amandapie.app.n8n.cloud/webhook/modele_template_client';
export const CASE60_ENDPOINT = 'https://amandapie.app.n8n.cloud/webhook/modele_workflow_de_etapes_de_mission';
export const CASE61_ENDPOINT = 'https://amandapie.app.n8n.cloud/webhook/modele_automatiseur_de_commandes';
export const CASE62_ENDPOINT = 'https://amandapie.app.n8n.cloud/webhook/rapport_provisoire';
export const CASE63_ENDPOINT = 'https://amandapie.app.n8n.cloud/webhook/rapport_final';
export const CASE64_ENDPOINT = 'https://amandapie.app.n8n.cloud/webhook/rapport_cac';
export const DEFAULT_N8N_ENDPOINT = 'https://amandapie.app.n8n.cloud/webhook/template';

const MULTI_DELIVERABLE_ACCORDION_CASES = new Set([
  'Case 54',
  'Case 55',
  'Case 56',
  'Case 57',
  'Case 58',
  'Case 59',
  'Case 60',
  'Case 61',
  'Case 62',
  'Case 63',
  'Case 64',
]);

const CASE_ACCORDION_TITLES: Record<string, string> = {
  'Case 54': 'Modélisation design',
  'Case 55': 'Re-Modélisation design',
  'Case 56': 'Modèle document',
  'Case 57': 'Modèle Excel',
  'Case 58': 'Modèle intégral',
  'Case 59': 'Modèle template client',
  'Case 60': 'Modèle Workflow des étapes de mission',
  'Case 61': 'Modèle automatiseur de commandes',
  'Case 62': 'Rapport provisoire',
  'Case 63': 'Rapport final',
  'Case 64': 'Rapport CAC',
};

function isCase54To61(route?: N8nRouteResolution): boolean {
  return Boolean(route?.caseName && MULTI_DELIVERABLE_ACCORDION_CASES.has(route.caseName));
}

export const SERVER_UNAVAILABLE_NOTIFICATION_TABLE =
  "| Notification |\n|---|\n| Serveur indisponible. Merci de contacter l'éditeur |";

export const N8N_WAIT_TIMEOUT_MS = 10 * 60 * 1000;
export const N8N_SYNC_RACE_WINDOW_MS = 25 * 1000;
export const N8N_ASYNC_POLL_INTERVAL_MS = 3000;
export const N8N_POLL_HTTP_TIMEOUT_MS = 15000;

export function resolveN8nTimeoutMs(raw?: string): number {
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed <= 0) return N8N_WAIT_TIMEOUT_MS;
  return Math.min(Math.max(Math.round(parsed), 30_000), 3_600_000);
}

/**
 * Switch-router Claraverse / E-audit (Cases 1 a 64).
 * Identique a ClaraApiService.getN8nEndpointWithInfo + Case 52 + Case 53 + Cases 54 a 64.
 */
export function resolveN8nRoute(
  userMessage: string,
  options?: { sourceKind?: string }
): N8nRouteResolution {
  const msg = String(userMessage || '');
  const lower = msg.toLowerCase();
  const lowerNoAccent = lower.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  let routeKey: string;
  let caseName: string;

  const isSuiviRecosCommand =
    lowerNoAccent.includes('suivi_recos') ||
    lowerNoAccent.includes('suivi des recos') ||
    /\[command\]\s*=\s*\/table\s+suivi/i.test(lowerNoAccent) ||
    /\[node\]\s*=\s*rapport\s*final/i.test(lowerNoAccent);

  const etapeFieldMatch = lowerNoAccent.match(/\[etape de mission\]\s*[:=]\s*([^\n]+)/);
  const etapeFieldVal = etapeFieldMatch ? etapeFieldMatch[1].trim() : '';
  const commandFieldMatch = lowerNoAccent.match(/\[command\]\s*[:=]\s*([^\n]+)/);
  const commandFieldVal = commandFieldMatch ? commandFieldMatch[1].trim() : '';
  const hasNatureEtapeField = lowerNoAccent.includes('[nature de [etape de mission]]');

  const isCase63RapportFinal =
    !isSuiviRecosCommand &&
    (/^\/?table\s+rapport[\s_]*final\b/i.test(commandFieldVal) ||
      /^rapport[\s_]*final\b(?!\s*n-1)/i.test(etapeFieldVal) ||
      (!hasNatureEtapeField && lowerNoAccent.includes('rapport final')));

  const isCase62RapportProvisoire =
    !/\[node\]\s*=\s*rapport\s*provisoire/i.test(lowerNoAccent) &&
    (/^\/?table\s+rapport[\s_]*provisoire\b/i.test(commandFieldVal) ||
      /^rapport[\s_]*provisoire\b(?!\s*n-1)/i.test(etapeFieldVal) ||
      (!hasNatureEtapeField && lowerNoAccent.includes('rapport provisoire')));

  const isCase64RapportCac =
    /^\/?table\s+rapport[\s_]*cac\b/i.test(commandFieldVal) ||
    /^rapport[\s_]*cac\b(?!\s*n-1)/i.test(etapeFieldVal) ||
    (!hasNatureEtapeField && lowerNoAccent.includes('rapport cac'));

  // PRIORITE 0 : Case 53, Modes assistants (Methodo / Guide / Database), Cases 54-64, puis Case 52
  if (
    lower.includes('workflow command builder') ||
    options?.sourceKind === 'workflow_command_builder'
  ) {
    routeKey = 'workflow_command_builder';
    caseName = 'Case 53';
  } else if (msg.includes('Methodo audit') || msg.includes('Methodologie audit')) {
    routeKey = 'methodo_audit';
    caseName = 'Case 28';
  } else if (msg.includes('Methodo revision') || msg.includes('Methodologie revision')) {
    routeKey = 'methodo_revision';
    caseName = 'Case 33';
  } else if (lowerNoAccent.includes('guide des commandes')) {
    routeKey = 'guide_des_commandes';
    caseName = 'Case 29';
  } else if (/\[router\]\s*=\s*database/i.test(lowerNoAccent)) {
    routeKey = 'database_endpoint';
    caseName = 'Case 10';
  } else if (lowerNoAccent.includes('modele automatiseur de commandes')) {
    routeKey = 'modele_automatiseur_de_commandes';
    caseName = 'Case 61';
  } else if (
    lowerNoAccent.includes('modele workflow de etapes de mission') ||
    lowerNoAccent.includes('workflow de etapes de mission')
  ) {
    routeKey = 'modele_workflow_de_etapes_de_mission';
    caseName = 'Case 60';
  } else if (lowerNoAccent.includes('modele template client')) {
    routeKey = 'modele_template_client';
    caseName = 'Case 59';
  } else if (
    lowerNoAccent.includes('modele integrale') ||
    lowerNoAccent.includes('modele integral')
  ) {
    routeKey = 'modele_integrale';
    caseName = 'Case 58';
  } else if (lowerNoAccent.includes('modele excel')) {
    routeKey = 'modele_excel';
    caseName = 'Case 57';
  } else if (lowerNoAccent.includes('re-modelisation design')) {
    routeKey = 're_modelisation_design';
    caseName = 'Case 55';
  } else if (lowerNoAccent.includes('modelisation design')) {
    routeKey = 'modelisation_design';
    caseName = 'Case 54';
  } else if (isCase63RapportFinal) {
    routeKey = 'rapport_final';
    caseName = 'Case 63';
  } else if (isCase62RapportProvisoire) {
    routeKey = 'rapport_provisoire';
    caseName = 'Case 62';
  } else if (isCase64RapportCac) {
    routeKey = 'rapport_cac';
    caseName = 'Case 64';
  } else if (lowerNoAccent.includes('modele document')) {
    routeKey = 'modele_document';
    caseName = 'Case 56';
  } else if (lower.includes('[nature de [etape de mission]]')) {
    routeKey = 'architecture_conception_design';
    caseName = 'Case 52';
  }
  // Cases 11-13: CIA (Cours, QCM, Synthese)
  else if (
    (msg.includes('CIA') || msg.includes('cia') || msg.includes('Cia')) &&
    (msg.includes('Cours') || msg.includes('COURS') || msg.includes('cours'))
  ) {
    routeKey = 'cia_cours';
    caseName = 'Case 11';
  } else if (
    (msg.includes('CIA') || msg.includes('cia') || msg.includes('Cia')) &&
    (msg.includes('Qcm') || msg.includes('QCM') || msg.includes('Question'))
  ) {
    routeKey = 'cia_qcm';
    caseName = 'Case 12';
  } else if (
    (msg.includes('CIA') || msg.includes('cia') || msg.includes('Cia')) &&
    (msg.includes('Synthèse') ||
      msg.includes('Synthese') ||
      msg.includes('synthèse') ||
      msg.includes('synthese'))
  ) {
    routeKey = 'cia_synthese';
    caseName = 'Case 13';
  }
  // Cases 28-34: Methodologies, Guides, Heatmap
  else if (msg.includes('Methodo audit') || msg.includes('Methodologie audit')) {
    routeKey = 'methodo_audit';
    caseName = 'Case 28';
  } else if (msg.includes('Methodo revision') || msg.includes('Methodologie revision')) {
    routeKey = 'methodo_revision';
    caseName = 'Case 33';
  } else if (msg.includes('Guide des commandes') || msg.includes('guide des commandes')) {
    routeKey = 'guide_des_commandes';
    caseName = 'Case 29';
  } else if (msg.includes('Guide intelligent') || msg.includes('guide intelligent')) {
    routeKey = 'guide_intelligent';
    caseName = 'Case 30';
  } else if (msg.includes('Guide menu contextuel')) {
    routeKey = 'guide_menu_contextuel';
    caseName = 'Case 31';
  } else if (msg.includes('Guide produit')) {
    routeKey = 'guide_produit';
    caseName = 'Case 32';
  } else if (msg.includes('Heatmap') || msg.includes('heatmap')) {
    routeKey = 'heatmap_risque';
    caseName = 'Case 34';
  }
  // Cases 23, 25-27: Recommandations et Rapports
  else if (msg.includes('Recos contrôle interne comptable')) {
    routeKey = 'recos_controle_interne';
    caseName = 'Case 25';
  } else if (msg.includes('Recos revision des comptes')) {
    routeKey = 'recos_revision_comptes';
    caseName = 'Case 26';
  } else if (msg.includes('Recos_revision')) {
    routeKey = 'recos_revision';
    caseName = 'Case 23';
  } else if (msg.includes('Rapport de synthèse CAC')) {
    routeKey = 'rapport_synthese_cac';
    caseName = 'Case 27';
  }
  // Cases 16-22, 24: Implementation, Programmes, Etats
  else if (msg.includes('Implementation_modelisation')) {
    routeKey = 'implementation_modelisation';
    caseName = 'Case 16';
  } else if (msg.includes('Implementation_programme_controle')) {
    routeKey = 'implementation_programme_controle';
    caseName = 'Case 17';
  } else if (msg.includes('Implementation_cartographie')) {
    routeKey = 'implementation_cartographie';
    caseName = 'Case 18';
  } else if (msg.includes('Programme_controle_comptes')) {
    routeKey = 'programme_controle_comptes';
    caseName = 'Case 19';
  } else if (msg.includes('Revue manager')) {
    routeKey = 'revue_manager';
    caseName = 'Case 20';
  } else if (msg.includes('Lead_balance')) {
    routeKey = 'lead_balance';
    caseName = 'Case 21';
  } else if (msg.includes('Règles et méthodes comptables')) {
    routeKey = 'regles_comptables';
    caseName = 'Case 22';
  } else if (msg.includes('Etat fin')) {
    routeKey = 'etat_fin';
    caseName = 'Case 24';
  }
  // Case 44-50
  else if (msg.includes('Editeur') || msg.includes('editeur')) {
    routeKey = 'editeur';
    caseName = 'Case 44';
  } else if (msg.includes('Leadsheet')) {
    routeKey = 'leadsheet';
    caseName = 'Case 45';
  } else if (msg.includes('Revue analytique')) {
    routeKey = 'revue_analytique';
    caseName = 'Case 46';
  } else if (msg.includes('Plan_audit')) {
    routeKey = 'plan_audit';
    caseName = 'Case 48';
  } else if (
    msg.includes('Programme de travail') ||
    msg.includes('/Programme de travail') ||
    msg.includes('programme de travail')
  ) {
    routeKey = 'programme_travail';
    caseName = 'Case 49';
  } else if (msg.includes('Data analyst') || msg.includes('Data Analyst')) {
    routeKey = 'data_analyst_aleatoire_simple';
    caseName = 'Case 50';
  }
  // Cases 35-43: Templates de tables
  else if (msg.includes('Template_table_unicolonne')) {
    routeKey = 'template_table_unicolonne';
    caseName = 'Case 35';
  } else if (msg.includes('Template_table_simple')) {
    routeKey = 'template_table_simple';
    caseName = 'Case 36';
  } else if (msg.includes('Template_table_etape_de_mission')) {
    routeKey = 'template_table_etape_de_mission';
    caseName = 'Case 37';
  } else if (msg.includes('Template_table_feuille_couverture_test_audit')) {
    routeKey = 'template_table_feuille_couverture_test_audit';
    caseName = 'Case 38';
  } else if (msg.includes('Template_table_frap')) {
    routeKey = 'template_table_frap';
    caseName = 'Case 39';
  } else if (msg.includes('Template_table_synthèses_frap')) {
    routeKey = 'template_table_syntheses_frap';
    caseName = 'Case 40';
  } else if (msg.includes('Template_table_rapport_provisoire')) {
    routeKey = 'template_table_rapport_provisoire';
    caseName = 'Case 41';
  } else if (msg.includes('Template_table_rapport_final')) {
    routeKey = 'template_table_rapport_final';
    caseName = 'Case 42';
  } else if (msg.includes('Template_table_suivi_recos')) {
    routeKey = 'template_table_suivi_recos';
    caseName = 'Case 43';
  }
  // Cases 2-10
  else if (msg.includes('Design')) {
    routeKey = 'design';
    caseName = 'Case 2';
  } else if (msg.includes('n8n_doc')) {
    routeKey = 'n8n_doc';
    caseName = 'Case 3';
  } else if (msg.includes('Htlm_processor')) {
    routeKey = 'htlm_processor';
    caseName = 'Case 4';
  } else if (msg.includes('Algorithme')) {
    routeKey = 'algorithme';
    caseName = 'Case 6';
  } else if (msg.includes('Visualisation')) {
    routeKey = 'visualisation';
    caseName = 'Case 7';
  } else if (msg.includes('Document')) {
    routeKey = 'document';
    caseName = 'Case 9';
  } else if (msg.includes('Database')) {
    routeKey = 'database_endpoint';
    caseName = 'Case 10';
  }
  // Priorite 2 : Case 8 vs Case 1
  else if (!msg.includes('Command') && !msg.includes('command') && !msg.includes('/')) {
    routeKey = 'notification';
    caseName = 'Case 8';
  } else {
    routeKey = 'default';
    caseName = 'Case 1';
  }

  const endpoint = resolveEndpointFromRouteKey(routeKey);
  const isSentinel = endpoint.startsWith('__INTERNAL__');
  return { endpoint, caseName, routeKey, isSentinel };
}

export function resolveEndpointFromRouteKey(routeKey: string): string {
  switch (routeKey) {
    case 'workflow_command_builder':
      return CASE53_ENDPOINT;
    case 'architecture_conception_design':
      return CASE52_ENDPOINT;
    case 'modelisation_design':
      return CASE54_ENDPOINT;
    case 're_modelisation_design':
      return CASE55_ENDPOINT;
    case 'modele_document':
      return CASE56_ENDPOINT;
    case 'modele_excel':
      return CASE57_ENDPOINT;
    case 'modele_integrale':
      return CASE58_ENDPOINT;
    case 'modele_template_client':
      return CASE59_ENDPOINT;
    case 'modele_workflow_de_etapes_de_mission':
      return CASE60_ENDPOINT;
    case 'modele_automatiseur_de_commandes':
      return CASE61_ENDPOINT;
    case 'rapport_provisoire':
      return CASE62_ENDPOINT;
    case 'rapport_final':
      return CASE63_ENDPOINT;
    case 'rapport_cac':
      return CASE64_ENDPOINT;
    case 'design':
      return 'https://amandapie.app.n8n.cloud/webhook/integration_windows';
    case 'n8n_doc':
      return 'https://amandapie.app.n8n.cloud/webhook/n8n_doc';
    case 'htlm_processor':
      return 'https://amandapie.app.n8n.cloud/webhook/htlm_processor';
    case 'database_endpoint':
      return 'https://amandapie.app.n8n.cloud/webhook/integration_database';
    case 'cia_cours':
      return 'https://amandapie.app.n8n.cloud/webhook/cia_cours_gemini';
    case 'cia_qcm':
      return 'https://amandapie.app.n8n.cloud/webhook/qcm_cia_gemini';
    case 'cia_synthese':
      return 'https://amandapie.app.n8n.cloud/webhook/synthese_cia_gemini';
    case 'algorithme':
      return 'https://amandapie.app.n8n.cloud/webhook/algorithme';
    case 'visualisation':
      return 'https://amandapie.app.n8n.cloud/webhook/visualisation';
    case 'notification':
      return SENTINEL_NOTIFICATION;
    case 'document':
      return 'https://amandapie.app.n8n.cloud/webhook/integration_document';
    case 'implementation_modelisation':
      return 'https://amandapie.app.n8n.cloud/webhook/implementation_modelisation';
    case 'implementation_programme_controle':
      return 'https://amandapie.app.n8n.cloud/webhook/implementation_programme_controle';
    case 'implementation_cartographie':
      return 'https://amandapie.app.n8n.cloud/webhook/implementation_cartographie';
    case 'programme_controle_comptes':
      return 'https://amandapie.app.n8n.cloud/webhook/programme_controle_comptes';
    case 'revue_manager':
      return 'https://amandapie.app.n8n.cloud/webhook/revue_manager';
    case 'lead_balance':
      return SENTINEL_LEAD_BALANCE;
    case 'regles_comptables':
      return 'https://amandapie.app.n8n.cloud/webhook/regles_comptables';
    case 'recos_revision':
      return 'https://amandapie.app.n8n.cloud/webhook/recos_revision';
    case 'etat_fin':
      return SENTINEL_ETAT_FIN;
    case 'editeur':
      return SENTINEL_EDITEUR;
    case 'leadsheet':
      return 'https://amandapie.app.n8n.cloud/webhook/leadsheet';
    case 'revue_analytique':
      return 'https://amandapie.app.n8n.cloud/webhook/revue_analytique';
    case 'plan_audit':
      return 'https://amandapie.app.n8n.cloud/webhook/plan_audit';
    case 'programme_travail':
      return 'https://amandapie.app.n8n.cloud/webhook/template';
    case 'data_analyst_aleatoire_simple':
      return SENTINEL_DATA_ANALYST;
    case 'recos_controle_interne':
      return 'https://amandapie.app.n8n.cloud/webhook/recos_contrôle_interne_comptable';
    case 'recos_revision_comptes':
      return 'https://amandapie.app.n8n.cloud/webhook/recos_revision_compte';
    case 'rapport_synthese_cac':
      return 'https://amandapie.app.n8n.cloud/webhook/rapport_synthese_cac';
    case 'methodo_audit':
      return 'https://amandapie.app.n8n.cloud/webhook/methodo_audit';
    case 'guide_des_commandes':
      return 'https://amandapie.app.n8n.cloud/webhook/guide_des_commandes';
    case 'guide_intelligent':
      return 'https://amandapie.app.n8n.cloud/webhook/guide_intelligent';
    case 'guide_menu_contextuel':
      return 'https://amandapie.app.n8n.cloud/webhook/guide_menu_contextuel';
    case 'guide_produit':
      return 'https://amandapie.app.n8n.cloud/webhook/guide_produit';
    case 'methodo_revision':
      return 'https://amandapie.app.n8n.cloud/webhook/methodo_revision';
    case 'heatmap_risque':
      return 'https://amandapie.app.n8n.cloud/webhook/heatmap_risque';
    case 'template_table_unicolonne':
    case 'template_table_simple':
    case 'template_table_etape_de_mission':
    case 'template_table_feuille_couverture_test_audit':
    case 'template_table_frap':
    case 'template_table_syntheses_frap':
    case 'template_table_rapport_provisoire':
    case 'template_table_rapport_final':
    case 'template_table_suivi_recos':
      return SENTINEL_TEMPLATE_TABLE;
    case 'default':
    default:
      return DEFAULT_N8N_ENDPOINT;
  }
}

export function resolveLocalSentinelResult(
  route: N8nRouteResolution,
  userMessage: string
): NormalizedN8nResult | null {
  switch (route.endpoint) {
    case SENTINEL_DATABASE:
      return {
        content:
          '| Database |\n' +
          '|----------|\n' +
          '| [Ouvrir le formulaire Database](https://amandapie.app.n8n.cloud/webhook/database) |',
        metadata: {
          model: 'local',
          format: 'markdown',
          caseName: route.caseName,
          routeKey: route.routeKey,
        },
      };

    case SENTINEL_NOTIFICATION:
      return {
        content:
          '| Notification |\n' +
          '|--------------|\n' +
          '| Merci d\u2019ex\u00e9cuter les commandes pr\u00e9vues dans le \u00ab\u00a0Bouton d\u00e9marrer\u00a0\u00bb ou le Guide utilisateur. Le cas \u00e9ch\u00e9ant, se r\u00e9f\u00e9rer \u00e0 l\u2019\u00e9diteur de la suite E-audit. |',
        metadata: {
          model: 'local',
          format: 'markdown',
          caseName: route.caseName,
          routeKey: route.routeKey,
        },
      };

    case SENTINEL_LEAD_BALANCE:
      return {
        content:
          '| Lead_balance |\n' +
          '|-------------|\n' +
          '| 📂 Sélectionnez votre fichier Excel... |',
        metadata: {
          model: 'local',
          format: 'local_lead_balance',
          caseName: route.caseName,
          routeKey: route.routeKey,
        },
      };

    case SENTINEL_ETAT_FIN:
      return {
        content:
          '| Etat_fin |\n' +
          '|----------|\n' +
          '| 📂 Sélectionnez votre fichier Balance Excel... |',
        metadata: {
          model: 'local',
          format: 'local_etat_fin',
          caseName: route.caseName,
          routeKey: route.routeKey,
        },
      };

    case SENTINEL_EDITEUR:
      return {
        content: '| Editeur |\n|----------|\n| editeur |',
        metadata: {
          model: 'local',
          format: 'markdown',
          caseName: route.caseName,
          routeKey: route.routeKey,
        },
      };

    case SENTINEL_DATA_ANALYST: {
      const msg = userMessage;
      let method = 'random';
      let methodLabel = 'Aléatoire simple';
      let emoji = '🎲';

      if (/syst[eé]matique/i.test(msg)) {
        method = 'systematic';
        methodLabel = 'Systématique';
        emoji = '📏';
      } else if (/mon[eé]taire|\bmus\b/i.test(msg)) {
        method = 'monetary';
        methodLabel = 'Monétaire (MUS)';
        emoji = '💰';
      } else if (/stratif/i.test(msg)) {
        method = 'stratified';
        methodLabel = 'Stratifié';
        emoji = '📊';
      } else if (/enregistrement(?:s)?\s+fixe/i.test(msg)) {
        method = 'fixed';
        methodLabel = 'Enregistrements fixes';
        emoji = '📌';
      } else if (/avec\s+remise/i.test(msg)) {
        method = 'with_replacement';
        methodLabel = 'Avec remise';
        emoji = '🔄';
      } else if (/calculer\s+taille/i.test(msg)) {
        method = 'calculate-size';
        methodLabel = 'Calculer taille échantillon';
        emoji = '📐';
      }

      const nbMatch = msg.match(/\[Nb lignes\]\s*=\s*(\d+)/i) || msg.match(/Nb lignes\s*[=:]\s*(\d+)/i);
      const sampleSize = nbMatch ? Number.parseInt(nbMatch[1], 10) : null;
      const colMatch =
        msg.match(/\[Colonne cible\]\s*=\s*([^\[\n]+)/i) || msg.match(/Colonne cible\s*[=:]\s*([^\[\n]+)/i);
      const monetaryColumn = colMatch ? colMatch[1].trim() : null;
      const intMatch = msg.match(/\[Intervalle\]\s*=\s*(\d+)/i) || msg.match(/Intervalle\s*[=:]\s*(\d+)/i);
      const interval = intMatch ? Number.parseInt(intMatch[1], 10) : null;
      const fixMatch =
        msg.match(/\[Enregistrements fixes\]\s*=\s*\[([^\]]+)\]/i) ||
        msg.match(/Enregistrements fixes\s*[=:]\s*\[([^\]]+)\]/i);
      const fixedRecords = fixMatch
        ? fixMatch[1]
            .split(',')
            .map((s) => Number.parseInt(s.trim(), 10))
            .filter((n) => !Number.isNaN(n))
        : null;

      let paramsText = '';
      if (method === 'systematic' && interval) paramsText += ` · Intervalle: ${interval}`;
      if (sampleSize) paramsText += ` · ${sampleSize} lignes`;
      if (monetaryColumn) paramsText += ` · Colonne: ${monetaryColumn}`;
      if (method === 'fixed' && fixedRecords) paramsText += ` · Indices: [${fixedRecords.join(', ')}]`;

      return {
        content:
          '| Data analyst |\n' +
          '|--------------|\n' +
          `| ${emoji} ${methodLabel}${paramsText} · 📂 Sélectionnez votre fichier Excel... |`,
        metadata: {
          model: 'local',
          format: 'local_data_analyst',
          caseName: route.caseName,
          routeKey: route.routeKey,
          method,
          sampleSize,
          interval,
          fixedRecords,
          monetaryColumn,
        },
      };
    }

    case SENTINEL_TEMPLATE_TABLE: {
      const content = generateTemplateTableMarkdown(route.routeKey);
      return {
        content,
        metadata: {
          model: 'local',
          format: 'markdown',
          caseName: route.caseName,
          routeKey: route.routeKey,
        },
      };
    }

    default:
      return null;
  }
}

function generateTemplateTableMarkdown(routeKey: string): string {
  const templates: Record<string, unknown> = {
    template_table_unicolonne: {
      'Etape mission - Flowise': [{ 'table 1': [{ Table_unicolonne: '' }] }],
    },
    template_table_simple: {
      'Etape mission - audit': [
        {
          'table 1': Array.from({ length: 10 }, (_, i) => ({
            No: i + 1,
            'Colonne A': '',
            'Colonne B': '',
            'Colonne C': '',
            'Colonne D': '',
            'Colonne E': '',
          })),
        },
      ],
    },
    template_table_etape_de_mission: {
      'Etape mission - preparation': [
        {
          'table 1': {
            'Etape de mission': '',
            Norme: ' ',
            Méthode: '',
            Reference: 'Etape-001',
          },
        },
        {
          'table 2': Array.from({ length: 10 }, (_, i) => ({
            No: i + 1,
            'Colonne A': '',
            'Colonne B': '',
            'Colonne C': '',
            'Colonne D': '',
            'Colonne E': '',
          })),
        },
      ],
    },
    template_table_feuille_couverture_test_audit: {
      'Etape mission - Feuille couverture': [
        {
          'table 1': {
            'Etape de mission': 'Feuille couverture',
            Norme: ' ',
            Méthode: '',
            Reference: 'Feuille couverture-001',
          },
        },
        { 'table 2': { OBJECTIFS: '' } },
        { 'table 3': { '1': '', '2': ' ', '3': '', '4': '' } },
        { 'table 4': { 'Résultats des tests': '' } },
        {
          'table 5': Array.from({ length: 10 }, () => ({
            No: '',
            'domaines ': '',
            Transaction: '',
            'Solde Théorique ': '',
            'Solde Physique ': '',
            Ecart: '',
            Assertion: '',
            CTR1: '',
            'CTR 2': '',
            'CTR 3': '',
            Description: '',
            Conclusion: '',
          })),
        },
      ],
    },
    template_table_frap: {
      'Etape mission - Frap': [
        {
          'table 1': {
            'Etape de mission': 'Frap',
            Norme: '14.3 Évaluation des constats',
            Méthode: "Méthode des constats d'audit par les risques critiques",
            Reference: 'Frap-001',
          },
        },
        { 'table 2': { Intitule: '' } },
        { 'table 3': { Observation: '' } },
        { 'table 4': { Constat: '' } },
        { 'table 5': { Risque: '' } },
        { 'table 6': { Recommendation: '' } },
      ],
    },
    template_table_syntheses_frap: {
      'Etape mission - Synthèse': [
        { 'table 1': { 'Etape de mission': 'Synthèse', Norme: '', Méthode: '', Reference: 'Synthèse-001' } },
        {
          'table 2': Array.from({ length: 10 }, (_, i) => ({
            no: i + 1,
            Intitule: '',
            Observation: '',
            Constat: '',
            Risque: '',
            Recommandation: '',
          })),
        },
      ],
    },
    template_table_rapport_provisoire: {
      'Etape mission - Rapport provisoire': [
        {
          'table 1': {
            'Etape de mission': 'Rapport provisoire',
            Norme: ' ',
            Méthode: '',
            Reference: 'Rapport provisoire-001',
          },
        },
        {
          'table 2': Array.from({ length: 10 }, (_, i) => ({
            no: i + 1,
            Intitule: '',
            Observation: '',
            Constat: '',
            Risque: '',
            Recommandation: '',
            'Commentaire audite': '',
            'Commentaire auditeur': '',
          })),
        },
      ],
    },
    template_table_rapport_final: {
      'Etape mission - Rapport final': [
        {
          'table 1': {
            'Etape de mission': 'Rapport final',
            Norme: ' ',
            Méthode: '',
            Reference: 'Rapport final-001',
          },
        },
        {
          'table 2': Array.from({ length: 10 }, (_, i) => ({
            no: i + 1,
            Intitule: '',
            Observation: '',
            Constat: '',
            Risque: '',
            Recommandation: '',
            'Commentaire audite': '',
            'Commentaire auditeur': '',
            'Plan action': '',
            Responsable: '',
            Delai: '',
          })),
        },
      ],
    },
    template_table_suivi_recos: {
      'Etape mission - Suivis des recos': [
        {
          'table 1': {
            'Etape de mission': 'Suivis des recos',
            Norme: ' ',
            Méthode: '',
            Reference: 'Suivis des recos-001',
          },
        },
        {
          'table 2': Array.from({ length: 10 }, (_, i) => ({
            no: i + 1,
            Intitule: '',
            Observation: '',
            Constat: '',
            Risque: '',
            Recommandation: '',
            'Commentaire audite': '',
            'Commentaire auditeur': '',
            'Plan action': '',
            Responsable: '',
            Delai: '',
            'Evaluation Risque': '',
          })),
        },
      ],
    },
  };

  const templateData = templates[routeKey];
  if (!templateData) return `**Erreur**: Template non trouvé pour ${routeKey}`;
  return convertStructuredDataToMarkdown(templateData);
}

// ── Normalisation JSON -> Markdown / Accordions ──────────────────────────────

function detectTableType(
  tableKey: string,
  tableData: unknown
): 'header' | 'data_array' | 'download' | 'unknown' {
  const lowerKey = tableKey.toLowerCase();
  if (tableData && typeof tableData === 'object' && !Array.isArray(tableData)) {
    const rec = tableData as Record<string, unknown>;
    const keys = Object.keys(rec);
    const hasSimpleValues = keys.every((k) => rec[k] === null || typeof rec[k] !== 'object');
    const hasDownloadKeywords =
      lowerKey.includes('telecharger') ||
      lowerKey.includes('download') ||
      keys.some((k) => k.toLowerCase().includes('telecharger'));
    const hasUrls = keys.some(
      (k) =>
        typeof rec[k] === 'string' &&
        ((rec[k] as string).startsWith('http://') || (rec[k] as string).startsWith('https://'))
    );
    if (hasDownloadKeywords || hasUrls) return 'download';
    if (hasSimpleValues) return 'header';
  }
  if (Array.isArray(tableData) && tableData.length > 0) return 'data_array';
  return 'unknown';
}

function convertHeaderTableToMarkdown(data: Record<string, unknown>, tableIndex = 0): string {
  const entries = Object.entries(data);
  if (tableIndex === 0) {
    let md = '| Rubrique | Description |\n|----------|-------------|\n';
    for (const [key, value] of entries) {
      const formattedKey = key.charAt(0).toUpperCase() + key.slice(1);
      md += `| **${formattedKey}** | ${String(value ?? '')} |\n`;
    }
    return `${md}\n`;
  }

  if (entries.length === 1) {
    const [key, value] = entries[0];
    const headerText = key.charAt(0).toUpperCase() + key.slice(1);
    const cellValue = String(value ?? '')
      .replace(/\\n/g, '\n')
      .replace(/\n/g, '\n\n')
      .trim()
      .replace(/\n\n/g, '<br><br>');
    let md = `\n| **${headerText}** |\n`;
    md += `|${'-'.repeat(headerText.length + 6)}|\n`;
    md += `| ${cellValue} |\n\n`;
    return md;
  }

  let md = '| Rubrique | Description |\n|----------|-------------|\n';
  for (const [key, value] of entries) {
    const formattedKey = key.charAt(0).toUpperCase() + key.slice(1);
    md += `| **${formattedKey}** | ${String(value ?? '')} |\n`;
  }
  return `${md}\n\n`;
}

function isModelisationDesignKey(key: string): boolean {
  const lower = String(key || '').toLowerCase().trim();
  return (
    lower.includes('modélisation design') ||
    lower.includes('modelisation design') ||
    lower === '[modélisation design]' ||
    lower === '[modelisation design]'
  );
}

function extractDesignBlocksFromStepEntries(entries: unknown[]): N8nDesignBlock[] {
  const blocks: N8nDesignBlock[] = [];
  for (const entry of entries) {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
    const rec = entry as Record<string, unknown>;
    for (const [k, rawVal] of Object.entries(rec)) {
      if (!isModelisationDesignKey(k)) continue;
      let val = rawVal;
      if (typeof val === 'string') {
        const parsed = tryParseJsonString(val);
        if (parsed && typeof parsed === 'object') val = parsed;
      }
      if (val && typeof val === 'object' && !Array.isArray(val)) {
        const parsedBlocks = parseDesignObjectToBlocks(val as Record<string, unknown>);
        if (parsedBlocks.length > 0) {
          blocks.push(...parsedBlocks);
        }
      }
    }
  }
  return blocks;
}

function collectOrderedColumns(data: Array<Record<string, unknown>>): string[] {
  const cols: string[] = [];
  const seen = new Set<string>();
  for (const row of data) {
    if (!row || typeof row !== 'object') continue;
    for (const key of Object.keys(row)) {
      if (!seen.has(key)) {
        seen.add(key);
        cols.push(key);
      }
    }
  }
  return cols;
}

function formatMarkdownCellValue(val: unknown): string {
  if (val === null || val === undefined) return '-';
  if (Array.isArray(val)) {
    const parts = val
      .map((item) => formatMarkdownCellValue(item))
      .filter((s) => s !== '-' && s !== '');
    return parts.length > 0 ? parts.join(', ') : '-';
  }
  if (typeof val === 'object') {
    const parts = Object.entries(val as Record<string, unknown>)
      .map(([k, v]) => {
        const formatted = formatMarkdownCellValue(v);
        return formatted !== '-' && formatted !== '' ? `${k}: ${formatted}` : '';
      })
      .filter(Boolean);
    return parts.length > 0 ? parts.join(' · ') : '-';
  }
  const clean = String(val)
    .replace(/\|/g, '\\|')
    .replace(/\n/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return clean || '-';
}

function convertArrayTableToMarkdown(tableName: string, data: Array<Record<string, unknown>>): string {
  if (!data || data.length === 0) {
    return tableName ? `### ${tableName}\n\n*Aucune donnée disponible*\n\n` : '';
  }

  let md = tableName ? `### ${tableName}\n\n` : '';
  const columns = collectOrderedColumns(data);
  if (columns.length === 0) return md;

  const headers = columns.map((col) => col.charAt(0).toUpperCase() + col.slice(1).replace(/_/g, ' '));
  md += `| ${headers.join(' | ')} |\n`;
  md += `|${columns.map(() => '---').join('|')}|\n`;

  for (const row of data) {
    const cells = columns.map((col) => formatMarkdownCellValue(row?.[col]));
    md += `| ${cells.join(' | ')} |\n`;
  }

  return `${md}\n`;
}

type Case52PreferredFormat = 'word-tables' | 'word-report' | 'excel' | 'excel-multi';
type Case52DesignMode = 'auto' | 'with-design' | 'without-design';

interface Case52FormatHints {
  preferredFormat?: Case52PreferredFormat;
  designMode: Case52DesignMode;
  designPreset: DesignModelingPresetId;
  hasExplicitFormat: boolean;
  hasExplicitDesign: boolean;
}

interface Case52DocTemplateOutput {
  nodeMeta: {
    id?: string;
    label: string;
    phase?: string;
    reference?: string;
    norme?: string;
    preferredFormat?: Case52PreferredFormat;
    designMode?: Case52DesignMode;
  };
  tables: ParsedBaseTable[];
  document?: MissionStepDocumentData | null;
  initialViewMode: 'tables' | 'document';
}

function convertArrayTableWithOptionalDesign(
  tableName: string,
  data: Array<Record<string, unknown>>,
  designBlocks: N8nDesignBlock[],
  tableIndex: number,
  designOptions?: { designMode?: Case52DesignMode; designPreset?: DesignModelingPresetId }
): string {
  const mode = designOptions?.designMode || 'auto';
  const preset = designOptions?.designPreset || 'auto';

  if (mode !== 'without-design' && Array.isArray(data) && data.length > 0) {
    const columns = collectOrderedColumns(data);
    if (columns.length >= 3 && (designBlocks.length > 0 || mode === 'with-design')) {
      let parsedTable: ParsedBaseTable = {
        id: `n8n-tbl-${tableIndex + 1}`,
        title: tableName || `table ${tableIndex + 1}`,
        headers: columns,
        rows: data.map((row) =>
          columns.map((col) => {
            const val = row?.[col];
            if (val === null || val === undefined) return '';
            if (typeof val === 'object') return JSON.stringify(val);
            return String(val);
          })
        ),
      };
      if (designBlocks.length > 0) {
        parsedTable = applyDesignBlocksToTable(parsedTable, designBlocks, tableIndex);
      }
      if (mode === 'with-design') {
        parsedTable = applyDesignModelingToTable(parsedTable, tableIndex, preset);
      }
      if (Array.isArray(parsedTable.headerRows) && parsedTable.headerRows.length > 1) {
        const html = renderParsedTableToChatHtml(parsedTable);
        return tableName ? `### ${tableName}\n\n${html}\n\n` : `${html}\n\n`;
      }
    }
  }
  return convertArrayTableToMarkdown(tableName, data);
}

function convertDownloadTableToMarkdown(data: unknown): string {
  let md = '## 📥 Ressources et Téléchargements\n\n';
  if (data && typeof data === 'object' && !Array.isArray(data)) {
    for (const [key, value] of Object.entries(data as Record<string, unknown>)) {
      const formattedKey = key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, ' ');
      if (typeof value === 'string' && (value.startsWith('http://') || value.startsWith('https://'))) {
        md += `🔗 **[${formattedKey}](${value})**\n\n`;
      } else {
        md += `**${formattedKey}**: ${String(value ?? '')}\n\n`;
      }
    }
  } else {
    md += `${String(data ?? '')}\n\n`;
  }
  return md;
}

function convertGenericStructureToMarkdown(data: unknown, depth = 0): string {
  let md = '';
  const indent = '  '.repeat(depth);
  if (Array.isArray(data)) {
    data.forEach((item, index) => {
      if (item !== null && typeof item !== 'object') {
        md += `${indent}- ${String(item)}\n`;
      } else {
        md += `${indent}- **Item ${index + 1}**:\n`;
        md += convertGenericStructureToMarkdown(item, depth + 1);
      }
    });
  } else if (data && typeof data === 'object') {
    for (const [key, value] of Object.entries(data as Record<string, unknown>)) {
      if (value && typeof value === 'object') {
        md += `${indent}**${key}**:\n`;
        md += convertGenericStructureToMarkdown(value, depth + 1);
      } else {
        md += `${indent}**${key}**: ${String(value ?? '')}\n\n`;
      }
    }
  } else {
    md += `${indent}${String(data ?? '')}\n`;
  }
  return md;
}

function looksLikeTableEntryArray(list: unknown[]): boolean {
  if (!Array.isArray(list) || list.length === 0) return false;
  return list.some((entry) => {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) return false;
    return Object.keys(entry as Record<string, unknown>).some(
      (k) => /^table\s*\d+/i.test(k) || isModelisationDesignKey(k)
    );
  });
}

export function convertStructuredDataToMarkdown(
  data: unknown,
  designOptions?: { designMode?: Case52DesignMode; designPreset?: DesignModelingPresetId }
): string {
  if (typeof data === 'string') {
    const parsed = tryParseJsonString(data);
    if (parsed !== null && typeof parsed === 'object') {
      return convertStructuredDataToMarkdown(parsed, designOptions);
    }
    return data;
  }
  if (!data || typeof data !== 'object') return String(data ?? '');

  if (claraPapierTravailService.detectPapierTravail(data)) {
    return claraPapierTravailService.process(data);
  }

  let workingData: unknown = data;
  if (!Array.isArray(workingData)) {
    const rec = workingData as Record<string, unknown>;
    if (
      'data' in rec &&
      rec.data &&
      typeof rec.data === 'object' &&
      !('Tableau entete' in rec) &&
      !Object.keys(rec).some((k) => /etape|mission|programme/i.test(k))
    ) {
      workingData = rec.data;
    }
  }

  if (Array.isArray(workingData)) {
    if (looksLikeTableEntryArray(workingData)) {
      workingData = { 'Etape mission - Document': workingData };
    } else if (workingData.length === 1 && workingData[0] && typeof workingData[0] === 'object') {
      return convertStructuredDataToMarkdown(workingData[0], designOptions);
    } else {
      const objRows = workingData.filter(
        (r): r is Record<string, unknown> => Boolean(r && typeof r === 'object' && !Array.isArray(r))
      );
      if (objRows.length > 0 && !objRows.some((r) => 'data' in r || 'Data_output' in r)) {
        return convertArrayTableWithOptionalDesign('', objRows, [], 0, designOptions);
      }
      return convertGenericStructureToMarkdown(workingData);
    }
  }

  const record = workingData as Record<string, unknown>;

  if ('Tableau entete' in record && 'Tableau processus' in record) {
    let md = '';
    const entete = record['Tableau entete'];
    if (entete && typeof entete === 'object' && !Array.isArray(entete)) {
      md += convertHeaderTableToMarkdown(entete as Record<string, unknown>, 0);
    }
    const processus = record['Tableau processus'];
    if (Array.isArray(processus)) {
      md += convertArrayTableWithOptionalDesign('', processus as Array<Record<string, unknown>>, [], 1, designOptions);
    }
    return md;
  }

  const etapeMissionKey =
    Object.keys(record).find(
      (key) =>
        Array.isArray(record[key]) &&
        (key.toLowerCase().includes('etape') ||
          key.toLowerCase().includes('mission') ||
          key.toLowerCase().includes('programme') ||
          key.toLowerCase().includes('recos') ||
          key.toLowerCase().includes('tableau'))
    ) ||
    Object.keys(record).find((key) => Array.isArray(record[key]) && looksLikeTableEntryArray(record[key] as unknown[])) ||
    Object.keys(record)[0];

  if (!etapeMissionKey) return '';
  const etapeMission = record[etapeMissionKey];
  if (!Array.isArray(etapeMission)) {
    return convertGenericStructureToMarkdown(workingData);
  }

  const designBlocks = extractDesignBlocksFromStepEntries(etapeMission);
  let markdown = '';

  if (etapeMission.length === 1 && etapeMission[0] && typeof etapeMission[0] === 'object') {
    const firstElement = etapeMission[0] as Record<string, unknown>;
    const keys = Object.keys(firstElement).filter((k) => !isModelisationDesignKey(k));
    if (keys.some((k) => /^table\s+\d+/i.test(k))) {
      const sortedKeys = keys.sort((a, b) => {
        const numA = Number.parseInt(a.match(/\d+/)?.[0] || '0', 10);
        const numB = Number.parseInt(b.match(/\d+/)?.[0] || '0', 10);
        return numA - numB;
      });
      sortedKeys.forEach((tableKey, index) => {
        const tableData = firstElement[tableKey];
        const tableType = detectTableType(tableKey, tableData);
        if (tableType === 'header') {
          markdown += convertHeaderTableToMarkdown(tableData as Record<string, unknown>, index);
        } else if (tableType === 'data_array') {
          markdown += convertArrayTableWithOptionalDesign(
            '',
            tableData as Array<Record<string, unknown>>,
            designBlocks,
            index,
            designOptions
          );
        } else if (tableType === 'download') {
          markdown += convertDownloadTableToMarkdown(tableData);
        } else {
          markdown += convertGenericStructureToMarkdown({ [tableKey]: tableData });
        }
      });
      return markdown;
    }
  }

  etapeMission.forEach((rawTableObj, index) => {
    if (!rawTableObj || typeof rawTableObj !== 'object') return;
    const tableObj = rawTableObj as Record<string, unknown>;
    const tableKey = Object.keys(tableObj).find((k) => !isModelisationDesignKey(k));
    if (!tableKey) return;
    const tableData = tableObj[tableKey];
    const tableType = detectTableType(tableKey, tableData);
    if (tableType === 'header') {
      markdown += convertHeaderTableToMarkdown(tableData as Record<string, unknown>, index);
    } else if (tableType === 'data_array') {
      const hasDescriptiveSuffix = /^table\s*\d+\s*[-–:]\s*(.+)$/i.exec(tableKey);
      const sectionTitle = hasDescriptiveSuffix?.[1]?.trim() || '';
      markdown += convertArrayTableWithOptionalDesign(
        sectionTitle,
        tableData as Array<Record<string, unknown>>,
        designBlocks,
        index,
        designOptions
      );
    } else if (tableType === 'download') {
      markdown += convertDownloadTableToMarkdown(tableData);
    } else {
      markdown += convertGenericStructureToMarkdown({ [tableKey]: tableData });
    }
  });

  return markdown;
}

function tryParseJsonString(raw: string): unknown | null {
  let current: unknown = raw;
  for (let pass = 0; pass < 3; pass += 1) {
    if (typeof current !== 'string') return current;
    let cleaned = current.trim();
    if (!cleaned) return null;

    const fencedMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fencedMatch?.[1]) {
      cleaned = fencedMatch[1].trim();
    } else if (cleaned.startsWith('`json')) {
      cleaned = cleaned.slice(5).trim();
    } else if (/^json\s*[\r\n]/i.test(cleaned)) {
      cleaned = cleaned.replace(/^json\s*/i, '').trim();
    }
    cleaned = cleaned.replace(/^`+/, '').replace(/`+$/, '').trim();

    if (!cleaned.startsWith('{') && !cleaned.startsWith('[')) {
      return pass === 0 ? null : current;
    }
    try {
      current = JSON.parse(cleaned);
    } catch {
      return pass === 0 ? null : current;
    }
  }
  return current;
}

function unwrapNamedStepContainer(
  obj: Record<string, unknown>
): { containerKey?: string; inner: Record<string, unknown> } {
  const keys = Object.keys(obj);
  for (const key of keys) {
    const val = obj[key];
    if (!val || typeof val !== 'object' || Array.isArray(val)) continue;
    const inner = val as Record<string, unknown>;
    const innerKeys = Object.keys(inner);
    const hasOnglets = innerKeys.some((k) => /^(?:onglet|feuille|sheet|tab)[\s_-]*\d+(?:$|[\s_:-])/i.test(k));
    const hasPages = innerKeys.some((k) => /^page[\s_-]*\d+(?:$|[\s_:-])/i.test(k));
    if (hasOnglets || hasPages) {
      return { containerKey: key, inner };
    }
  }
  return { inner: obj };
}

function buildCase53CommandText(item: Record<string, unknown>): string {
  if (Array.isArray(item.lines) && item.lines.length > 0) {
    return item.lines.map((l) => String(l)).join('\n');
  }
  const fields = item.fields && typeof item.fields === 'object' ? (item.fields as Record<string, unknown>) : null;
  if (fields && Object.keys(fields).length > 0) {
    return Object.entries(fields)
      .filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== '')
      .map(([k, v]) => `[${k}] = ${String(v)}`)
      .join('\n');
  }
  const skip = new Set(['source', 'id', 'etape_prevue', 'nature_conforme', 'style_conforme', 'niveaux']);
  return Object.entries(item)
    .filter(([k, v]) => !skip.has(k) && v !== undefined && v !== null && typeof v !== 'object' && String(v).trim() !== '')
    .map(([k, v]) => `[${k}] = ${String(v)}`)
    .join('\n');
}

function extractTable1Meta(dataContent: Record<string, unknown>): {
  etapeKey: string;
  etapeName: string;
  norme?: string;
  processus?: string;
  reference?: string;
  phase?: string;
} {
  const etapeKey =
    Object.keys(dataContent).find(
      (k) =>
        Array.isArray(dataContent[k]) &&
        (k.toLowerCase().includes('etape') ||
          k.toLowerCase().includes('mission') ||
          k.toLowerCase().includes('programme'))
    ) ||
    Object.keys(dataContent).find(
      (k) =>
        dataContent[k] &&
        typeof dataContent[k] === 'object' &&
        !Array.isArray(dataContent[k]) &&
        (k.toLowerCase().includes('etape') || k.toLowerCase().includes('mission'))
    ) ||
    Object.keys(dataContent).find((k) => Array.isArray(dataContent[k])) ||
    Object.keys(dataContent)[0] ||
    '';

  const fallbackFromKey = etapeKey.replace(/^Etape\s*mission\s*[-–:]\s*/i, '').trim();
  let etapeName = fallbackFromKey;
  let norme: string | undefined;
  let processus: string | undefined;
  let reference: string | undefined;
  let phase: string | undefined;

  const list = dataContent[etapeKey];
  if (Array.isArray(list)) {
    for (const entry of list) {
      if (!entry || typeof entry !== 'object') continue;
      const rec = entry as Record<string, unknown>;
      const rawT1 = rec['table 1'] ?? rec['Table 1'];
      const t1Candidate = Array.isArray(rawT1) ? rawT1[0] : rawT1;
      if (t1Candidate && typeof t1Candidate === 'object' && !Array.isArray(t1Candidate)) {
        const t1 = t1Candidate as Record<string, unknown>;
        if (typeof t1['Etape de mission'] === 'string' && t1['Etape de mission'].trim()) {
          etapeName = t1['Etape de mission'].trim();
        }
        if (typeof t1.Norme === 'string' && t1.Norme.trim()) norme = t1.Norme.trim();
        if (typeof t1.Processus === 'string' && t1.Processus.trim()) processus = t1.Processus.trim();
        else if (typeof t1['Processus audité'] === 'string' && t1['Processus audité'].trim()) processus = t1['Processus audité'].trim();
        else if (typeof t1.Méthode === 'string' && t1.Méthode.trim()) processus = t1.Méthode.trim();
        if (typeof t1.Reference === 'string' && t1.Reference.trim()) reference = t1.Reference.trim();
        else if (typeof t1.Référence === 'string' && t1.Référence.trim()) reference = t1.Référence.trim();
        if (typeof t1.Phase === 'string' && t1.Phase.trim()) phase = t1.Phase.trim();
        break;
      }
    }
  } else if (list && typeof list === 'object' && !Array.isArray(list)) {
    const obj = list as Record<string, unknown>;
    const firstPageKey = Object.keys(obj).find((k) => /^page[\s_-]*\d+/i.test(k));
    if (firstPageKey && obj[firstPageKey] && typeof obj[firstPageKey] === 'object') {
      const pageObj = obj[firstPageKey] as Record<string, unknown>;
      const metaDoc = pageObj.metadonnees_document as Record<string, unknown> | undefined;
      if (metaDoc && typeof metaDoc === 'object') {
        if (typeof metaDoc.reference === 'string' && metaDoc.reference.trim()) reference = metaDoc.reference.trim();
        if (typeof metaDoc.nature_document === 'string' && metaDoc.nature_document.trim()) norme = metaDoc.nature_document.trim();
        if (typeof metaDoc.secteur_activite === 'string' && metaDoc.secteur_activite.trim()) processus = metaDoc.secteur_activite.trim();
      }
    }
    const firstOngletKey = Object.keys(obj).find((k) => /^(?:onglet|feuille|sheet|tab)[\s_-]*\d+/i.test(k));
    if (firstOngletKey && obj[firstOngletKey] && typeof obj[firstOngletKey] === 'object') {
      const ongObj = obj[firstOngletKey] as Record<string, unknown>;
      const cov = (ongObj['[Table Couverture]'] ?? ongObj['Table Couverture']) as Record<string, unknown> | undefined;
      const metaDossier = cov?.metadonnees_dossier as Record<string, unknown> | undefined;
      if (metaDossier && typeof metaDossier === 'object') {
        if (typeof metaDossier.processus === 'string' && metaDossier.processus.trim()) processus = metaDossier.processus.trim();
        else if (typeof metaDossier.cycle_audit === 'string' && metaDossier.cycle_audit.trim()) processus = metaDossier.cycle_audit.trim();
        if (typeof metaDossier.referentiel_audit === 'string' && metaDossier.referentiel_audit.trim()) norme = metaDossier.referentiel_audit.trim();
      }
    }
  }

  return { etapeKey, etapeName, norme, processus, reference, phase };
}

function hasDirectDeliverableShape(rec: Record<string, unknown>): boolean {
  if ('Etape mission - CIA' in rec) return true;
  if ('Tableau entete' in rec && 'Tableau processus' in rec) return true;
  if ('Sous-section' in rec && 'Sub-items' in rec) return true;
  if (hasComplexCase52Structure(rec)) return true;
  return Object.keys(rec).some(
    (k) =>
      Array.isArray(rec[k]) &&
      (/etape|mission|programme|recos|tableau|cartographie|cadrage|pedagogique/i.test(k) ||
        looksLikeTableEntryArray(rec[k] as unknown[]))
  );
}

function parsePreferredFormatString(raw: unknown): Case52PreferredFormat | undefined {
  if (typeof raw !== 'string') return undefined;
  const norm = raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  if (!norm) return undefined;
  if (/excel[\s_-]*(multi|onglet|sheet)|multi[\s_-]*(onglet|sheet)/.test(norm)) return 'excel-multi';
  if (/\bexcel\b|\bxlsx\b|\bxls\b|tableur/.test(norm)) return 'excel';
  if (/word[\s_-]*rapport|rapport[\s_-]*word|\brapport\b|document[\s_-]*rapport|report/.test(norm)) return 'word-report';
  if (/word[\s_-]*table|tables?[\s_-]*word|\bword\b|\bdocx?\b/.test(norm)) return 'word-tables';
  return undefined;
}

function parseDesignModeValue(raw: unknown): { mode?: Case52DesignMode; explicit: boolean } {
  if (typeof raw === 'boolean') {
    return { mode: raw ? 'with-design' : 'without-design', explicit: true };
  }
  if (typeof raw !== 'string') return { explicit: false };
  const norm = raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  if (!norm) return { explicit: false };
  if (/without[-_\s]*design|sans[-_\s]*design|no[-_\s]*design|\bnone\b|\bfalse\b|\bnon\b|standard/.test(norm)) {
    return { mode: 'without-design', explicit: true };
  }
  if (/with[-_\s]*design|avec[-_\s]*design|plus[-_\s]*design|\+\s*design|\btrue\b|\boui\b|\byes\b|\bactive\b/.test(norm)) {
    return { mode: 'with-design', explicit: true };
  }
  if (/auto/.test(norm)) {
    return { mode: 'auto', explicit: true };
  }
  return { explicit: false };
}

function parseDesignPresetValue(raw: unknown): DesignModelingPresetId {
  if (typeof raw !== 'string') return 'auto';
  const norm = raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  if (norm.includes('programme') || norm.includes('3 niveau') || norm.includes('d2')) return 'programme-d2';
  if (norm.includes('cartographie') || norm.includes('2 niveau') || norm.includes('d1')) return 'cartographie-d1';
  if (norm.includes('echelon')) return 'surveillance-echelon';
  return 'auto';
}

function findTable1FromRecord(rec?: Record<string, unknown> | null): Record<string, unknown> | undefined {
  if (!rec || typeof rec !== 'object') return undefined;
  const directT1 = rec['table 1'] ?? rec['Table 1'];
  if (directT1 && typeof directT1 === 'object' && !Array.isArray(directT1)) {
    return directT1 as Record<string, unknown>;
  }
  for (const val of Object.values(rec)) {
    if (!Array.isArray(val)) continue;
    for (const entry of val) {
      if (!entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
      const eRec = entry as Record<string, unknown>;
      const nestedT1 = eRec['table 1'] ?? eRec['Table 1'];
      if (nestedT1 && typeof nestedT1 === 'object' && !Array.isArray(nestedT1)) {
        return nestedT1 as Record<string, unknown>;
      }
    }
  }
  return undefined;
}

function hasComplexCase52Structure(rec: Record<string, unknown>): boolean {
  if (Array.isArray(rec.tables) && rec.tables.some((t) => Boolean(t && typeof t === 'object' && 'headers' in (t as Record<string, unknown>)))) {
    return true;
  }
  if (Array.isArray(rec.sheets) || Array.isArray(rec.onglets) || Array.isArray(rec.worksheets) || Array.isArray(rec.tabs)) {
    return true;
  }
  if (Object.keys(rec).some((k) => /^(?:onglet|feuille|sheet|tab|page)[\s_-]*\d+(?:$|[\s_:-])/i.test(k))) {
    return true;
  }
  const unwrapped = unwrapNamedStepContainer(rec);
  if (unwrapped.containerKey) {
    return true;
  }
  if (rec.document && typeof rec.document === 'object' && Array.isArray((rec.document as Record<string, unknown>).blocks)) {
    return true;
  }
  if (Array.isArray(rec.blocks)) {
    return true;
  }
  if (
    (typeof rec.rapport === 'string' && rec.rapport.trim().length > 0) ||
    (rec.rapport && typeof rec.rapport === 'object') ||
    (typeof rec.narrative === 'string' && rec.narrative.trim().length > 0) ||
    (Array.isArray(rec.sections) && !('Sub-items' in rec))
  ) {
    return true;
  }
  const formatCandidates = [
    rec.preferredFormat,
    rec.format,
    rec.outputFormat,
    rec.deliverableFormat,
    rec.typeLivrable,
    rec.Format,
    rec.formatLivrable,
    rec.output_format,
    rec.deliverable_format,
    rec.typeDocument,
    rec['Type de document'],
    rec.modeleFormat,
  ];
  if (formatCandidates.some((v) => parsePreferredFormatString(v) !== undefined)) {
    return true;
  }
  const designCandidates = [
    rec.designMode,
    rec.design_mode,
    rec.withDesign,
    rec.with_design,
    rec.modelisationDesign,
    rec.modelisation_design,
  ];
  if (designCandidates.some((v) => parseDesignModeValue(v).explicit)) {
    return true;
  }
  return false;
}

function resolveCase52FormatHints(item: Record<string, unknown>, dataObj?: Record<string, unknown> | null): Case52FormatHints {
  const table1 = findTable1FromRecord(dataObj) || findTable1FromRecord(item);
  const sources = [dataObj, item, table1].filter((s): s is Record<string, unknown> => Boolean(s && typeof s === 'object'));

  let preferredFormat: Case52PreferredFormat | undefined;
  let hasExplicitFormat = false;
  const formatKeys = [
    'preferredFormat',
    'format',
    'outputFormat',
    'deliverableFormat',
    'typeLivrable',
    'Format',
    'formatLivrable',
    'output_format',
    'deliverable_format',
    'typeDocument',
    'Type de document',
    'modeleFormat',
  ];
  for (const src of sources) {
    for (const key of formatKeys) {
      const parsed = parsePreferredFormatString(src[key]);
      if (parsed) {
        preferredFormat = parsed;
        hasExplicitFormat = true;
        break;
      }
    }
    if (preferredFormat) break;
  }

  let designMode: Case52DesignMode = 'auto';
  let hasExplicitDesign = false;
  const explicitDesignKeys = [
    'designMode',
    'design_mode',
    'withDesign',
    'with_design',
    'modelisationDesign',
    'modelisation_design',
  ];
  for (const src of sources) {
    for (const key of explicitDesignKeys) {
      const parsed = parseDesignModeValue(src[key]);
      if (parsed.explicit && parsed.mode) {
        designMode = parsed.mode;
        hasExplicitDesign = true;
        break;
      }
    }
    if (hasExplicitDesign) break;
  }

  let designPreset: DesignModelingPresetId = 'auto';
  for (const src of sources) {
    for (const key of ['designPreset', 'design_preset', 'Modélisation design', 'Modelisation design']) {
      const rawVal = src[key];
      if (typeof rawVal === 'string' && rawVal.trim()) {
        const candidatePreset = parseDesignPresetValue(rawVal);
        if (candidatePreset !== 'auto') {
          designPreset = candidatePreset;
          break;
        }
      }
    }
    if (designPreset !== 'auto') break;
  }

  if (!hasExplicitDesign && table1) {
    const t1Design = table1['Modélisation design'] ?? table1['Modelisation design'];
    if (typeof t1Design === 'string') {
      const parsed = parseDesignModeValue(t1Design);
      if (parsed.explicit && parsed.mode) {
        designMode = parsed.mode;
        hasExplicitDesign = true;
      } else if (/architecture\s*[àa]\s*[23]\s*niveaux|\[mode\s*auto\]|design\s*[12]/i.test(t1Design)) {
        designMode = 'with-design';
      }
    }
  }

  return {
    preferredFormat,
    designMode,
    designPreset,
    hasExplicitFormat,
    hasExplicitDesign,
  };
}

function recordRowsToParsedTable(
  title: string,
  rowsObj: Array<Record<string, unknown>>,
  id: string,
  sheetName?: string,
  sheetIndex?: number
): ParsedBaseTable | null {
  const columns = collectOrderedColumns(rowsObj);
  if (columns.length === 0) return null;
  return {
    id,
    title: title || 'Tableau',
    headers: columns,
    rows: rowsObj.map((row) =>
      columns.map((col) => {
        const val = row?.[col];
        if (val === null || val === undefined) return '';
        if (typeof val === 'object') return JSON.stringify(val);
        return String(val);
      })
    ),
    ...(sheetName ? { sheetName } : {}),
    ...(typeof sheetIndex === 'number' ? { sheetIndex } : {}),
  };
}

function headerKvToParsedTable(
  title: string,
  kv: Record<string, unknown>,
  id: string,
  sheetName?: string,
  sheetIndex?: number
): ParsedBaseTable | null {
  const entries = Object.entries(kv);
  if (entries.length === 0) return null;
  if (entries.length === 1) {
    const [k, v] = entries[0];
    return {
      id,
      title: title || k,
      headers: [k.charAt(0).toUpperCase() + k.slice(1)],
      rows: [[String(v ?? '')]],
      ...(sheetName ? { sheetName } : {}),
      ...(typeof sheetIndex === 'number' ? { sheetIndex } : {}),
    };
  }
  return {
    id,
    title: title || 'Informations générales',
    headers: ['Rubrique', 'Description'],
    rows: entries.map(([k, v]) => [k.charAt(0).toUpperCase() + k.slice(1), String(v ?? '')]),
    ...(sheetName ? { sheetName } : {}),
    ...(typeof sheetIndex === 'number' ? { sheetIndex } : {}),
  };
}

function extractParsedTablesFromCase52Record(
  rec: Record<string, unknown>,
  idPrefix: string,
  options?: {
    sheetName?: string;
    sheetIndex?: number;
    designMode?: Case52DesignMode;
    designPreset?: DesignModelingPresetId;
  }
): { tables: ParsedBaseTable[]; hadDesignBlocks: boolean } {
  const sheetName = options?.sheetName;
  const sheetIndex = options?.sheetIndex;
  const designMode = options?.designMode || 'auto';
  const designPreset = options?.designPreset || 'auto';
  const rawTables: ParsedBaseTable[] = [];
  let designBlocks: N8nDesignBlock[] = [];

  if (Array.isArray(rec.tables)) {
    rec.tables.forEach((tblRaw, idx) => {
      if (!tblRaw || typeof tblRaw !== 'object') return;
      const tbl = tblRaw as Record<string, unknown>;
      if (Array.isArray(tbl.headers) && Array.isArray(tbl.rows)) {
        rawTables.push({
          ...(tbl as unknown as ParsedBaseTable),
          id: typeof tbl.id === 'string' && tbl.id ? tbl.id : `${idPrefix}-t${idx + 1}`,
          title: typeof tbl.title === 'string' ? tbl.title : `Tableau ${idx + 1}`,
          headers: tbl.headers.map((h) => String(h ?? '')),
          rows: (tbl.rows as unknown[][]).map((r) => (Array.isArray(r) ? r.map((c) => String(c ?? '')) : [])),
          ...(sheetName && !tbl.sheetName ? { sheetName } : {}),
          ...(typeof sheetIndex === 'number' && typeof tbl.sheetIndex !== 'number' ? { sheetIndex } : {}),
        });
      }
    });
  }

  if (rawTables.length === 0 && 'Tableau entete' in rec && 'Tableau processus' in rec) {
    const entete = rec['Tableau entete'];
    if (entete && typeof entete === 'object' && !Array.isArray(entete)) {
      const t = headerKvToParsedTable('Informations mission', entete as Record<string, unknown>, `${idPrefix}-entete`, sheetName, sheetIndex);
      if (t) rawTables.push(t);
    }
    if (Array.isArray(rec['Tableau processus'])) {
      const t = recordRowsToParsedTable(
        'Processus',
        rec['Tableau processus'] as Array<Record<string, unknown>>,
        `${idPrefix}-processus`,
        sheetName,
        sheetIndex
      );
      if (t) rawTables.push(t);
    }
  }

  const pushEntryObject = (entryObj: Record<string, unknown>, entryIdx: number) => {
    if (entryIdx === -1 && Array.isArray(entryObj.headers) && Array.isArray(entryObj.rows)) {
      rawTables.push({
        id: `${idPrefix}-direct`,
        title: typeof entryObj.title === 'string' ? entryObj.title : sheetName || 'Tableau',
        headers: (entryObj.headers as unknown[]).map((h) => String(h ?? '')),
        rows: (entryObj.rows as unknown[][]).map((r) => (Array.isArray(r) ? r.map((c) => String(c ?? '')) : [])),
        ...(sheetName ? { sheetName } : {}),
        ...(typeof sheetIndex === 'number' ? { sheetIndex } : {}),
      });
      return;
    }
    for (const [k, rawVal] of Object.entries(entryObj)) {
      if (isModelisationDesignKey(k)) {
        let val = rawVal;
        if (typeof val === 'string') {
          const parsed = tryParseJsonString(val);
          if (parsed && typeof parsed === 'object') val = parsed;
        }
        if (val && typeof val === 'object' && !Array.isArray(val)) {
          designBlocks.push(...parseDesignObjectToBlocks(val as Record<string, unknown>));
        }
        continue;
      }
      if (/^(?:tables?|data|rows|tableau)$/i.test(k) || /^table\s*\d+/i.test(k)) {
        const val = rawVal;
        if (Array.isArray(val) && val.length > 0 && val[0] && typeof val[0] === 'object' && !Array.isArray(val[0])) {
          const hasDescriptiveSuffix = /^table\s*\d+\s*[-–:]\s*(.+)$/i.exec(k);
          const tblTitle = hasDescriptiveSuffix?.[1]?.trim() || (typeof entryObj.title === 'string' ? entryObj.title : k);
          const tbl = recordRowsToParsedTable(
            tblTitle,
            val as Array<Record<string, unknown>>,
            `${idPrefix}-t${rawTables.length + 1}`,
            sheetName,
            sheetIndex
          );
          if (tbl) rawTables.push(tbl);
        } else if (val && typeof val === 'object' && !Array.isArray(val)) {
          const tbl = headerKvToParsedTable(
            k,
            val as Record<string, unknown>,
            `${idPrefix}-h${rawTables.length + 1}`,
            sheetName,
            sheetIndex
          );
          if (tbl) rawTables.push(tbl);
        }
        continue;
      }

      // Clés entre crochets dans les onglets Excel multi-onglets (ex: "[Table entete]", "[Table Couverture]", "[Feuille revision]", "[Frap]")
      const cleanBracketKey = k.replace(/^\[+|\]+$/g, '').trim();
      if (k.startsWith('[') && k.endsWith(']') && !/^(?:onglet|nom de l'onglet|page|json schema)$/i.test(cleanBracketKey)) {
        if (Array.isArray(rawVal) && rawVal.length > 0) {
          if (looksLikeTableEntryArray(rawVal)) {
            designBlocks.push(...extractDesignBlocksFromStepEntries(rawVal));
            rawVal.forEach((subEntry, subIdx) => {
              if (subEntry && typeof subEntry === 'object' && !Array.isArray(subEntry)) {
                pushEntryObject(subEntry as Record<string, unknown>, subIdx);
              }
            });
          } else if (rawVal[0] && typeof rawVal[0] === 'object' && !Array.isArray(rawVal[0])) {
            const tbl = recordRowsToParsedTable(
              cleanBracketKey,
              rawVal as Array<Record<string, unknown>>,
              `${idPrefix}-bt${rawTables.length + 1}`,
              sheetName,
              sheetIndex
            );
            if (tbl) rawTables.push(tbl);
          }
        } else if (rawVal && typeof rawVal === 'object' && !Array.isArray(rawVal)) {
          const subObj = rawVal as Record<string, unknown>;
          const hasNestedObjects = Object.values(subObj).some((v) => v && typeof v === 'object' && !Array.isArray(v));
          if (hasNestedObjects) {
            for (const [subKey, subVal] of Object.entries(subObj)) {
              if (subVal && typeof subVal === 'object' && !Array.isArray(subVal)) {
                const flatKv: Record<string, unknown> = {};
                for (const [fk, fv] of Object.entries(subVal as Record<string, unknown>)) {
                  if (fv && typeof fv === 'object' && !Array.isArray(fv)) {
                    const fRec = fv as Record<string, unknown>;
                    const summaryParts = Object.entries(fRec)
                      .map(([pk, pv]) => `${pk}: ${String(pv ?? '')}`)
                      .join(' · ');
                    flatKv[fk] = summaryParts;
                  } else {
                    flatKv[fk] = fv;
                  }
                }
                const tbl = headerKvToParsedTable(
                  `${cleanBracketKey} — ${subKey.replace(/_/g, ' ')}`,
                  flatKv,
                  `${idPrefix}-bh${rawTables.length + 1}`,
                  sheetName,
                  sheetIndex
                );
                if (tbl) rawTables.push(tbl);
              }
            }
          } else {
            const tbl = headerKvToParsedTable(
              cleanBracketKey,
              subObj,
              `${idPrefix}-bh${rawTables.length + 1}`,
              sheetName,
              sheetIndex
            );
            if (tbl) rawTables.push(tbl);
          }
        }
      }
    }
  };

  if (rawTables.length === 0) {
    const etapeKey =
      Object.keys(rec).find(
        (key) =>
          Array.isArray(rec[key]) &&
          (key.toLowerCase().includes('etape') ||
            key.toLowerCase().includes('mission') ||
            key.toLowerCase().includes('programme') ||
            key.toLowerCase().includes('recos') ||
            key.toLowerCase().includes('tableau'))
      ) || Object.keys(rec).find((key) => Array.isArray(rec[key]) && looksLikeTableEntryArray(rec[key] as unknown[]));

    if (etapeKey && Array.isArray(rec[etapeKey])) {
      const entries = rec[etapeKey] as unknown[];
      designBlocks.push(...extractDesignBlocksFromStepEntries(entries));
      entries.forEach((rawEntry, idx) => {
        if (!rawEntry || typeof rawEntry !== 'object' || Array.isArray(rawEntry)) return;
        pushEntryObject(rawEntry as Record<string, unknown>, idx);
      });
    } else {
      pushEntryObject(rec, -1);
    }
  }

  let normalized = normalizeWorkflowBaseTables(rawTables);

  if (designMode === 'without-design') {
    normalized = stripDesignModelingFromTables(normalized);
  } else {
    if (designBlocks.length > 0) {
      normalized = normalized.map((tbl, idx) => {
        if (tbl.headers.length < 3) return tbl;
        return applyDesignBlocksToTable(tbl, designBlocks, idx);
      });
    }
    if (designMode === 'with-design') {
      normalized = applyDesignModelingToTables(normalized, designPreset);
    } else if (designBlocks.length > 0) {
      normalized = normalized.map((tbl, idx) =>
        hasActiveDesignModeling(tbl) ? applyDesignModelingToTable(tbl, idx, designPreset) : tbl
      );
    }
  }

  return {
    tables: normalized,
    hadDesignBlocks: designBlocks.length > 0,
  };
}

function buildCase52NarrativeDocument(params: {
  item: Record<string, unknown>;
  dataObj?: Record<string, unknown> | null;
  etapeName: string;
  tables: ParsedBaseTable[];
  phase?: string;
  reference?: string;
  norme?: string;
}): { document: MissionStepDocumentData | null; isExplicitNarrative: boolean } {
  const { item, dataObj, etapeName, tables, phase, reference, norme } = params;
  const label = etapeName || 'Étape de mission';
  const docSource = (dataObj?.document ?? item.document) as Record<string, unknown> | undefined;
  const blocksSource = (dataObj?.blocks ?? item.blocks) as unknown[] | undefined;

  const sanitizeBlock = (rawBlk: unknown, idx: number): MissionStepDocBlock | null => {
    if (!rawBlk || typeof rawBlk !== 'object') return null;
    const b = rawBlk as Record<string, unknown>;
    const bType = String(b.type || '').toLowerCase();
    const id = typeof b.id === 'string' && b.id ? b.id : `doc-blk-${idx + 1}`;
    if (bType === 'heading' || bType === 'titre' || bType === 'h1' || bType === 'h2' || bType === 'h3') {
      const levelRaw = Number(b.level || (bType === 'h1' ? 1 : bType === 'h2' ? 2 : bType === 'h3' ? 3 : 2));
      const level = (levelRaw <= 1 ? 1 : levelRaw >= 3 ? 3 : 2) as 1 | 2 | 3;
      const text = String(b.text || b.title || b.label || '').trim();
      return text ? { id, type: 'heading', level, text } : null;
    }
    if (bType === 'page-break' || bType === 'pagebreak' || bType === 'saut_page') {
      return { id, type: 'page-break' };
    }
    if (bType === 'table' || bType === 'tableau') {
      const tableIndex = typeof b.tableIndex === 'number' ? b.tableIndex : undefined;
      const tableId =
        typeof b.tableId === 'string' && b.tableId.trim()
          ? b.tableId
          : typeof tableIndex === 'number' && tables[tableIndex]?.id
            ? tables[tableIndex].id
            : `tbl-${idx + 1}`;
      return { id, type: 'table', tableId, tableIndex };
    }
    const text = String(b.text || b.content || b.body || '').trim();
    if (!text) return null;
    const listType = b.listType === 'bullet' || b.bullet === true ? 'bullet' : 'none';
    return { id, type: 'paragraph', text, ...(listType === 'bullet' ? { listType: 'bullet' } : {}) };
  };

  if (docSource && typeof docSource === 'object' && Array.isArray(docSource.blocks)) {
    const blocks = (docSource.blocks as unknown[])
      .map((blk, i) => sanitizeBlock(blk, i))
      .filter((b): b is MissionStepDocBlock => Boolean(b));
    if (blocks.length > 0) {
      const baseDoc: MissionStepDocumentData = {
        headerText: typeof docSource.headerText === 'string' && docSource.headerText.trim() ? docSource.headerText : `Logiciel E-audit Pro – ${label}`,
        footerText: typeof docSource.footerText === 'string' && docSource.footerText.trim() ? docSource.footerText : 'Automatisez vos activités d’audit, risques et contrôles · E-audit Client',
        blocks,
        updatedAt: Date.now(),
      };
      return {
        document: tables.length > 0 ? syncDocumentWithTables(baseDoc, tables) : baseDoc,
        isExplicitNarrative: true,
      };
    }
  }

  if (Array.isArray(blocksSource) && blocksSource.length > 0) {
    const blocks = blocksSource
      .map((blk, i) => sanitizeBlock(blk, i))
      .filter((b): b is MissionStepDocBlock => Boolean(b));
    if (blocks.length > 0) {
      const baseDoc: MissionStepDocumentData = {
        headerText: `Logiciel E-audit Pro – ${label}`,
        footerText: 'Automatisez vos activités d’audit, risques et contrôles · E-audit Client',
        blocks,
        updatedAt: Date.now(),
      };
      return {
        document: tables.length > 0 ? syncDocumentWithTables(baseDoc, tables) : baseDoc,
        isExplicitNarrative: true,
      };
    }
  }

  const narrativeSections = dataObj?.sections ?? item.sections;
  if (Array.isArray(narrativeSections) && narrativeSections.length > 0 && !('Sub-items' in (dataObj || {}))) {
    const blocks: MissionStepDocBlock[] = [];
    let seq = 0;
    narrativeSections.forEach((rawSec, sIdx) => {
      if (typeof rawSec === 'string' && rawSec.trim()) {
        blocks.push({ id: `sec-p-${++seq}`, type: 'paragraph', text: rawSec.trim() });
        return;
      }
      if (!rawSec || typeof rawSec !== 'object') return;
      const s = rawSec as Record<string, unknown>;
      const sTitle = String(s.title || s.titre || s.heading || `Section ${sIdx + 1}`).trim();
      const sLevelRaw = Number(s.level || 1);
      const sLevel = (sLevelRaw <= 1 ? 1 : sLevelRaw >= 3 ? 3 : 2) as 1 | 2 | 3;
      if (sTitle) {
        blocks.push({ id: `sec-h-${++seq}`, type: 'heading', level: sLevel, text: sTitle });
      }
      const paragraphs = Array.isArray(s.paragraphs) ? s.paragraphs : typeof s.content === 'string' ? s.content.split(/\n{2,}/) : typeof s.text === 'string' ? s.text.split(/\n{2,}/) : [];
      paragraphs.forEach((p) => {
        const cleanP = String(p ?? '').trim();
        if (cleanP) {
          blocks.push({ id: `sec-p-${++seq}`, type: 'paragraph', text: cleanP });
        }
      });
      if (s.pageBreak === true) {
        blocks.push({ id: `sec-pb-${++seq}`, type: 'page-break' });
      }
    });
    if (blocks.length > 0) {
      const baseDoc: MissionStepDocumentData = {
        headerText: `Logiciel E-audit Pro – ${label}`,
        footerText: 'Automatisez vos activités d’audit, risques et contrôles · E-audit Client',
        blocks,
        updatedAt: Date.now(),
      };
      return {
        document: tables.length > 0 ? syncDocumentWithTables(baseDoc, tables) : baseDoc,
        isExplicitNarrative: true,
      };
    }
  }

  const narrativeCandidates = [
    dataObj?.rapport,
    dataObj?.narrative,
    dataObj?.bodyText,
    dataObj?.introduction,
    dataObj?.synthese,
    dataObj?.conclusion,
    item.rapport,
    item.narrative,
    item.bodyText,
  ];
  const rawNarrativeObj = narrativeCandidates.find((v) => v && typeof v === 'object' && !Array.isArray(v)) as Record<string, unknown> | undefined;
  if (rawNarrativeObj) {
    const blocks: MissionStepDocBlock[] = [];
    let seq = 0;
    for (const [key, val] of Object.entries(rawNarrativeObj)) {
      if (val === undefined || val === null) continue;
      blocks.push({ id: `nar-h-${++seq}`, type: 'heading', level: 2, text: key });
      const textVal = typeof val === 'string' ? val : JSON.stringify(val);
      textVal.split(/\n{2,}/).forEach((chunk) => {
        const c = chunk.trim();
        if (c) blocks.push({ id: `nar-p-${++seq}`, type: 'paragraph', text: c });
      });
    }
    if (blocks.length > 0) {
      const baseDoc: MissionStepDocumentData = {
        headerText: `Logiciel E-audit Pro – ${label}`,
        footerText: 'Automatisez vos activités d’audit, risques et contrôles · E-audit Client',
        blocks,
        updatedAt: Date.now(),
      };
      return {
        document: tables.length > 0 ? syncDocumentWithTables(baseDoc, tables) : baseDoc,
        isExplicitNarrative: true,
      };
    }
  }

  const rawNarrativeText = narrativeCandidates
    .filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
    .join('\n\n')
    .trim();

  if (rawNarrativeText || tables.length > 0) {
    const doc = buildDefaultMissionStepReportDocument(
      {
        id: 'case52-doc',
        label,
        nodeType: 'document',
        isMissionStep: true,
        phase: phase || 'Architecture & Conception',
        reference: reference || 'C52-DOC',
        norme: norme || 'Normes CRIPP',
      },
      tables,
      'E-audit Client',
      rawNarrativeText || undefined
    );
    return {
      document: doc,
      isExplicitNarrative: Boolean(rawNarrativeText),
    };
  }

  return { document: null, isExplicitNarrative: false };
}

function buildCase52FormatBadge(preferredFormat: Case52PreferredFormat | undefined, designMode: Case52DesignMode, tables: ParsedBaseTable[], sheetCount: number): string {
  const withDesign = designMode === 'with-design' || (designMode !== 'without-design' && tables.some((t) => hasActiveDesignModeling(t)));
  if (preferredFormat === 'excel-multi' || sheetCount > 1) {
    return withDesign ? 'Excel · Multi-onglets + Design' : 'Excel · Multi-onglets';
  }
  if (preferredFormat === 'excel') {
    return withDesign ? 'Excel + Design (.xlsx)' : 'Excel (.xlsx)';
  }
  if (preferredFormat === 'word-report') {
    return withDesign ? 'Word · Rapport + Design' : 'Word · Rapport';
  }
  return withDesign ? 'Word · Tables + Design' : 'Word · Tables';
}

function buildGroupedSyntheseTable(
  title: string,
  rowsObj: Array<Record<string, unknown>>,
  id: string
): ParsedBaseTable | null {
  if (!Array.isArray(rowsObj) || rowsObj.length === 0) return null;

  interface LeafColSpec {
    groupName: string | null;
    rawKey: string;
    label: string;
    parentKey: string | null;
  }

  const specs: LeafColSpec[] = [];
  const seenLeafKeys = new Set<string>();

  for (const row of rowsObj) {
    if (!row || typeof row !== 'object') continue;
    for (const [k, v] of Object.entries(row)) {
      if (v && typeof v === 'object' && !Array.isArray(v)) {
        for (const subKey of Object.keys(v as Record<string, unknown>)) {
          const uniq = `${k}::${subKey}`;
          if (seenLeafKeys.has(uniq)) continue;
          seenLeafKeys.add(uniq);
          const displayLabel =
            /^nombre de recommandations$/i.test(subKey.trim()) ? 'Nb recos' : subKey;
          specs.push({
            groupName: k,
            rawKey: subKey,
            label: displayLabel,
            parentKey: k,
          });
        }
      } else {
        const uniq = `::${k}`;
        if (seenLeafKeys.has(uniq)) continue;
        seenLeafKeys.add(uniq);
        specs.push({
          groupName: null,
          rawKey: k,
          label: k,
          parentKey: null,
        });
      }
    }
  }

  if (specs.length === 0) return null;

  const headers = specs.map((s) => s.label);
  const rows = rowsObj.map((row) =>
    specs.map((spec) => {
      const val = spec.parentKey
        ? ((row?.[spec.parentKey] as Record<string, unknown> | undefined)?.[spec.rawKey])
        : row?.[spec.rawKey];
      if (val === null || val === undefined) return '';
      if (Array.isArray(val)) return val.map((x) => String(x ?? '').trim()).filter(Boolean).join(', ');
      if (typeof val === 'object') return formatMarkdownCellValue(val);
      return String(val);
    })
  );

  const hasGroups = specs.some((s) => s.groupName !== null);
  let headerRows: TableHeaderCell[][] | undefined;
  if (hasGroups) {
    const row0: TableHeaderCell[] = [];
    const row1: TableHeaderCell[] = [];
    let c = 0;
    while (c < specs.length) {
      const grp = specs[c].groupName;
      if (!grp) {
        row0.push({ label: specs[c].label, colIndex: c, colSpan: 1, rowSpan: 2 });
        c += 1;
        continue;
      }
      let end = c + 1;
      while (end < specs.length && specs[end].groupName === grp) {
        end += 1;
      }
      row0.push({ label: grp, colIndex: c, colSpan: end - c, rowSpan: 1 });
      for (let k = c; k < end; k += 1) {
        row1.push({ label: specs[k].label, colIndex: k, colSpan: 1, rowSpan: 1 });
      }
      c = end;
    }
    headerRows = [row0, row1];
  }

  return {
    id,
    title,
    headers,
    rows,
    ...(headerRows ? { headerRows, designMode: 'with-design' as const } : {}),
  };
}

function kvObjectToCleanTable(
  title: string,
  obj: Record<string, unknown>,
  id: string
): ParsedBaseTable | null {
  const entries = Object.entries(obj);
  if (entries.length === 0) return null;
  return {
    id,
    title,
    headers: ['Rubrique', 'Contenu'],
    rows: entries.map(([k, v]) => {
      if (Array.isArray(v)) {
        const joined = v
          .map((item) => {
            if (item && typeof item === 'object') {
              return Object.entries(item as Record<string, unknown>)
                .map(([ik, iv]) => `${ik}: ${String(iv ?? '')}`)
                .join(' — ');
            }
            return String(item ?? '').trim();
          })
          .filter(Boolean)
          .join('\n');
        return [k, joined || 'Non renseigné'];
      }
      if (v && typeof v === 'object') {
        return [k, formatMarkdownCellValue(v)];
      }
      return [k, String(v ?? 'Non renseigné')];
    }),
  };
}

function tryBuildAuditOrCacReportDocTemplate(params: {
  effectiveObj: Record<string, unknown>;
  etapeName: string;
  phase?: string;
  reference?: string;
  norme?: string;
  hints: Case52FormatHints;
  seq: number;
}): {
  content: string;
  format: 'case52_modele_document';
  preferredFormat: Case52PreferredFormat;
  designMode: Case52DesignMode;
  normeBadge: string;
  etapeName: string;
} | null {
  const { effectiveObj, etapeName, phase, reference, norme, hints, seq } = params;

  const etapeArrayKey = Object.keys(effectiveObj).find(
    (k) => Array.isArray(effectiveObj[k]) && looksLikeTableEntryArray(effectiveObj[k] as unknown[])
  );
  if (!etapeArrayKey) return null;

  const entries = effectiveObj[etapeArrayKey] as unknown[];
  const tableMap = new Map<string, { key: string; value: unknown }>();

  for (const entry of entries) {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
    for (const [k, v] of Object.entries(entry as Record<string, unknown>)) {
      if (isModelisationDesignKey(k)) continue;
      const lowerK = k.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
      tableMap.set(lowerK, { key: k, value: v });
    }
  }

  const findEntry = (pattern: RegExp): { key: string; value: unknown } | undefined => {
    for (const [normKey, entry] of tableMap.entries()) {
      if (pattern.test(normKey)) return entry;
    }
    return undefined;
  };

  const t1 = findEntry(/^table\s*1(?:\b|$)/);
  const t2Cover = findEntry(/^table\s*2\s*[-–:]\s*page\s*de\s*couverture/);
  const t3AuditPerimetre = findEntry(/^table\s*3\s*[-–:]\s*perimetre/);
  const t3CacRapport = findEntry(/^table\s*3\s*[-–:]\s*rapport/);
  const t4AuditEquipe = findEntry(/^table\s*4\s*[-–:]\s*equipe/);
  const t4CacEtats = findEntry(/^table\s*4\s*[-–:]\s*etats\s*financiers/);
  const t5AuditOpinion = findEntry(/^table\s*5\s*[-–:]\s*synthese\s*de\s*l.?opinion/);
  const t5CacNotes = findEntry(/^table\s*5\s*[-–:]\s*notes\s*aux\s*etats/);
  const t6Synthese = findEntry(/^table\s*6\s*[-–:]\s*synthese/);
  const t7Recos = findEntry(/^table\s*7\s*[-–:]\s*recos/);
  const tFrap = findEntry(/^table\s*[78]\s*[-–:]\s*frap/);
  const tVisas = findEntry(/^table\s*[89]\s*[-–:]\s*visas/);

  const isAuditReportShape = Boolean(t2Cover && (t3AuditPerimetre || t5AuditOpinion || (t6Synthese && tFrap && !t5CacNotes)));
  const isCacReportShape = Boolean(t2Cover && (t3CacRapport || t5CacNotes || t7Recos));
  if (!isAuditReportShape && !isCacReportShape) {
    return null;
  }

  const tables: ParsedBaseTable[] = [];
  const blocks: MissionStepDocBlock[] = [];
  let blkSeq = 0;

  const addHeading = (level: 1 | 2 | 3, text: string) => {
    const clean = text.trim();
    if (clean) blocks.push({ id: `rpt-h-${++blkSeq}`, type: 'heading', level, text: clean });
  };
  const addPara = (text: string, listType?: 'bullet' | 'numbered') => {
    const clean = text.trim();
    if (clean) blocks.push({ id: `rpt-p-${++blkSeq}`, type: 'paragraph', text: clean, ...(listType ? { listType } : {}) });
  };
  const addTable = (tbl: ParsedBaseTable | null) => {
    if (!tbl) return;
    tables.push(tbl);
    blocks.push({ id: `rpt-tbl-${++blkSeq}`, type: 'table', tableId: tbl.id, tableIndex: tables.length - 1 });
  };
  const addPageBreak = () => {
    blocks.push({ id: `rpt-pb-${++blkSeq}`, type: 'page-break' });
  };

  const t1Obj = t1?.value && typeof t1.value === 'object' && !Array.isArray(t1.value) ? (t1.value as Record<string, unknown>) : undefined;
  const coverObj = t2Cover?.value && typeof t2Cover.value === 'object' && !Array.isArray(t2Cover.value) ? (t2Cover.value as Record<string, unknown>) : undefined;

  // Page 1 : Couverture isolée + Reference, Statut, Date d'émission
  if (coverObj) {
    const coverCombined: Record<string, unknown> = { ...coverObj };
    if (t1Obj) {
      if (t1Obj.Reference !== undefined) coverCombined.Reference = t1Obj.Reference;
      if (t1Obj.Statut !== undefined) coverCombined.Statut = t1Obj.Statut;
      const dateEmission = t1Obj['Date d’émission'] ?? t1Obj["Date d'émission"] ?? t1Obj['Date d emission'];
      if (dateEmission !== undefined) coverCombined['Date d’émission'] = dateEmission;
    }
    const coverTitle = String(coverObj.Titre || etapeName || 'Rapport').trim();
    addHeading(1, coverTitle);
    addTable(kvObjectToCleanTable('Page de couverture', coverCombined, `rpt-s${seq}-cover`));
    addPageBreak();
  }

  const renderFrapItem = (rawFrap: unknown, idx: number, useAuditFrapTitle: boolean) => {
    if (!rawFrap || typeof rawFrap !== 'object') return;
    const f = rawFrap as Record<string, unknown>;
    const entete = (f.section_entete && typeof f.section_entete === 'object' ? f.section_entete : {}) as Record<string, unknown>;
    const ref = String(entete.Reference || `Frap-00${idx + 1}`).trim();
    const crit = String(entete.Criticité || '').trim();
    const intitule = String(f.section_intitule || ref).trim();
    const assertions = Array.isArray(entete.Assertions) ? entete.Assertions.map((x) => String(x)).filter(Boolean) : [];

    const titleText = useAuditFrapTitle
      ? `${idx + 1}. ${ref} — ${intitule}${crit ? ` [${crit}]` : ''}`
      : `${ref} — ${intitule}`;
    addHeading(2, titleText);

    const metaParts = [
      entete.Norme ? `Norme : ${String(entete.Norme)}` : '',
      entete['Note rattachée'] ? `Note rattachée : ${String(entete['Note rattachée'])}` : '',
      crit ? `Criticité : ${crit}` : '',
      assertions.length > 0 ? `Assertions concernées : ${assertions.join(', ')}` : '',
    ].filter(Boolean);
    if (metaParts.length > 0) addPara(metaParts.join(' · '));

    const obsList = Array.isArray(f.section_observation)
      ? f.section_observation
      : Array.isArray(f.section_observation_analyse)
        ? f.section_observation_analyse
        : typeof f.section_observation === 'string'
          ? [f.section_observation]
          : [];
    if (obsList.length > 0) {
      addHeading(3, 'Observation et analyse');
      obsList.forEach((p) => addPara(String(p ?? '')));
    }

    const constats = Array.isArray(f.section_constat) ? f.section_constat : [];
    if (constats.length > 0) {
      addHeading(3, 'Constat');
      constats.forEach((p) => addPara(String(p ?? ''), 'bullet'));
    }

    const causes = Array.isArray(f.section_causes_racines) ? f.section_causes_racines : [];
    if (causes.length > 0) {
      addHeading(3, 'Causes racines');
      causes.forEach((p) => addPara(String(p ?? ''), 'bullet'));
    }

    const risques = Array.isArray(f.section_risques) ? f.section_risques : [];
    if (risques.length > 0) {
      addHeading(3, 'Risques');
      risques.forEach((p) => addPara(String(p ?? ''), 'bullet'));
    }

    const planObj = (f.section_plan_action || f.section_recommandations) as Record<string, unknown> | undefined;
    if (planObj && typeof planObj === 'object') {
      addHeading(3, 'Recommandations et plan d’action');
      if (typeof planObj.Introduction === 'string' && planObj.Introduction.trim()) {
        addPara(planObj.Introduction);
      }
      if (Array.isArray(planObj.Recommandations) && planObj.Recommandations.length > 0) {
        addTable(
          recordRowsToParsedTable(
            `Plan d’action — ${ref}`,
            planObj.Recommandations as Array<Record<string, unknown>>,
            `rpt-s${seq}-frap-recos-${idx + 1}`
          )
        );
      }
    }

    if (typeof f.section_commentaires_audites === 'string' && f.section_commentaires_audites.trim()) {
      addHeading(3, 'Commentaires des audités');
      addPara(f.section_commentaires_audites);
    }
  };

  if (isAuditReportShape) {
    // Sommaire (Page 2)
    addHeading(1, 'Sommaire');
    addPara('1. Cadre de la mission et synthèse de l’opinion', 'bullet');
    addPara('2. Synthèse des constats et plans d’action', 'bullet');
    const frapArrForToc = Array.isArray(tFrap?.value) ? tFrap.value : [];
    frapArrForToc.forEach((fr, idx) => {
      const f = (fr && typeof fr === 'object' ? fr : {}) as Record<string, unknown>;
      const ent = (f.section_entete && typeof f.section_entete === 'object' ? f.section_entete : {}) as Record<string, unknown>;
      const ref = String(ent.Reference || `Frap-00${idx + 1}`);
      const crit = ent.Criticité ? ` (${String(ent.Criticité)})` : '';
      addPara(`3.${idx + 1} ${ref} — ${String(f.section_intitule || '')}${crit}`, 'bullet');
    });
    addPara('4. Visas et engagements d’exécution', 'bullet');
    addPageBreak();

    // Page 3 : Cadre de la mission et synthèse de l'opinion
    addHeading(1, 'Cadre de la mission et synthèse de l’opinion');
    if (t1Obj) addTable(kvObjectToCleanTable('Identification de la mission', t1Obj, `rpt-s${seq}-t1`));
    if (t3AuditPerimetre?.value && typeof t3AuditPerimetre.value === 'object' && !Array.isArray(t3AuditPerimetre.value)) {
      addTable(kvObjectToCleanTable('Périmètre et cadre', t3AuditPerimetre.value as Record<string, unknown>, `rpt-s${seq}-t3`));
    }
    if (t4AuditEquipe?.value && typeof t4AuditEquipe.value === 'object' && !Array.isArray(t4AuditEquipe.value)) {
      addTable(kvObjectToCleanTable('Équipe et destinataires', t4AuditEquipe.value as Record<string, unknown>, `rpt-s${seq}-t4`));
    }
    if (t5AuditOpinion?.value && typeof t5AuditOpinion.value === 'object' && !Array.isArray(t5AuditOpinion.value)) {
      addTable(kvObjectToCleanTable('Synthèse de l’opinion', t5AuditOpinion.value as Record<string, unknown>, `rpt-s${seq}-t5`));
    }

    // Page 4 : Synthèse des constats et plans d'action
    if (Array.isArray(t6Synthese?.value) && t6Synthese.value.length > 0) {
      addPageBreak();
      addHeading(1, 'Synthèse des constats et plans d’action');
      addTable(
        buildGroupedSyntheseTable(
          'Synthèse des constats et plans d’action',
          t6Synthese.value as Array<Record<string, unknown>>,
          `rpt-s${seq}-t6`
        )
      );
    }

    // Pages 5+ : FRAP détaillées (1 section par FRAP, hors tableau englobant)
    if (frapArrForToc.length > 0) {
      frapArrForToc.forEach((frapItem, fIdx) => {
        addPageBreak();
        if (fIdx === 0) addHeading(1, 'Fiches de Révélation et d’Analyse de Problème (FRAP détaillées)');
        renderFrapItem(frapItem, fIdx, true);
      });
    }

    // Dernière page : Visas
    if (tVisas?.value && typeof tVisas.value === 'object' && !Array.isArray(tVisas.value)) {
      addPageBreak();
      addHeading(1, 'Visas et engagements d’exécution');
      addTable(kvObjectToCleanTable('Visas et engagements', tVisas.value as Record<string, unknown>, `rpt-s${seq}-visas`));
    }
  } else {
    // CAC Report Shape
    if (t1Obj) addTable(kvObjectToCleanTable('Identification du rapport CAC', t1Obj, `rpt-s${seq}-t1`));

    if (t3CacRapport?.value && typeof t3CacRapport.value === 'object' && !Array.isArray(t3CacRapport.value)) {
      const rObj = t3CacRapport.value as Record<string, unknown>;
      addHeading(1, 'Rapport de l’auditeur indépendant');
      if (typeof rObj.Destinataire === 'string' && rObj.Destinataire.trim()) {
        addPara(rObj.Destinataire);
      }
      if (rObj.Introduction && typeof rObj.Introduction === 'object') {
        const intro = rObj.Introduction as Record<string, unknown>;
        addHeading(2, 'Introduction');
        if (typeof intro.Texte === 'string') addPara(intro.Texte);
        if (intro.Agrégats && typeof intro.Agrégats === 'object') {
          addTable(kvObjectToCleanTable('Agrégats financiers clés', intro.Agrégats as Record<string, unknown>, `rpt-s${seq}-agregats`));
        }
      }
      if (rObj['Responsabilité de la direction'] && typeof rObj['Responsabilité de la direction'] === 'object') {
        const respDir = rObj['Responsabilité de la direction'] as Record<string, unknown>;
        addHeading(2, 'Responsabilité de la direction');
        if (typeof respDir.Texte === 'string') addPara(respDir.Texte);
        if (Array.isArray(respDir.Composantes)) {
          respDir.Composantes.forEach((comp) => addPara(String(comp ?? ''), 'bullet'));
        }
      }
      if (Array.isArray(rObj['Responsabilité de l’auditeur'])) {
        addHeading(2, 'Responsabilité de l’auditeur');
        rObj['Responsabilité de l’auditeur'].forEach((p) => addPara(String(p ?? '')));
      }
      if (rObj.Opinion && typeof rObj.Opinion === 'object') {
        const op = rObj.Opinion as Record<string, unknown>;
        addHeading(2, `Opinion${op.Nature ? ` — ${String(op.Nature)}` : ''}`);
        if (op.Référentiel) addPara(`Référentiel comptable : ${String(op.Référentiel)}`);
        if (typeof op.Texte === 'string') addPara(op.Texte);
      }
      if (rObj.Signature && typeof rObj.Signature === 'object') {
        const sig = rObj.Signature as Record<string, unknown>;
        addHeading(2, 'Signature');
        addPara([sig.Cabinet, sig.Signataire, sig.Qualité, sig.Lieu && sig.Date ? `${String(sig.Lieu)}, le ${String(sig.Date)}` : sig.Lieu || sig.Date, sig.Adresse].filter(Boolean).join('\n'));
      }
      addPageBreak();
    }

    if (Array.isArray(t4CacEtats?.value) && t4CacEtats.value.length > 0) {
      addHeading(1, 'États financiers annuels');
      addTable(
        recordRowsToParsedTable(
          'États financiers annuels',
          t4CacEtats.value as Array<Record<string, unknown>>,
          `rpt-s${seq}-etats`
        )
      );
      addPageBreak();
    }

    const recosList = Array.isArray(t7Recos?.value) ? t7Recos.value : [];
    const frapList = Array.isArray(tFrap?.value) ? tFrap.value : [];
    const recosByRef = new Map<string, Record<string, unknown>>();
    const frapByRef = new Map<string, { item: Record<string, unknown>; idx: number }>();
    const renderedRefs = new Set<string>();

    recosList.forEach((r) => {
      if (!r || typeof r !== 'object') return;
      const rec = r as Record<string, unknown>;
      const ent = (rec.section_entete && typeof rec.section_entete === 'object' ? rec.section_entete : {}) as Record<string, unknown>;
      if (typeof ent.Reference === 'string' && ent.Reference.trim()) {
        recosByRef.set(ent.Reference.trim(), rec);
      }
    });
    frapList.forEach((f, idx) => {
      if (!f || typeof f !== 'object') return;
      const rec = f as Record<string, unknown>;
      const ent = (rec.section_entete && typeof rec.section_entete === 'object' ? rec.section_entete : {}) as Record<string, unknown>;
      if (typeof ent.Reference === 'string' && ent.Reference.trim()) {
        frapByRef.set(ent.Reference.trim(), { item: rec, idx });
      }
    });

    const renderRecoItem = (rec: Record<string, unknown>, rIdx: number) => {
      const ent = (rec.section_entete && typeof rec.section_entete === 'object' ? rec.section_entete : {}) as Record<string, unknown>;
      const ref = String(ent.Reference || `Recos-${rIdx + 1}`).trim();
      const intitule = String(rec.section_intitule || ref).trim();
      addHeading(3, `Recommandation comptable — ${ref} : ${intitule}`);
      const metaLine = [ent.Nature, ent.Norme, ent.Méthode, ent['Note rattachée'] ? `Note : ${String(ent['Note rattachée'])}` : ''].filter(Boolean).join(' · ');
      if (metaLine) addPara(metaLine);
      if (typeof rec.section_description === 'string' && rec.section_description.trim()) {
        addPara(`Procédure mise en œuvre : ${rec.section_description}`);
      }
      if (typeof rec.section_observation === 'string' && rec.section_observation.trim()) {
        addPara(`Observation : ${rec.section_observation}`);
      }
      if (typeof rec.section_ajustement_reclassement === 'string' && rec.section_ajustement_reclassement.trim()) {
        addPara(`Ajustement / Reclassement : ${rec.section_ajustement_reclassement}`);
      }
      if (Array.isArray(rec.section_regularisation_comptable) && rec.section_regularisation_comptable.length > 0) {
        addTable(
          recordRowsToParsedTable(
            `Écritures de régularisation — ${ref}`,
            rec.section_regularisation_comptable as Array<Record<string, unknown>>,
            `rpt-s${seq}-reg-${rIdx + 1}-${blkSeq}`
          )
        );
      }
    };

    if (Array.isArray(t5CacNotes?.value) && t5CacNotes.value.length > 0) {
      addHeading(1, 'Notes aux états financiers annuels');
      (t5CacNotes.value as unknown[]).forEach((rawNote) => {
        if (!rawNote || typeof rawNote !== 'object') return;
        const n = rawNote as Record<string, unknown>;
        const nNo = String(n.no || '').trim();
        const nTitle = String(n.Titre || '').trim();
        addHeading(2, `Note ${nNo}${nTitle ? ` — ${nTitle}` : ''}`);
        if (typeof n.Contenu === 'string' && n.Contenu.trim()) addPara(n.Contenu);
        if (Array.isArray(n['Sous-notes'])) {
          n['Sous-notes'].forEach((rawSub) => {
            if (!rawSub || typeof rawSub !== 'object') return;
            const sn = rawSub as Record<string, unknown>;
            addHeading(3, `${String(sn.no || '')} ${String(sn.Titre || '')}`.trim());
            if (typeof sn.Contenu === 'string' && sn.Contenu.trim()) addPara(sn.Contenu);
          });
        }
        const attached = Array.isArray(n['Constats rattachés']) ? n['Constats rattachés'] : [];
        attached.forEach((rawRef, aIdx) => {
          const refStr = String(rawRef || '').trim();
          if (!refStr) return;
          renderedRefs.add(refStr);
          const recoMatch = recosByRef.get(refStr);
          if (recoMatch) {
            renderRecoItem(recoMatch, aIdx);
            return;
          }
          const frapMatch = frapByRef.get(refStr);
          if (frapMatch) {
            renderFrapItem(frapMatch.item, frapMatch.idx, false);
          }
        });
      });
    }

    // Any Recos/FRAP not referenced inside table 5 notes
    recosList.forEach((r, idx) => {
      if (!r || typeof r !== 'object') return;
      const rec = r as Record<string, unknown>;
      const ent = (rec.section_entete && typeof rec.section_entete === 'object' ? rec.section_entete : {}) as Record<string, unknown>;
      const refStr = String(ent.Reference || '').trim();
      if (!refStr || !renderedRefs.has(refStr)) renderRecoItem(rec, idx);
    });
    frapList.forEach((f, idx) => {
      if (!f || typeof f !== 'object') return;
      const rec = f as Record<string, unknown>;
      const ent = (rec.section_entete && typeof rec.section_entete === 'object' ? rec.section_entete : {}) as Record<string, unknown>;
      const refStr = String(ent.Reference || '').trim();
      if (!refStr || !renderedRefs.has(refStr)) renderFrapItem(rec, idx, false);
    });

    if (Array.isArray(t6Synthese?.value) && t6Synthese.value.length > 0) {
      addPageBreak();
      addHeading(1, 'Synthèse des constats et plans d’action');
      addTable(
        buildGroupedSyntheseTable(
          'Synthèse des constats et plans d’action',
          t6Synthese.value as Array<Record<string, unknown>>,
          `rpt-s${seq}-t6`
        )
      );
    }

    if (tVisas?.value && typeof tVisas.value === 'object' && !Array.isArray(tVisas.value)) {
      addPageBreak();
      addHeading(1, 'Visas et signature');
      addTable(kvObjectToCleanTable('Visas et signature', tVisas.value as Record<string, unknown>, `rpt-s${seq}-visas`));
    }
  }

  if (blocks.length === 0 && tables.length === 0) {
    return null;
  }

  const label = etapeName || (isCacReportShape ? 'Rapport CAC' : 'Rapport final');
  const normalizedTables = normalizeWorkflowBaseTables(tables);
  const baseDoc: MissionStepDocumentData = {
    headerText: `Logiciel E-audit Pro – ${label}`,
    footerText: 'Automatisez vos activités d’audit, risques et contrôles · E-audit Client',
    blocks,
    updatedAt: Date.now(),
  };
  const prefFormat: Case52PreferredFormat = hints.preferredFormat || 'word-report';
  const effDesignMode: Case52DesignMode = hints.hasExplicitDesign ? hints.designMode : 'with-design';
  const badge = buildCase52FormatBadge(prefFormat, effDesignMode, normalizedTables, 0);

  const payload: Case52DocTemplateOutput = {
    nodeMeta: {
      id: `case52-step-${seq}`,
      label,
      phase,
      reference,
      norme: norme || badge,
      preferredFormat: prefFormat,
      designMode: effDesignMode,
    },
    tables: normalizedTables,
    document: baseDoc,
    initialViewMode: 'document',
  };

  return {
    content: `__DOC_TEMPLATE__${JSON.stringify(payload)}`,
    format: 'case52_modele_document',
    preferredFormat: prefFormat,
    designMode: effDesignMode,
    normeBadge: payload.nodeMeta.norme || badge,
    etapeName: label,
  };
}

function buildCase52DocTemplateSectionResult(params: {
  item: Record<string, unknown>;
  dataObj?: Record<string, unknown> | null;
  etapeName: string;
  phase?: string;
  reference?: string;
  norme?: string;
  seq: number;
}): {
  content: string;
  format: 'case52_modele_document';
  preferredFormat: Case52PreferredFormat;
  designMode: Case52DesignMode;
  normeBadge: string;
  etapeName: string;
} | null {
  const { item, dataObj, seq } = params;
  let { etapeName, phase, reference, norme } = params;
  const hints = resolveCase52FormatHints(item, dataObj);
  const effectiveObj = dataObj || item;

  // 1. Pass-through or normalize existing __DOC_TEMPLATE__ string
  for (const rawStr of [item.content, item.output, item.markdown]) {
    if (typeof rawStr === 'string' && rawStr.trim().startsWith('__DOC_TEMPLATE__')) {
      try {
        const parsed = JSON.parse(rawStr.trim().slice('__DOC_TEMPLATE__'.length)) as Case52DocTemplateOutput;
        let tables = normalizeWorkflowBaseTables(Array.isArray(parsed.tables) ? parsed.tables : []);
        const dMode = hints.hasExplicitDesign ? hints.designMode : (parsed.nodeMeta?.designMode || hints.designMode);
        if (dMode === 'without-design') tables = stripDesignModelingFromTables(tables);
        else if (dMode === 'with-design') tables = applyDesignModelingToTables(tables, hints.designPreset);
        const prefFormat: Case52PreferredFormat =
          hints.preferredFormat ||
          parsed.nodeMeta?.preferredFormat ||
          (parsed.initialViewMode === 'document' ? 'word-report' : tables.some((t) => Boolean(t.sheetName?.trim())) ? 'excel-multi' : 'word-tables');
        const distinctSheets = new Set(tables.map((t) => t.sheetName?.trim()).filter(Boolean));
        if (prefFormat === 'excel-multi' && distinctSheets.size <= 1 && tables.length > 1) {
          tables = tables.map((t, idx) => ({ ...t, sheetName: t.sheetName?.trim() || t.title || `Onglet ${idx + 1}`, sheetIndex: idx }));
        }
        const badge = buildCase52FormatBadge(prefFormat, dMode, tables, distinctSheets.size);
        const payload: Case52DocTemplateOutput = {
          nodeMeta: {
            id: parsed.nodeMeta?.id || `case52-step-${seq}`,
            label: parsed.nodeMeta?.label || etapeName || `Étape ${seq}`,
            phase: parsed.nodeMeta?.phase || phase,
            reference: parsed.nodeMeta?.reference || reference,
            norme: parsed.nodeMeta?.norme || norme || badge,
            preferredFormat: prefFormat,
            designMode: dMode,
          },
          tables,
          document: parsed.document ? syncDocumentWithTables(parsed.document, tables) : parsed.document,
          initialViewMode: prefFormat === 'word-report' ? 'document' : 'tables',
        };
        return {
          content: `__DOC_TEMPLATE__${JSON.stringify(payload)}`,
          format: 'case52_modele_document',
          preferredFormat: prefFormat,
          designMode: dMode,
          normeBadge: payload.nodeMeta.norme || badge,
          etapeName: payload.nodeMeta.label,
        };
      } catch {
        // Fallback to structured builders below
      }
    }
  }

  // 2. Check multi-sheet containers (sheets / onglets / worksheets / tabs / "Onglet X" keys, direct or nested under "Etape mission - ...")
  const unwrappedContainer = unwrapNamedStepContainer(effectiveObj);
  const containerObj = unwrappedContainer.inner;

  const sheetArrayCandidate =
    containerObj.sheets ??
    containerObj.onglets ??
    containerObj.worksheets ??
    containerObj.tabs ??
    effectiveObj.sheets ??
    effectiveObj.onglets ??
    effectiveObj.worksheets ??
    effectiveObj.tabs ??
    item.sheets ??
    item.onglets ??
    item.worksheets ??
    item.tabs;

  const namedOngletKeys = Object.keys(containerObj).filter((k) => /^(?:onglet|feuille|sheet|tab)[\s_-]*\d+(?:$|[\s_:-])/i.test(k));
  const collectedSheetEntries: Array<{ sheetName: string; payload: unknown }> = [];

  if (Array.isArray(sheetArrayCandidate) && sheetArrayCandidate.length > 0) {
    sheetArrayCandidate.forEach((entry, sIdx) => {
      if (!entry || typeof entry !== 'object') return;
      const sRec = entry as Record<string, unknown>;
      const sName = String(
        sRec["[Nom de l'onglet]"] || sRec["Nom de l'onglet"] || sRec.sheetName || sRec.onglet || sRec.feuille || sRec.name || sRec.title || `Onglet ${sIdx + 1}`
      ).trim();
      collectedSheetEntries.push({ sheetName: sName || `Onglet ${sIdx + 1}`, payload: sRec });
    });
  } else if (namedOngletKeys.length > 0) {
    namedOngletKeys.forEach((key, sIdx) => {
      const val = containerObj[key];
      const sRec = val && typeof val === 'object' && !Array.isArray(val) ? (val as Record<string, unknown>) : null;
      const sName = String(
        sRec?.["[Nom de l'onglet]"] || sRec?.["Nom de l'onglet"] || sRec?.sheetName || sRec?.name || sRec?.title || key || `Onglet ${sIdx + 1}`
      ).trim();
      collectedSheetEntries.push({ sheetName: sName, payload: val });
    });
  }

  if (collectedSheetEntries.length > 0) {
    const allTables: ParsedBaseTable[] = [];
    let anyDesignBlocks = false;
    collectedSheetEntries.forEach((sheetItem, sIdx) => {
      const sheetName = sheetItem.sheetName;
      if (Array.isArray(sheetItem.payload)) {
        const tbl = recordRowsToParsedTable(
          sheetName,
          sheetItem.payload as Array<Record<string, unknown>>,
          `c52-s${seq}-sh${sIdx + 1}`,
          sheetName,
          sIdx
        );
        if (tbl) {
          let finalTbl = tbl;
          if (hints.designMode === 'with-design') finalTbl = applyDesignModelingToTable(finalTbl, allTables.length, hints.designPreset);
          else if (hints.designMode === 'without-design') finalTbl = stripDesignModelingFromTables([finalTbl])[0];
          allTables.push(finalTbl);
        }
      } else if (sheetItem.payload && typeof sheetItem.payload === 'object') {
        const sObj = sheetItem.payload as Record<string, unknown>;
        const { tables: sheetTbls, hadDesignBlocks } = extractParsedTablesFromCase52Record(sObj, `c52-s${seq}-sh${sIdx + 1}`, {
          sheetName,
          sheetIndex: sIdx,
          designMode: hints.designMode,
          designPreset: hints.designPreset,
        });
        if (hadDesignBlocks) anyDesignBlocks = true;
        allTables.push(...sheetTbls);
      }
    });

    if (allTables.length > 0) {
      const effectiveDesignMode: Case52DesignMode =
        hints.hasExplicitDesign
          ? hints.designMode
          : anyDesignBlocks || allTables.some((t) => hasActiveDesignModeling(t))
            ? 'with-design'
            : hints.designMode;
      const finalTables =
        effectiveDesignMode === 'with-design'
          ? applyDesignModelingToTables(allTables, hints.designPreset)
          : effectiveDesignMode === 'without-design'
            ? stripDesignModelingFromTables(allTables)
            : allTables;
      const prefFormat: Case52PreferredFormat = hints.preferredFormat || (collectedSheetEntries.length > 1 ? 'excel-multi' : 'excel');
      const badge = buildCase52FormatBadge(prefFormat, effectiveDesignMode, finalTables, collectedSheetEntries.length);
      const label = etapeName || `Étape ${seq}`;
      const payload: Case52DocTemplateOutput = {
        nodeMeta: {
          id: `case52-step-${seq}`,
          label,
          phase,
          reference,
          norme: norme || badge,
          preferredFormat: prefFormat,
          designMode: effectiveDesignMode,
        },
        tables: finalTables,
        initialViewMode: 'tables',
      };
      return {
        content: `__DOC_TEMPLATE__${JSON.stringify(payload)}`,
        format: 'case52_modele_document',
        preferredFormat: prefFormat,
        designMode: effectiveDesignMode,
        normeBadge: payload.nodeMeta.norme || badge,
        etapeName: label,
      };
    }
  }

  // 2b. Check Page-based narrative documents (ex: "Etape mission - Lettre de mission": { "Page 1": { ... } })
  const namedPageKeys = Object.keys(containerObj).filter((k) => /^page[\s_-]*\d+(?:$|[\s_:-])/i.test(k));
  if (namedPageKeys.length > 0) {
    const pageTables: ParsedBaseTable[] = [];
    const docBlocks: MissionStepDocBlock[] = [];
    let blkSeq = 0;

    namedPageKeys.forEach((pageKey, pIdx) => {
      if (pIdx > 0) {
        docBlocks.push({ id: `page-pb-${++blkSeq}`, type: 'page-break' });
      }
      const rawPage = containerObj[pageKey];
      if (!rawPage || typeof rawPage !== 'object' || Array.isArray(rawPage)) {
        if (typeof rawPage === 'string' && rawPage.trim()) {
          docBlocks.push({ id: `page-p-${++blkSeq}`, type: 'paragraph', text: rawPage.trim() });
        }
        return;
      }
      const pageObj = rawPage as Record<string, unknown>;
      const metaDoc = pageObj.metadonnees_document as Record<string, unknown> | undefined;
      if (metaDoc && typeof metaDoc === 'object') {
        const inst = String(metaDoc.institution || '').trim();
        const dir = String(metaDoc.direction_emettrice || '').trim();
        const nat = String(metaDoc.nature_document || '').trim();
        const ref = String(metaDoc.reference || '').trim();
        const lieuDate = String(metaDoc.lieu_et_date || '').trim();
        if (inst) docBlocks.push({ id: `page-h-${++blkSeq}`, type: 'heading', level: 1, text: inst });
        if (dir) docBlocks.push({ id: `page-h-${++blkSeq}`, type: 'heading', level: 2, text: dir });
        if (nat) docBlocks.push({ id: `page-h-${++blkSeq}`, type: 'heading', level: 2, text: nat });
        const metaLine = [ref ? `Réf. : ${ref}` : '', lieuDate].filter(Boolean).join('  |  ');
        if (metaLine) docBlocks.push({ id: `page-p-${++blkSeq}`, type: 'paragraph', text: metaLine });
      }

      for (const [k, v] of Object.entries(pageObj)) {
        if (k === '[Page]' || k === 'metadonnees_document' || k === 'directives_style_mises_en_oeuvre') continue;
        if (k.startsWith('[') && k.endsWith(']') && Array.isArray(v) && v.length > 0 && v[0] && typeof v[0] === 'object') {
          const tblId = `c52-s${seq}-p${pIdx + 1}-t${pageTables.length + 1}`;
          const tbl = recordRowsToParsedTable(k.replace(/^\[+|\]+$/g, '').trim(), v as Array<Record<string, unknown>>, tblId);
          if (tbl) {
            pageTables.push(tbl);
            docBlocks.push({ id: `page-tbl-${++blkSeq}`, type: 'table', tableId: tbl.id, tableIndex: pageTables.length - 1 });
          }
          continue;
        }
        if (typeof v === 'string' && v.trim()) {
          v.split(/\n{2,}/).forEach((chunk) => {
            const c = chunk.trim();
            if (c) docBlocks.push({ id: `page-p-${++blkSeq}`, type: 'paragraph', text: c });
          });
          continue;
        }
        if (v && typeof v === 'object' && !Array.isArray(v)) {
          const rec = v as Record<string, unknown>;
          if (k === 'signataire') {
            const sigLines = [rec.nom, rec.titre, rec.institution, rec.mentions_ordre]
              .map((x) => String(x || '').trim())
              .filter(Boolean);
            if (sigLines.length > 0) {
              docBlocks.push({ id: `page-sig-${++blkSeq}`, type: 'paragraph', text: sigLines.join('\n') });
            }
          } else {
            for (const subVal of Object.values(rec)) {
              if (typeof subVal === 'string' && subVal.trim()) {
                subVal.split(/\n{2,}/).forEach((chunk) => {
                  const c = chunk.trim();
                  if (c) docBlocks.push({ id: `page-p-${++blkSeq}`, type: 'paragraph', text: c });
                });
              } else if (Array.isArray(subVal)) {
                subVal.forEach((itemVal) => {
                  const txt = String(itemVal || '').trim();
                  if (txt) docBlocks.push({ id: `page-b-${++blkSeq}`, type: 'paragraph', text: txt, listType: 'bullet' });
                });
              }
            }
          }
        }
      }
    });

    if (docBlocks.length > 0) {
      const normalizedPageTables = normalizeWorkflowBaseTables(pageTables);
      const label = etapeName || `Étape ${seq}`;
      const baseDoc: MissionStepDocumentData = {
        headerText: `Logiciel E-audit Pro – ${label}`,
        footerText: 'Automatisez vos activités d’audit, risques et contrôles · E-audit Client',
        blocks: docBlocks,
        updatedAt: Date.now(),
      };
      const syncedDoc = normalizedPageTables.length > 0 ? syncDocumentWithTables(baseDoc, normalizedPageTables) : baseDoc;
      const prefFormat: Case52PreferredFormat = hints.preferredFormat || 'word-report';
      const badge = buildCase52FormatBadge(prefFormat, hints.designMode, normalizedPageTables, 0);
      const payload: Case52DocTemplateOutput = {
        nodeMeta: {
          id: `case52-step-${seq}`,
          label,
          phase,
          reference,
          norme: norme || badge,
          preferredFormat: prefFormat,
          designMode: hints.designMode,
        },
        tables: normalizedPageTables,
        document: syncedDoc,
        initialViewMode: 'document',
      };
      return {
        content: `__DOC_TEMPLATE__${JSON.stringify(payload)}`,
        format: 'case52_modele_document',
        preferredFormat: prefFormat,
        designMode: hints.designMode,
        normeBadge: payload.nodeMeta.norme || badge,
        etapeName: label,
      };
    }
  }

  // 2c. Check structured Audit Report / CAC Report step arrays ("table 2 - Page de couverture" + "table 6 - Synthèse" / "table 7 - ..." / "table 3 - Rapport de l’auditeur indépendant")
  const structuredReportResult = tryBuildAuditOrCacReportDocTemplate({
    effectiveObj,
    etapeName,
    phase,
    reference,
    norme,
    hints,
    seq,
  });
  if (structuredReportResult) {
    return structuredReportResult;
  }

  // 3. Extract flat / structured tables + check narrative report or explicit complex formats
  const { tables: extractedTables, hadDesignBlocks } = extractParsedTablesFromCase52Record(effectiveObj, `c52-s${seq}`, {
    designMode: hints.designMode,
    designPreset: hints.designPreset,
  });

  const narrativeCheck = buildCase52NarrativeDocument({
    item,
    dataObj: effectiveObj,
    etapeName: etapeName || `Étape ${seq}`,
    tables: extractedTables,
    phase,
    reference,
    norme,
  });

  const isComplexByStructure =
    hasComplexCase52Structure(effectiveObj) ||
    hasComplexCase52Structure(item) ||
    narrativeCheck.isExplicitNarrative ||
    hadDesignBlocks;

  if (!hints.hasExplicitFormat && !hints.hasExplicitDesign && !isComplexByStructure) {
    return null;
  }

  let finalTables = extractedTables;
  const distinctSheets = new Set(finalTables.map((t) => t.sheetName?.trim()).filter(Boolean));
  const resolvedPref: Case52PreferredFormat =
    hints.preferredFormat ||
    (distinctSheets.size > 1
      ? 'excel-multi'
      : narrativeCheck.isExplicitNarrative
        ? 'word-report'
        : 'word-tables');

  if (resolvedPref === 'excel-multi' && distinctSheets.size <= 1 && finalTables.length > 1) {
    finalTables = finalTables.map((t, idx) => ({
      ...t,
      sheetName: t.sheetName?.trim() || t.title || `Onglet ${idx + 1}`,
      sheetIndex: idx,
    }));
  }

  const effectiveDesignMode: Case52DesignMode =
    hints.hasExplicitDesign
      ? hints.designMode
      : hadDesignBlocks || finalTables.some((t) => hasActiveDesignModeling(t))
        ? 'with-design'
        : hints.designMode;

  if (effectiveDesignMode === 'with-design') {
    finalTables = applyDesignModelingToTables(finalTables, hints.designPreset);
  } else if (effectiveDesignMode === 'without-design') {
    finalTables = stripDesignModelingFromTables(finalTables);
  }

  const finalDocument =
    resolvedPref === 'word-report'
      ? buildCase52NarrativeDocument({
          item,
          dataObj: effectiveObj,
          etapeName: etapeName || `Étape ${seq}`,
          tables: finalTables,
          phase,
          reference,
          norme,
        }).document
      : undefined;

  if (finalTables.length === 0 && !finalDocument) {
    return null;
  }

  const finalDistinctSheets = new Set(finalTables.map((t) => t.sheetName?.trim()).filter(Boolean));
  const badge = buildCase52FormatBadge(resolvedPref, effectiveDesignMode, finalTables, finalDistinctSheets.size);
  const label = etapeName || `Étape ${seq}`;

  const payload: Case52DocTemplateOutput = {
    nodeMeta: {
      id: `case52-step-${seq}`,
      label,
      phase,
      reference,
      norme: norme || badge,
      preferredFormat: resolvedPref,
      designMode: effectiveDesignMode,
    },
    tables: finalTables,
    ...(finalDocument ? { document: finalDocument } : {}),
    initialViewMode: resolvedPref === 'word-report' ? 'document' : 'tables',
  };

  return {
    content: `__DOC_TEMPLATE__${JSON.stringify(payload)}`,
    format: 'case52_modele_document',
    preferredFormat: resolvedPref,
    designMode: effectiveDesignMode,
    normeBadge: payload.nodeMeta.norme || badge,
    etapeName: label,
  };
}

function unwrapSingleDataOutputValue(rawVal: unknown, depth = 0): {
  fromDataIntegrale: boolean;
  items: unknown[];
} {
  if (depth > 4 || rawVal === null || rawVal === undefined) {
    return { fromDataIntegrale: false, items: [] };
  }

  let val: unknown = rawVal;
  if (typeof val === 'string') {
    const parsed = tryParseJsonString(val);
    if (parsed !== null && parsed !== undefined) {
      val = parsed;
    } else {
      return { fromDataIntegrale: false, items: [{ content: val }] };
    }
  }

  if (Array.isArray(val)) {
    if (looksLikeTableEntryArray(val)) {
      return { fromDataIntegrale: false, items: [{ data: { 'Etape mission - Document': val } }] };
    }
    const out: unknown[] = [];
    let anyDataIntegrale = false;
    for (const el of val) {
      if (el && typeof el === 'object' && !Array.isArray(el)) {
        const elRec = el as Record<string, unknown>;
        if ('Data_output' in elRec || 'data_output' in elRec || 'dataOutput' in elRec) {
          const inner = elRec.Data_output ?? elRec.data_output ?? elRec.dataOutput;
          const res = unwrapSingleDataOutputValue(inner, depth + 1);
          if (res.fromDataIntegrale) anyDataIntegrale = true;
          out.push(...res.items);
          continue;
        }
        if ('Data_integrale' in elRec) {
          let di = elRec.Data_integrale;
          if (typeof di === 'string') {
            const p = tryParseJsonString(di);
            if (p !== null) di = p;
          }
          if (Array.isArray(di)) {
            anyDataIntegrale = true;
            out.push(...di);
            continue;
          }
        }
      }
      out.push(el);
    }
    return { fromDataIntegrale: anyDataIntegrale, items: out };
  }

  if (val && typeof val === 'object') {
    const rec = val as Record<string, unknown>;
    if ('Data_integrale' in rec) {
      let di = rec.Data_integrale;
      if (typeof di === 'string') {
        const parsedDi = tryParseJsonString(di);
        if (parsedDi !== null) di = parsedDi;
      }
      if (Array.isArray(di)) {
        return { fromDataIntegrale: true, items: di };
      }
    }
    if ('Data_output' in rec || 'data_output' in rec || 'dataOutput' in rec) {
      return unwrapSingleDataOutputValue(rec.Data_output ?? rec.data_output ?? rec.dataOutput, depth + 1);
    }
    if ('data' in rec) {
      return { fromDataIntegrale: false, items: [rec] };
    }
    if (hasDirectDeliverableShape(rec)) {
      return { fromDataIntegrale: false, items: [{ data: rec }] };
    }
    return { fromDataIntegrale: false, items: [rec] };
  }

  return { fromDataIntegrale: false, items: [{ content: String(val) }] };
}

function extractDataOutputPayload(input: unknown): {
  found: boolean;
  fromDataIntegrale: boolean;
  items: unknown[];
} {
  if (Array.isArray(input)) {
    let found = false;
    let fromDataIntegrale = false;
    const collected: unknown[] = [];
    for (const entry of input) {
      if (entry && typeof entry === 'object' && !Array.isArray(entry)) {
        const rec = entry as Record<string, unknown>;
        if ('Data_output' in rec || 'data_output' in rec || 'dataOutput' in rec) {
          found = true;
          const rawDo = rec.Data_output ?? rec.data_output ?? rec.dataOutput;
          const res = unwrapSingleDataOutputValue(rawDo);
          if (res.fromDataIntegrale) fromDataIntegrale = true;
          collected.push(...res.items);
        }
      }
    }
    return { found, fromDataIntegrale, items: collected };
  }

  if (input && typeof input === 'object') {
    const rec = input as Record<string, unknown>;
    if ('Data_output' in rec || 'data_output' in rec || 'dataOutput' in rec) {
      const rawDo = rec.Data_output ?? rec.data_output ?? rec.dataOutput;
      const res = unwrapSingleDataOutputValue(rawDo);
      return { found: true, fromDataIntegrale: res.fromDataIntegrale, items: res.items };
    }
  }

  return { found: false, fromDataIntegrale: false, items: [] };
}

function formatNormalizedDeliverableSection(
  rawItem: Record<string, unknown>,
  seq: number,
  route?: N8nRouteResolution
): Case52SectionOutput {
  let item: Record<string, unknown> = rawItem;

  // Unwrap nested Data_output if present inside a section item
  if ('Data_output' in item || 'data_output' in item || 'dataOutput' in item) {
    const unwrapped = unwrapSingleDataOutputValue(item.Data_output ?? item.data_output ?? item.dataOutput);
    if (unwrapped.items.length > 0 && unwrapped.items[0] && typeof unwrapped.items[0] === 'object') {
      item = unwrapped.items[0] as Record<string, unknown>;
    }
  }

  let sectionContent = '';
  let sectionFormat: string | undefined;
  let etapeName = String(item.etape || item['Etape de mission'] || item.title || '').trim();
  let norme: string | undefined = typeof item.norme === 'string' && item.norme.trim() ? item.norme.trim() : undefined;
  let processus: string | undefined = typeof item.processus === 'string' && item.processus.trim() ? item.processus.trim() : undefined;
  let reference: string | undefined = typeof item.reference === 'string' && item.reference.trim() ? item.reference.trim() : undefined;
  let phase = typeof item.phase === 'string' ? item.phase : undefined;

  let resolvedData: unknown = item.data;
  if (typeof resolvedData === 'string') {
    const parsedData = tryParseJsonString(resolvedData);
    if (parsedData !== null) resolvedData = parsedData;
  }

  // Handle plain or fenced JSON inside item.output
  if (resolvedData === undefined && typeof item.output === 'string') {
    const parsedOutput = tryParseJsonString(item.output);
    if (parsedOutput && typeof parsedOutput === 'object') {
      if (!Array.isArray(parsedOutput) && 'data' in (parsedOutput as Record<string, unknown>)) {
        resolvedData = (parsedOutput as Record<string, unknown>).data;
      } else {
        resolvedData = parsedOutput;
      }
    }
  }

  // Handle direct deliverable object without `.data` wrapper
  if (resolvedData === undefined && hasDirectDeliverableShape(item)) {
    resolvedData = item;
  }

  const topHints = resolveCase52FormatHints(item, resolvedData && typeof resolvedData === 'object' && !Array.isArray(resolvedData) ? (resolvedData as Record<string, unknown>) : null);

  if (resolvedData && typeof resolvedData === 'object') {
    if (Array.isArray(resolvedData)) {
      if (looksLikeTableEntryArray(resolvedData)) {
        const wrapped = { [`Etape mission - ${etapeName || `Étape ${seq}`}`]: resolvedData };
        const meta = extractTable1Meta(wrapped);
        if (meta.etapeName) etapeName = meta.etapeName;
        norme = norme || meta.norme;
        processus = processus || meta.processus;
        reference = reference || meta.reference;
        phase = phase || meta.phase;
        const complexRes = buildCase52DocTemplateSectionResult({
          item,
          dataObj: wrapped,
          etapeName,
          phase,
          reference,
          norme,
          seq,
        });
        if (complexRes) {
          sectionContent = complexRes.content;
          sectionFormat = complexRes.format;
          norme = norme || complexRes.normeBadge;
        } else {
          sectionContent = convertStructuredDataToMarkdown(wrapped, {
            designMode: topHints.designMode,
            designPreset: topHints.designPreset,
          });
        }
      } else {
        const subNorm = normalizeN8nResponse(resolvedData, route, 1);
        sectionContent = subNorm.content;
      }
    } else {
      const dataObj = resolvedData as Record<string, unknown>;
      if ('Sous-section' in dataObj && 'Sub-items' in dataObj) {
        const subNorm = normalizeN8nResponse([dataObj], route, 1);
        sectionContent = subNorm.content;
        if (!etapeName) etapeName = String(dataObj['Sous-section'] || '').trim();
      } else if ('Etape mission - CIA' in dataObj) {
        const subNorm = normalizeN8nResponse([dataObj], route, 1);
        sectionContent = subNorm.content;
        if (!etapeName) etapeName = 'CIA QCM';
      } else {
        const meta = extractTable1Meta(dataObj);
        if (meta.etapeName) etapeName = meta.etapeName;
        norme = norme || meta.norme;
        processus = processus || meta.processus;
        reference = reference || meta.reference;
        phase = phase || meta.phase;

        const complexRes = buildCase52DocTemplateSectionResult({
          item,
          dataObj,
          etapeName,
          phase,
          reference,
          norme,
          seq,
        });

        const cartoKey = Object.keys(dataObj).find(
          (k) => k.toLowerCase().includes('etape') && k.toLowerCase().includes('cartographie')
        );
        if (complexRes && (topHints.hasExplicitFormat || topHints.hasExplicitDesign || hasComplexCase52Structure(dataObj) || hasComplexCase52Structure(item))) {
          sectionContent = complexRes.content;
          sectionFormat = complexRes.format;
          norme = norme || complexRes.normeBadge;
        } else if (cartoKey && Array.isArray(dataObj[cartoKey]) && (dataObj[cartoKey] as unknown[]).length >= 2) {
          sectionContent = `__HEATMAP_RISQUE_ACCORDION__${JSON.stringify([{ data: dataObj }])}`;
        } else if (complexRes) {
          sectionContent = complexRes.content;
          sectionFormat = complexRes.format;
          norme = norme || complexRes.normeBadge;
        } else {
          sectionContent = convertStructuredDataToMarkdown(dataObj, {
            designMode: topHints.designMode,
            designPreset: topHints.designPreset,
          });
        }
      }
    }
  } else {
    const complexRes = buildCase52DocTemplateSectionResult({
      item,
      dataObj: null,
      etapeName,
      phase,
      reference,
      norme,
      seq,
    });
    if (complexRes) {
      sectionContent = complexRes.content;
      sectionFormat = complexRes.format;
      norme = norme || complexRes.normeBadge;
    } else if (typeof item.markdown === 'string') {
      sectionContent = claraPapierTravailService.detectPapierTravail(item.markdown)
        ? claraPapierTravailService.process(item.markdown)
        : item.markdown;
    } else if (typeof item.output === 'string') {
      sectionContent = claraPapierTravailService.detectPapierTravail(item.output)
        ? claraPapierTravailService.process(item.output)
        : item.output;
    } else if (typeof item.content === 'string') {
      sectionContent = claraPapierTravailService.detectPapierTravail(item.content)
        ? claraPapierTravailService.process(item.content)
        : item.content;
    } else {
      const cmdText = buildCase53CommandText(item);
      sectionContent = cmdText ? `\`\`\`\n${cmdText}\n\`\`\`` : convertGenericStructureToMarkdown(item);
    }
  }

  if (!etapeName) etapeName = `Étape ${seq}`;
  const cmdNoNum = Number.parseInt(String(item.command || ''), 10);

  return {
    index: seq,
    title: `${seq}. ${etapeName}`,
    etapeName,
    commandeNo: Number.isFinite(cmdNoNum) ? cmdNoNum : seq,
    processus,
    reference,
    norme,
    phase,
    source: typeof item.source === 'string' ? item.source : undefined,
    content: sectionContent,
    format: sectionFormat || (sectionContent.startsWith('__') ? 'special_widget' : 'markdown'),
  };
}

function normalizeDataIntegralePayload(
  rawList: unknown[],
  route?: N8nRouteResolution
): NormalizedN8nResult {
  const isCase53 = route?.routeKey === 'workflow_command_builder' || route?.caseName === 'Case 53';

  if (isCase53) {
    const sections: Case52SectionOutput[] = rawList
      .filter((el): el is Record<string, unknown> => Boolean(el && typeof el === 'object'))
      .map((item, idx) => {
        const seq = idx + 1;
        const fields = (item.fields && typeof item.fields === 'object' ? item.fields : {}) as Record<string, unknown>;
        const etapeName =
          String(
            item.etape ||
              fields['Etape de mission'] ||
              item['Etape de mission'] ||
              item.command ||
              `Commande ${seq}`
          ).trim();
        const commandText = buildCase53CommandText(item);
        const content =
          item.data && typeof item.data === 'object'
            ? convertStructuredDataToMarkdown(item.data)
            : typeof item.content === 'string' && item.content.trim()
              ? item.content
              : commandText;
        const cmdNoNum = Number.parseInt(String(item.command || fields['Commande no'] || seq), 10);

        return {
          index: seq,
          title: `Command ${seq} — ${etapeName}`,
          etapeName,
          commandeNo: Number.isFinite(cmdNoNum) ? cmdNoNum : seq,
          processus: String(fields.Processus || item.processus || '').trim() || undefined,
          reference: String(fields.Reference || item.id || '').trim() || undefined,
          norme: String(fields.Norme || '').trim() || undefined,
          phase: String(item.phase || fields.Phase || '').trim() || undefined,
          source: typeof item.source === 'string' ? item.source : undefined,
          nature: String(item.nature || fields['Nature de [Etape de mission]'] || '').trim() || undefined,
          commandText,
          content,
          format: 'case53_command',
        };
      });

    return {
      content: `__CASE53_ACCORDION__${JSON.stringify({
        title: `Workflow Command Builder (${sections.length} commande${sections.length > 1 ? 's' : ''})`,
        sections,
      })}`,
      metadata: {
        format: 'case53_accordion',
        caseName: route?.caseName || 'Case 53',
        routeKey: route?.routeKey || 'workflow_command_builder',
        endpoint: route?.endpoint,
        totalSections: sections.length,
        rawN8nJson: rawList,
      },
    };
  }

  // Case 52 : Data_integrale -> un ou plusieurs livrables dans un menu accordéon
  const normalizedList: unknown[] = [];
  for (const el of rawList) {
    let cur = el;
    if (typeof cur === 'string') {
      const parsed = tryParseJsonString(cur);
      if (parsed !== null) cur = parsed;
    }
    if (cur && typeof cur === 'object' && !Array.isArray(cur)) {
      const rec = cur as Record<string, unknown>;
      if ('Data_integrale' in rec) {
        let di = rec.Data_integrale;
        if (typeof di === 'string') {
          const parsedDi = tryParseJsonString(di);
          if (parsedDi !== null) di = parsedDi;
        }
        if (Array.isArray(di)) {
          normalizedList.push(...di);
          continue;
        }
      }
      if ('Data_output' in rec || 'data_output' in rec || 'dataOutput' in rec) {
        const unwrapped = unwrapSingleDataOutputValue(rec.Data_output ?? rec.data_output ?? rec.dataOutput);
        if (unwrapped.items.length > 0) {
          normalizedList.push(...unwrapped.items);
          continue;
        }
      }
    }
    normalizedList.push(cur);
  }

  const objectItems = normalizedList.filter((el): el is Record<string, unknown> => Boolean(el && typeof el === 'object' && !Array.isArray(el)));
  const deliverableItems = objectItems.filter(
    (it) =>
      ('data' in it && it.data !== undefined && it.data !== null) ||
      typeof it.content === 'string' ||
      typeof it.output === 'string' ||
      typeof it.markdown === 'string' ||
      hasDirectDeliverableShape(it)
  );
  const chosenItems = deliverableItems.length > 0 ? deliverableItems : objectItems;

  const sections: Case52SectionOutput[] = chosenItems.map((item, idx) =>
    formatNormalizedDeliverableSection(item, idx + 1, route)
  );

  const accordionBaseTitle = (route?.caseName && CASE_ACCORDION_TITLES[route.caseName]) || 'Dossier d’audit intégral';

  return {
    content: `__CASE52_ACCORDION__${JSON.stringify({
      title: `${accordionBaseTitle} (${sections.length} étape${sections.length > 1 ? 's' : ''})`,
      sections,
    })}`,
    metadata: {
      format: 'case52_accordion',
      caseName: route?.caseName || 'Case 52',
      routeKey: route?.routeKey || 'architecture_conception_design',
      endpoint: route?.endpoint,
      totalSections: sections.length,
      rawN8nJson: rawList,
    },
  };
}

/**
 * Normalise toutes les reponses JSON/Markdown provenant des workflows n8n (Cases 1 a 61).
 */
export function normalizeN8nResponse(
  rawResult: unknown,
  route?: N8nRouteResolution,
  depth = 0
): NormalizedN8nResult {
  let result: unknown = rawResult;

  if (result === null || result === undefined || (typeof result === 'string' && !result.trim())) {
    return {
      content: SERVER_UNAVAILABLE_NOTIFICATION_TABLE,
      metadata: { error: 'Empty response from n8n', format: 'markdown', caseName: route?.caseName, routeKey: route?.routeKey },
    };
  }

  if (depth > 5) {
    return {
      content: convertGenericStructureToMarkdown(result),
      metadata: { format: 'generic_json', caseName: route?.caseName, routeKey: route?.routeKey, rawN8nJson: result },
    };
  }

  if (typeof result === 'string') {
    const trimmedStr = result.trim();
    if (trimmedStr.startsWith('__DOC_TEMPLATE__')) {
      const normalizedDoc = buildCase52DocTemplateSectionResult({
        item: { content: trimmedStr },
        dataObj: null,
        etapeName: '',
        seq: 1,
      });
      if (normalizedDoc) {
        if (isCase54To61(route) && depth === 0) {
          return normalizeDataIntegralePayload([{ content: normalizedDoc.content, etape: normalizedDoc.etapeName }], route);
        }
        return {
          content: normalizedDoc.content,
          metadata: {
            format: normalizedDoc.format,
            preferredFormat: normalizedDoc.preferredFormat,
            designMode: normalizedDoc.designMode,
            caseName: route?.caseName,
            routeKey: route?.routeKey,
            endpoint: route?.endpoint,
          },
        };
      }
    }
    const parsed = tryParseJsonString(result);
    if (parsed !== null) {
      result = parsed;
    } else {
      const text = claraPapierTravailService.detectPapierTravail(result)
        ? claraPapierTravailService.process(result)
        : result;
      if (isCase54To61(route) && depth === 0) {
        return normalizeDataIntegralePayload([{ content: text }], route);
      }
      return {
        content: text,
        metadata: {
          format: 'text',
          caseName: route?.caseName,
          routeKey: route?.routeKey,
          endpoint: route?.endpoint,
        },
      };
    }
  }

  // Format wrapper response.body[0] ou enveloppes callback (result / body / payload / json)
  if (result && typeof result === 'object' && !Array.isArray(result)) {
    const rec = result as Record<string, unknown>;
    if ('response' in rec) {
      const resp = rec.response as { body?: unknown[] } | undefined;
      if (resp && Array.isArray(resp.body) && resp.body.length > 0) {
        const firstBody = resp.body[0] as Record<string, unknown>;
        if (firstBody && typeof firstBody === 'object' && 'data' in firstBody) {
          result = [{ data: firstBody.data }];
        } else {
          result = resp.body;
        }
      }
    } else if (
      !('Data_integrale' in rec) &&
      !('Data_output' in rec) &&
      !('data_output' in rec) &&
      !('dataOutput' in rec) &&
      !('data' in rec) &&
      !('output' in rec) &&
      !('markdown' in rec)
    ) {
      let unwrapped: unknown = undefined;
      if (rec.result !== undefined) unwrapped = rec.result;
      else if (rec.body !== undefined) unwrapped = rec.body;
      else if (rec.payload !== undefined) unwrapped = rec.payload;
      else if (rec.json !== undefined) unwrapped = rec.json;
      if (unwrapped !== undefined) {
        if (typeof unwrapped === 'string') {
          const parsedInner = tryParseJsonString(unwrapped);
          result = parsedInner !== null ? parsedInner : unwrapped;
        } else {
          result = unwrapped;
        }
      }
    }
  }

  if (result && typeof result === 'object' && !Array.isArray(result)) {
    const errObj = result as Record<string, unknown>;
    if (
      (typeof errObj.error === 'string' || (typeof errObj.statusCode === 'number' && errObj.statusCode >= 400)) &&
      !('Data_integrale' in errObj) &&
      !('Data_output' in errObj) &&
      !('data_output' in errObj) &&
      !('dataOutput' in errObj) &&
      !('data' in errObj) &&
      !('output' in errObj) &&
      !('markdown' in errObj)
    ) {
      console.info('[n8n-router] Payload erreur n8n intercepté — retour Notification:', JSON.stringify(errObj).slice(0, 300));
      return {
        content: SERVER_UNAVAILABLE_NOTIFICATION_TABLE,
        metadata: {
          format: 'markdown',
          caseName: route?.caseName,
          routeKey: route?.routeKey,
          endpoint: route?.endpoint,
          error: String(errObj.message || errObj.error || errObj.statusCode),
        },
      };
    }
  }

  // Format Data_output (stringifié ou objet, dans un tableau [{ no, Date_heure, Data_output }] ou objet racine)
  const extractedDataOutput = extractDataOutputPayload(result);
  if (extractedDataOutput.found && extractedDataOutput.items.length > 0) {
    if (
      extractedDataOutput.fromDataIntegrale ||
      route?.caseName === 'Case 52' ||
      route?.caseName === 'Case 53' ||
      isCase54To61(route) ||
      extractedDataOutput.items.length > 1
    ) {
      return normalizeDataIntegralePayload(extractedDataOutput.items, route);
    }
    return normalizeN8nResponse(extractedDataOutput.items, route, depth + 1);
  }

  // Case 52, Case 53 & Cases 54-61 : Data_integrale (dans array[0] ou objet racine, tableau ou JSON stringifié)
  if (Array.isArray(result) && result.length > 0) {
    for (const item of result) {
      if (!item || typeof item !== 'object') continue;
      const rawDi = (item as Record<string, unknown>).Data_integrale;
      const parsedDi = typeof rawDi === 'string' ? tryParseJsonString(rawDi) : rawDi;
      if (Array.isArray(parsedDi)) {
        return normalizeDataIntegralePayload(parsedDi, route);
      }
    }
  }
  if (result && typeof result === 'object' && !Array.isArray(result) && 'Data_integrale' in result) {
    const rawDi = (result as Record<string, unknown>).Data_integrale;
    const parsedDi = typeof rawDi === 'string' ? tryParseJsonString(rawDi) : rawDi;
    if (Array.isArray(parsedDi)) {
      return normalizeDataIntegralePayload(parsedDi, route);
    }
  }

  // Cases 54 à 61 : Affichage systématique en menu accordéon multi-livrables (style Case 50 / Case 52)
  if (isCase54To61(route) && depth === 0) {
    // Déballer éventuellement un champ output stringifié contenant du JSON
    if (Array.isArray(result) && result.length === 1 && result[0] && typeof result[0] === 'object' && typeof (result[0] as Record<string, unknown>).output === 'string') {
      const parsedOut = tryParseJsonString((result[0] as Record<string, unknown>).output as string);
      if (parsedOut && typeof parsedOut === 'object') {
        return normalizeN8nResponse(parsedOut, route, 0);
      }
    }
    if (result && typeof result === 'object' && !Array.isArray(result) && typeof (result as Record<string, unknown>).output === 'string') {
      const parsedOut = tryParseJsonString((result as Record<string, unknown>).output as string);
      if (parsedOut && typeof parsedOut === 'object') {
        return normalizeN8nResponse(parsedOut, route, 0);
      }
    }
    if (Array.isArray(result) && result.length > 0) {
      return normalizeDataIntegralePayload(result, route);
    }
    if (result && typeof result === 'object' && !Array.isArray(result)) {
      return normalizeDataIntegralePayload([result], route);
    }
  }

  // Case 52 : prise en charge directe des formats complexes (Word Tables, Word Rapport, Excel, Excel Multi-onglets ± Design)
  if (route?.caseName === 'Case 52') {
    if (Array.isArray(result) && result.length > 1) {
      return normalizeDataIntegralePayload(result, route);
    }
    const singleCandidate =
      Array.isArray(result) && result.length === 1 && result[0] && typeof result[0] === 'object' && !Array.isArray(result[0])
        ? (result[0] as Record<string, unknown>)
        : result && typeof result === 'object' && !Array.isArray(result)
          ? (result as Record<string, unknown>)
          : null;

    if (singleCandidate) {
      let innerData = singleCandidate.data;
      if (typeof innerData === 'string') {
        const parsedInner = tryParseJsonString(innerData);
        if (parsedInner !== null) innerData = parsedInner;
      }
      const dataRecord = innerData && typeof innerData === 'object' && !Array.isArray(innerData)
        ? (innerData as Record<string, unknown>)
        : null;
      const hints = resolveCase52FormatHints(singleCandidate, dataRecord);
      const isComplex =
        hints.hasExplicitFormat ||
        hints.hasExplicitDesign ||
        hasComplexCase52Structure(singleCandidate) ||
        (dataRecord ? hasComplexCase52Structure(dataRecord) : false);

      if (isComplex) {
        const sec = formatNormalizedDeliverableSection(singleCandidate, 1, route);
        if (sec.content.startsWith('__DOC_TEMPLATE__')) {
          return {
            content: sec.content,
            metadata: {
              format: sec.format || 'case52_modele_document',
              caseName: route.caseName,
              routeKey: route.routeKey,
              endpoint: route.endpoint,
              preferredFormat: hints.preferredFormat,
              designMode: hints.designMode,
              rawN8nJson: result,
            },
          };
        }
      }
    }
  }

  // Output contenant du JSON (encapsule dans ```json ... ```, `json ... ou JSON brut { / [)
  if (Array.isArray(result) && result.length > 0 && result[0] && typeof result[0] === 'object') {
    const first = result[0] as Record<string, unknown>;
    if (typeof first.output === 'string') {
      const parsed = tryParseJsonString(first.output);
      if (parsed && typeof parsed === 'object') {
        if (
          !Array.isArray(parsed) &&
          'Data_integrale' in parsed &&
          Array.isArray((parsed as { Data_integrale: unknown[] }).Data_integrale)
        ) {
          return normalizeDataIntegralePayload((parsed as { Data_integrale: unknown[] }).Data_integrale, route);
        }
        if (!Array.isArray(parsed) && 'Sous-section' in (parsed as Record<string, unknown>)) {
          const arr = [parsed];
          const firstSection = String((parsed as Record<string, unknown>)['Sous-section'] || '');
          const isMethodo = /étape|etape|rôle|role/i.test(firstSection);
          return {
            content: `${isMethodo ? '__CIA_METHODO_ACCORDION__' : '__CIA_ACCORDION__'}${JSON.stringify(arr)}`,
            metadata: {
              format: isMethodo ? 'cia_methodo_accordion' : 'cia_accordion',
              caseName: route?.caseName,
              routeKey: route?.routeKey,
            },
          };
        }
        return normalizeN8nResponse(parsed, route, depth + 1);
      }
    }
  }

  if (result && typeof result === 'object' && !Array.isArray(result) && typeof (result as { output?: unknown }).output === 'string') {
    const parsed = tryParseJsonString((result as { output: string }).output);
    if (parsed && typeof parsed === 'object') {
      return normalizeN8nResponse(parsed, route, depth + 1);
    }
  }

  // Format NEW markdown
  if (Array.isArray(result) && result.length > 0 && result[0] && typeof result[0] === 'object' && 'markdown' in result[0]) {
    let md = String((result[0] as { markdown?: unknown }).markdown || '');
    if (claraPapierTravailService.detectPapierTravail(md)) md = claraPapierTravailService.process(md);
    return { content: md, metadata: { format: 'markdown_response', caseName: route?.caseName, routeKey: route?.routeKey } };
  }
  if (result && typeof result === 'object' && !Array.isArray(result) && 'markdown' in result) {
    let md = String((result as { markdown?: unknown }).markdown || '');
    if (claraPapierTravailService.detectPapierTravail(md)) md = claraPapierTravailService.process(md);
    return { content: md, metadata: { format: 'markdown_response', caseName: route?.caseName, routeKey: route?.routeKey } };
  }

  // Format Methodo Revision / Cadrage pedagogique
  if (Array.isArray(result) && result.length > 0) {
    const cadrage = result.find((it) => {
      if (!it || typeof it !== 'object') return false;
      return Object.keys(it as Record<string, unknown>).some((k) => /cadrage|pedagogique/i.test(k));
    }) as Record<string, unknown> | undefined;
    if (cadrage) {
      const secKey = Object.keys(cadrage).find((k) => /cadrage|pedagogique/i.test(k));
      const secData = secKey ? cadrage[secKey] : null;
      if (Array.isArray(secData) && secData[0] && typeof secData[0] === 'object' && 'Sous-section' in secData[0]) {
        return {
          content: `__METHODO_REVISION_ACCORDION__${JSON.stringify(secData)}`,
          metadata: { format: 'methodo_revision_accordion', caseName: route?.caseName, routeKey: route?.routeKey },
        };
      }
    }
  }

  // CIA QCM
  if (Array.isArray(result) && result.length > 0 && result[0] && typeof result[0] === 'object' && 'Etape mission - CIA' in result[0]) {
    return {
      content: `__CIA_QCM_ACCORDION__${JSON.stringify(result)}`,
      metadata: { format: 'cia_qcm_accordion', caseName: route?.caseName, routeKey: route?.routeKey },
    };
  }

  // Guide des commandes
  if (
    Array.isArray(result) &&
    result.length > 0 &&
    result[0] &&
    typeof result[0] === 'object' &&
    'data' in result[0] &&
    Array.isArray((result[0] as { data?: unknown }).data) &&
    ((result[0] as { data: unknown[] }).data[0] as Record<string, unknown> | undefined)?.['Sous-section']
  ) {
    return {
      content: `__GUIDE_COMMANDES_ACCORDION__${JSON.stringify(result)}`,
      metadata: { format: 'guide_commandes_accordion', caseName: route?.caseName, routeKey: route?.routeKey },
    };
  }

  // Heatmap risque
  if (Array.isArray(result) && result.length > 0 && result[0] && typeof result[0] === 'object' && 'data' in result[0]) {
    const rawD = (result[0] as { data?: unknown }).data;
    const d = (typeof rawD === 'string' ? tryParseJsonString(rawD) : rawD) as Record<string, unknown> | null;
    if (d && typeof d === 'object' && !Array.isArray(d)) {
      if (result.length > 1 && route?.caseName === 'Case 52') {
        return normalizeDataIntegralePayload(result, route);
      }
      const cartoKey = Object.keys(d).find((k) => k.toLowerCase().includes('etape') && k.toLowerCase().includes('cartographie'));
      if (cartoKey && Array.isArray(d[cartoKey]) && (d[cartoKey] as unknown[]).length >= 2) {
        return {
          content: `__HEATMAP_RISQUE_ACCORDION__${JSON.stringify([{ data: d }])}`,
          metadata: { format: 'heatmap_risque_accordion', caseName: route?.caseName, routeKey: route?.routeKey },
        };
      }
    }
  }

  // CIA Cours / Methodo Audit direct Sous-section / Sub-items
  if (
    Array.isArray(result) &&
    result.length > 0 &&
    result[0] &&
    typeof result[0] === 'object' &&
    'Sous-section' in result[0] &&
    'Sub-items' in result[0]
  ) {
    const firstSec = String((result[0] as Record<string, unknown>)['Sous-section'] || '');
    const isMethodoRev = /AA\d+|rapprochements|cadrage|audit|contrôle/i.test(firstSec) && route?.routeKey === 'methodo_revision';
    if (isMethodoRev) {
      return {
        content: `__METHODO_REVISION_ACCORDION__${JSON.stringify(result)}`,
        metadata: { format: 'methodo_revision_accordion', caseName: route?.caseName, routeKey: route?.routeKey },
      };
    }
    const isMethodo = /étape|etape/i.test(firstSec) || route?.routeKey === 'methodo_audit';
    return {
      content: `${isMethodo ? '__CIA_METHODO_ACCORDION__' : '__CIA_ACCORDION__'}${JSON.stringify(result)}`,
      metadata: { format: isMethodo ? 'cia_methodo_accordion' : 'cia_accordion', caseName: route?.caseName, routeKey: route?.routeKey },
    };
  }

  // Format 4A / 4B : objet ou array contenant "data"
  if (result && typeof result === 'object' && !Array.isArray(result) && 'data' in result) {
    const rawDataContent = (result as { data: unknown }).data;
    const dataContent = typeof rawDataContent === 'string' ? tryParseJsonString(rawDataContent) ?? rawDataContent : rawDataContent;
    if (dataContent && typeof dataContent === 'object' && !Array.isArray(dataContent)) {
      const cartoKey = Object.keys(dataContent as Record<string, unknown>).find(
        (k) => k.toLowerCase().includes('etape') && k.toLowerCase().includes('cartographie')
      );
      if (cartoKey && Array.isArray((dataContent as Record<string, unknown>)[cartoKey]) && ((dataContent as Record<string, unknown>)[cartoKey] as unknown[]).length >= 2) {
        return {
          content: `__HEATMAP_RISQUE_ACCORDION__${JSON.stringify([{ data: dataContent }])}`,
          metadata: { format: 'heatmap_risque_accordion', caseName: route?.caseName, routeKey: route?.routeKey, endpoint: route?.endpoint },
        };
      }
    }
    const content = convertStructuredDataToMarkdown(dataContent);
    return {
      content,
      metadata: {
        format: content.startsWith('__') ? 'special_widget' : 'programme_travail_data_object',
        caseName: route?.caseName,
        routeKey: route?.routeKey,
        endpoint: route?.endpoint,
        rawN8nJson: dataContent,
      },
    };
  }
  if (Array.isArray(result) && result.length > 0 && result[0] && typeof result[0] === 'object' && 'data' in result[0]) {
    if (result.length > 1 && route?.caseName === 'Case 52') {
      return normalizeDataIntegralePayload(result, route);
    }
    const rawDataContent = (result[0] as { data: unknown }).data;
    const dataContent = typeof rawDataContent === 'string' ? tryParseJsonString(rawDataContent) ?? rawDataContent : rawDataContent;
    if (Array.isArray(dataContent)) {
      return normalizeN8nResponse(dataContent, route, depth + 1);
    }
    const content = convertStructuredDataToMarkdown(dataContent);
    return {
      content,
      metadata: {
        format: content.startsWith('__') ? 'special_widget' : 'programme_travail_data_array',
        caseName: route?.caseName,
        routeKey: route?.routeKey,
        endpoint: route?.endpoint,
        rawN8nJson: dataContent,
      },
    };
  }

  // Objet direct { "Etape mission - ...": [...] } ou { "Tableau entete": ..., "Tableau processus": ... } sans enveloppe data
  if (result && typeof result === 'object' && !Array.isArray(result) && hasDirectDeliverableShape(result as Record<string, unknown>)) {
    const rec = result as Record<string, unknown>;
    const cartoKey = Object.keys(rec).find((k) => k.toLowerCase().includes('etape') && k.toLowerCase().includes('cartographie'));
    if (cartoKey && Array.isArray(rec[cartoKey]) && (rec[cartoKey] as unknown[]).length >= 2) {
      return {
        content: `__HEATMAP_RISQUE_ACCORDION__${JSON.stringify([{ data: rec }])}`,
        metadata: { format: 'heatmap_risque_accordion', caseName: route?.caseName, routeKey: route?.routeKey, endpoint: route?.endpoint },
      };
    }
    const content = convertStructuredDataToMarkdown(rec);
    return {
      content,
      metadata: {
        format: content.startsWith('__') ? 'special_widget' : 'programme_travail_data_object',
        caseName: route?.caseName,
        routeKey: route?.routeKey,
        endpoint: route?.endpoint,
        rawN8nJson: rec,
      },
    };
  }

  // Format 1 : Array avec output
  if (Array.isArray(result) && result.length > 0 && result[0] && typeof result[0] === 'object' && 'output' in result[0]) {
    let md = String((result[0] as { output?: unknown }).output || '');
    if (claraPapierTravailService.detectPapierTravail(md)) md = claraPapierTravailService.process(md);
    return {
      content: md,
      metadata: { format: 'array_output', caseName: route?.caseName, routeKey: route?.routeKey, endpoint: route?.endpoint },
    };
  }

  // Format 2 : Objet avec tables
  if (result && typeof result === 'object' && !Array.isArray(result) && Array.isArray((result as { tables?: unknown[] }).tables)) {
    const md = ((result as { tables: Array<{ markdown?: string }> }).tables)
      .map((t) => t?.markdown || '')
      .filter((s) => s.trim() !== '')
      .join('\n\n---\n\n');
    return { content: md, metadata: { format: 'tables_array', caseName: route?.caseName, routeKey: route?.routeKey } };
  }

  // Format 3 : Objet direct avec output
  if (result && typeof result === 'object' && !Array.isArray(result) && typeof (result as { output?: unknown }).output === 'string') {
    let md = String((result as { output: string }).output);
    if (claraPapierTravailService.detectPapierTravail(md)) md = claraPapierTravailService.process(md);
    return { content: md, metadata: { format: 'direct_output', caseName: route?.caseName, routeKey: route?.routeKey } };
  }

  return {
    content: convertGenericStructureToMarkdown(result),
    metadata: { format: 'generic_json', caseName: route?.caseName, routeKey: route?.routeKey, rawN8nJson: result },
  };
}

// ── Construction Payload & Appel HTTP n8n ────────────────────────────────────

export function isUnreachableCallbackHost(hostname: string): boolean {
  const host = String(hostname || '').trim().toLowerCase().replace(/^\[|\]$/g, '');
  if (!host) return true;
  if (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '::1' ||
    host === '0.0.0.0' ||
    host.endsWith('.local') ||
    host.startsWith('ais-dev-') ||
    host.startsWith('ais-pre-') ||
    host === 'google.com' ||
    host.endsWith('.google.com') ||
    host === 'googleusercontent.com' ||
    host.endsWith('.googleusercontent.com')
  ) {
    return true;
  }
  const ipv4Match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(host);
  if (ipv4Match) {
    const [a, b] = [Number(ipv4Match[1]), Number(ipv4Match[2])];
    if (a === 10 || a === 127 || a === 0) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
  }
  return false;
}

function parseHttpOrigin(raw?: string): URL | undefined {
  const trimmed = String(raw || '').trim().replace(/\/+$/, '');
  if (!trimmed || !/^https?:\/\//i.test(trimmed)) return undefined;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return undefined;
    return parsed;
  } catch {
    return undefined;
  }
}

function getBaseUrlCandidates(req?: Request, explicitBaseUrl?: string): string[] {
  const candidates: string[] = [];
  if (process.env.PUBLIC_APP_URL) candidates.push(process.env.PUBLIC_APP_URL);
  if (process.env.APP_URL) candidates.push(process.env.APP_URL);
  if (explicitBaseUrl) candidates.push(explicitBaseUrl);
  if (req) {
    const xfHost = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim();
    const xfProto = String(req.headers['x-forwarded-proto'] || req.protocol || 'https').split(',')[0].trim();
    if (xfHost) {
      candidates.push(`${xfProto}://${xfHost}`);
    }
  }
  return candidates;
}

export function resolvePublicBaseUrl(req?: Request, explicitBaseUrl?: string): string | undefined {
  for (const candidate of getBaseUrlCandidates(req, explicitBaseUrl)) {
    const parsed = parseHttpOrigin(candidate);
    if (parsed && !isUnreachableCallbackHost(parsed.hostname)) {
      return parsed.origin;
    }
  }
  return undefined;
}

export function resolveTrackingBaseUrl(req?: Request, explicitBaseUrl?: string): string | undefined {
  for (const candidate of getBaseUrlCandidates(req, explicitBaseUrl)) {
    const parsed = parseHttpOrigin(candidate);
    if (parsed) {
      return parsed.origin;
    }
  }
  return undefined;
}

export async function buildN8nRequestBody(params: {
  message: string;
  route: N8nRouteResolution;
  attachments?: unknown[];
  jobId: string;
  callbackUrl?: string;
  previousContext?: string;
  previousJson?: unknown;
  mode?: string;
  nodeName?: string;
}): Promise<Record<string, unknown>> {
  const { message, route, attachments, jobId, callbackUrl, previousContext, previousJson, mode, nodeName } = params;

  const extraContextParts = [
    message,
    previousContext ? `\n[Contexte étape précédente]\n${previousContext.slice(0, 6000)}` : '',
    previousJson !== undefined && previousJson !== null
      ? `\n[Données JSON précédentes]\n${(() => {
          try {
            return JSON.stringify(previousJson).slice(0, 6000);
          } catch {
            return '';
          }
        })()}`
      : '',
  ].filter(Boolean);
  const fullMessage = extraContextParts.join('\n');

  const hasAttachments = Array.isArray(attachments) && attachments.length > 0;
  if (hasAttachments) {
    const processed = await ensureProcessedAttachments(attachments);
    const structuredData = formatDataForN8nStructured(fullMessage, processed);
    const docPayload = buildN8nDocumentPayload(fullMessage, processed);
    return {
      data: structuredData,
      question: docPayload.question || fullMessage,
      attachments: docPayload.attachments,
      jobId,
      ...(callbackUrl ? { callbackUrl } : {}),
      ...(mode ? { mode } : {}),
      ...(nodeName ? { nodeName } : {}),
      caseName: route.caseName,
      routeKey: route.routeKey,
    };
  }

  if (route.endpoint.includes('methodo_audit')) {
    return {
      output: fullMessage,
      question: fullMessage,
      jobId,
      ...(callbackUrl ? { callbackUrl } : {}),
      caseName: route.caseName,
      routeKey: route.routeKey,
    };
  }

  return {
    question: fullMessage,
    jobId,
    ...(callbackUrl ? { callbackUrl } : {}),
    ...(mode ? { mode } : {}),
    ...(nodeName ? { nodeName } : {}),
    caseName: route.caseName,
    routeKey: route.routeKey,
  };
}

export function isAcceptedPendingAck(payload: unknown, httpStatus?: number): boolean {
  if (httpStatus === 202) return true;
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return false;
  const rec = payload as Record<string, unknown>;
  const msg = String(rec.message || rec.status || '').toLowerCase();
  if (rec.pending === true || rec.accepted === true || rec.async === true) return true;
  if (/workflow was started|accepted|processing|queued|en cours/i.test(msg) && !('Data_integrale' in rec) && !('data' in rec) && !('output' in rec) && !('markdown' in rec)) {
    return true;
  }
  return false;
}

export function extractAsyncPollResult(
  payload: unknown
): { state: 'completed'; data: unknown } | { state: 'error'; error: string } | { state: 'pending' } {
  const target = Array.isArray(payload) && payload.length > 0 ? payload[0] : payload;
  if (!target || typeof target !== 'object') {
    return { state: 'pending' };
  }
  const rec = target as Record<string, unknown>;
  const status = String(rec.status || '').trim().toLowerCase();
  if (status === 'completed') {
    return { state: 'completed', data: rec.data !== undefined ? rec.data : rec };
  }
  if (status === 'error' || status === 'failed') {
    return { state: 'error', error: String(rec.error || rec.message || 'Erreur workflow n8n') };
  }
  return { state: 'pending' };
}

export async function pollN8nAsyncJob(params: {
  endpoint: string;
  jobId: string;
  timeoutMs: number;
  pollIntervalMs?: number;
  pollHttpTimeoutMs?: number;
  shouldStop?: () => boolean;
}): Promise<{ ok: true; data: unknown } | { ok: false; aborted: true } | { ok: false; aborted: false; error: string }> {
  const pollIntervalMs = params.pollIntervalMs ?? N8N_ASYNC_POLL_INTERVAL_MS;
  const pollHttpTimeoutMs = params.pollHttpTimeoutMs ?? N8N_POLL_HTTP_TIMEOUT_MS;
  const deadline = Date.now() + params.timeoutMs;
  let lastError = '';

  while (Date.now() < deadline) {
    if (params.shouldStop?.()) {
      return { ok: false, aborted: true };
    }

    await new Promise((resolve) => setTimeout(resolve, pollIntervalMs));
    if (params.shouldStop?.()) {
      return { ok: false, aborted: true };
    }

    const res = await dispatchN8nWebhookHttp({
      endpoint: params.endpoint,
      body: { __eauditPollJobId: params.jobId },
      headers: { 'X-Eaudit-Job-Id': params.jobId },
      timeoutMs: pollHttpTimeoutMs,
    });

    if (params.shouldStop?.()) {
      return { ok: false, aborted: true };
    }

    if (!res.ok) {
      lastError = res.error;
      continue;
    }

    const pollState = extractAsyncPollResult(res.payload);
    if (pollState.state === 'completed') {
      return { ok: true, data: pollState.data };
    }
    if (pollState.state === 'error') {
      return { ok: false, aborted: false, error: pollState.error };
    }
  }

  return {
    ok: false,
    aborted: false,
    error: `Timeout polling n8n (${Math.round(params.timeoutMs / 60000)} min)${lastError ? ` — dernière erreur: ${lastError}` : ''}`,
  };
}

export function isRetryableGatewayStatus(status: number): boolean {
  return status === 502 || status === 503 || status === 504;
}

export function formatN8nFailureMessage(route: N8nRouteResolution, err: unknown): string {
  const errMsg = err instanceof Error ? err.message : String(err);
  if (/\bHTTP 524\b|origin_response_timeout/i.test(errMsg)) {
    console.info(
      `[n8n-router] Timeout Cloudflare 524 (${route.caseName} · ${route.endpoint}) : le workflow n8n est encore synchrone (>120s). Importez/activez sa version asynchrone HTTP 202 + polling (__eauditPollJobId) dans n8n.`
    );
  } else if (/\bHTTP 500\b|error in workflow/i.test(errMsg)) {
    console.info(
      `[n8n-router] Erreur interne workflow n8n 500 (${route.caseName} · ${route.endpoint}) : un nœud du workflow distant a levé une exception. Vérifiez l’onglet Executions dans n8n Cloud pour identifier le nœud en échec.`
    );
  } else if (/\bHTTP (502|503|504)\b|origin_bad_gateway/i.test(errMsg)) {
    console.info(
      `[n8n-router] Erreur passerelle Cloudflare/n8n (${route.caseName} · ${route.endpoint}) : ${errMsg}`
    );
  } else {
    console.info(`[n8n-router] Fallback Notification (${route.caseName} · ${route.endpoint}): ${errMsg}`);
  }
  return SERVER_UNAVAILABLE_NOTIFICATION_TABLE;
}

export function createN8nJobId(): string {
  return `job_${Date.now()}_${crypto.randomUUID().slice(0, 6)}`;
}

export async function dispatchN8nWebhookHttp(params: {
  endpoint: string;
  body: Record<string, unknown>;
  headers?: Record<string, string>;
  timeoutMs?: number;
  maxGatewayRetries?: number;
  retryBaseDelayMs?: number;
}): Promise<{ ok: true; status: number; payload: unknown } | { ok: false; status: number; error: string }> {
  const timeoutMs = params.timeoutMs ?? N8N_WAIT_TIMEOUT_MS;
  const maxRetries = Math.max(0, Math.min(params.maxGatewayRetries ?? 0, 3));
  const retryBaseDelayMs = params.retryBaseDelayMs ?? 1500;
  const deadline = Date.now() + timeoutMs;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const remainingMs = deadline - Date.now();
    if (remainingMs <= 100) {
      return {
        ok: false,
        status: 0,
        error: `Timeout HTTP n8n avant la tentative ${attempt + 1}`,
      };
    }

    try {
      const response = await fetch(params.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          ...(params.headers || {}),
        },
        body: JSON.stringify(params.body),
        signal: AbortSignal.timeout(remainingMs),
      });

      const rawText = await response.text();
      if (!response.ok) {
        if (isRetryableGatewayStatus(response.status) && attempt < maxRetries) {
          const delayMs = retryBaseDelayMs * (attempt + 1);
          if (Date.now() + delayMs < deadline) {
            console.info(
              `[n8n-router] HTTP ${response.status} transitoire vers ${params.endpoint} — nouvelle tentative ${attempt + 1}/${maxRetries} dans ${delayMs}ms`
            );
            await new Promise((resolve) => setTimeout(resolve, delayMs));
            continue;
          }
        }
        return {
          ok: false,
          status: response.status,
          error: `n8n HTTP ${response.status} ${response.statusText}${rawText ? ` — ${rawText.slice(0, 500)}` : ''}`,
        };
      }

      if (!rawText.trim()) {
        return {
          ok: true,
          status: response.status,
          payload:
            response.status === 202
              ? { async: true, accepted: true, supportsPoll: true, status: 'accepted' }
              : { status: 'accepted', message: 'Workflow was started' },
        };
      }

      try {
        return { ok: true, status: response.status, payload: JSON.parse(rawText) };
      } catch {
        return { ok: true, status: response.status, payload: rawText };
      }
    } catch (err) {
      return {
        ok: false,
        status: 0,
        error: err instanceof Error ? err.message : String(err),
      };
    }
  }

  return { ok: false, status: 0, error: 'Nombre maximal de tentatives n8n atteint' };
}
