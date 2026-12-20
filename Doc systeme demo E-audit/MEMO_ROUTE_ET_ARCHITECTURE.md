# Mémo Technique — Routes & Architecture E-audit (Standard vs Démo)

**Date :** 13 décembre 2026  
**Dossier :** `Doc systeme demo E-audit`  
**Port serveur :** `3000` (`server.ts`, mode SPA Vite en dev / `dist/` en production)

---

## 1. Architecture globale & séparation des routeurs

Le serveur repose sur une séparation stricte en deux couches selon le statut du compte (`accountType`) :

```text
Client React (src/client/App.tsx, DemarrerMenu.tsx, CommandExecutionView.tsx)
   │
   ├── Authentification & Jetons (Bearer Token / x-admin-token)
   │
   ▼
Serveur Express principal (server.ts, port 3000)
   │
   ├── POST /api/conversations/:id/send ──┐
   ├── POST /api/n8n/execute            ──┼──► shouldUseDemoSheetRouting(accountType, store.demoRouteAdmin)
   │                                      │
   │   ├── FALSE (admin, client, plg — défaut demoRouteAdmin=false)
   │   │     └──► Routeur n8n switch-case (server.ts + server/n8nRouter.ts) :
   │   │          • Case 53 (Workflow command builder) -> .../webhook/bdb53066-5491-4b10-8901-2b74169b8f4a
   │   │          • Case 52 ([Nature de [Etape de mission]]) -> .../webhook/architecture_conception_design
   │   │          • Cases 1 à 50 -> webhooks n8n spécialisés + sentinelles locales + /api/n8n/callback/:jobId
   │   │          • Exécution séquentielle (/api/workflow/execute-node) via server/n8nRouter.ts
   │   │          • Modélisation design (/api/mission-steps/n8n-modelisation-design)
   │   │          • RAG & Workspace Agent (/api/agent/workspace-chat, /api/rag/chat)
   │   │
   │   └── TRUE (demo — ou admin si Test Demo activé manuellement)
   │         └──► Délégation vers serverDemo.ts :
   │              • parseDemoSheetCommandParams(message, hints)
   │              • executeDemoGoogleSheetRequest() ──► POST Webhook n8n (eaudit-demo-sheet)
   │              • formatJsonDemoToMarkdown() ou buildDemoFallbackResult()
   │
   └── Routes dédiées montées par server.ts :
       ├── registerDemoRoutes()          (serverDemo.ts -> /api/demo/*)
       ├── registerMissionStepImportExportRoutes() (server/missionStepRoutes.ts -> /api/mission-steps/*)
       └── WebSocket Upgrade             (/ws/gemini-live, /api/gemini-live)
```

### Matrice de routage par type de compte (`accountType`)

| Statut (`accountType`) | Clé API auto (3 mois) | Bouton Badge entête (gauche `Partager`) | Boutons *Exécuter Workflow* & Modélisation n8n | Routeur Backend par défaut |
|---|---|---|---|---|
| **`admin`** | Clés complètes | Non | Autorisé | **`server.ts`** (`demoRouteAdmin = false`) |
| **`client`** | Clé d'abonnement | Non | Autorisé | **`server.ts`** (toujours) |
| **`plg`** | Oui (`PLG-*-3M`) | Oui (badge vert `PLG`) | Autorisé | **`server.ts`** (toujours) |
| **`demo`** | Oui (`DEMO-*-3M`) | Oui (badge ambre `Demo`) | Verrouillé (`403` côté serveur + UI désactivée) | **`serverDemo.ts`** (toujours) |

> **Mode test Admin optionnel :** dans *Administration SaaS & Onboarding*, l'option *Test Demo (Google Sheet)* bascule `store.demoRouteAdmin`. Elle est forcée à **`false` (`Routage standard`)** par défaut dans `server.ts`, `serverDemo.ts`, `data/eaudit_app_store.json`, `aionui.db` et `.env.example`.

---

## 2. Catalogue complet des routes Backend

### A. Authentification & Sessions (`server.ts`)
- `GET /api/auth/user` — Retourne le profil courant (`toClientUser`), droits logiciels et type de compte.
- `POST /api/auth/login` — Authentifie l'utilisateur, génère `token` (et `adminToken` si admin) persistés en mémoire + SQLite (`app_sessions`).
- `POST /api/auth/register` — Inscription (`client`, `demo` ou `plg` ; génération auto 3 mois pour `demo`/`plg`).
- `POST /api/auth/logout` — Supprime les jetons en mémoire et dans `app_sessions`.
- `POST /api/auth/admin-access` — Accès rapide au compte administrateur.

### B. Espace Client & Workflows personnalisés (`server.ts`)
- `GET /api/client/subscriptions` — Liste des abonnements logiciels évalués.
- `PUT /api/client/api-keys` — Mise à jour des clés API client.
- `GET /api/client/custom-workflows` & `PUT /api/client/custom-workflows` — Commandes personnalisées (`Workflow command builder`).
- `GET /api/client/sequential-workflows` & `PUT /api/client/sequential-workflows` — Pipelines séquentiels.

### C. Chat, Exécution & Routage Standard / Démo (`server.ts` & `serverDemo.ts`)
- `GET /api/conversations` & `POST /api/conversations` — Liste et création de missions/conversations.
- `GET /api/conversations/:id` & `DELETE /api/conversations/:id` — Détail et suppression d'une conversation.
- `POST /api/conversations/:id/messages` — Ajout direct d'un message en base locale.
- `PATCH /api/conversations/:id/messages/:messageId` & `DELETE /api/conversations/:id/messages/:messageId` — Édition / suppression de message.
- `POST /api/conversations/:id/send` — **Point d'entrée principal du chat** :
  - Vérifie `shouldUseDemoSheetRouting(req.user?.accountType, store.demoRouteAdmin)`.
  - Si `demo` -> `executeDemoGoogleSheetRequest()` (`serverDemo.ts`).
  - Sinon (`admin`, `client`, `plg`) -> `executeN8nRoutedRequest()` (`server/n8nRouter.ts`, Cases 1–53 dont Case 52 `/webhook/architecture_conception_design` et Case 53 `/webhook/bdb53066-...`, avec fallback Gemini uniquement pour le chat libre Case 8).
- `GET /api/conversations/:id/jobs/:jobId` — Suivi asynchrone d'un job conversationnel.
- `POST /api/attachments/extract` — Extraction texte/tableau des pièces jointes (`server/claraAttachmentService.ts`).
- `POST /api/n8n/execute` — **Point d'entrée d'exécution de commandes (`CommandExecutionView.tsx`)** :
  - Vérifie `shouldUseDemoSheetRouting(...)`.
  - Si `demo` -> `executeDemoGoogleSheetRequest()` (`serverDemo.ts`).
  - Sinon (`admin`, `client`, `plg`) -> `executeN8nRoutedRequest()` (`server/n8nRouter.ts`).
- `POST /api/n8n/callback/:jobId` — Endpoint de callback asynchrone appelé par les workflows n8n (ex. `Send Callback to E-audit2` du workflow Case 52), normalisant la réponse (`Data_integrale` -> `__CASE52_ACCORDION__` / `__CASE53_ACCORDION__`) et complétant le job.
- `GET /api/n8n/jobs/:jobId` — Statut d'exécution asynchrone d'un job n8n.
- `POST /api/workflow/execute-node` — Exécution d'un nœud du Workflow Builder séquentiel via `executeN8nRoutedRequest()` (**bloqué `403` si `accountType === 'demo'`**).

### D. Routes Démo dédiées (`serverDemo.ts`)
Montées via `registerDemoRoutes(app, authenticateMiddleware, getWebhookUrl)` (ou exécutables en standalone sur `DEMO_SERVER_PORT`, défaut `3001`) :
- `GET /api/demo/health` — Retourne `{ ok, spreadsheet: "hello seka", sheet: "E-audit_demo", webhookConfigured, demoWebhookUrl }`.
- `POST /api/demo/execute` — Exécute directement `executeDemoGoogleSheetRequest()` vers le webhook n8n Démo avec fallback silencieux vers la table Markdown `Notification`.

### E. Étapes de Mission, Import/Export & Modélisation Design (`server/missionStepRoutes.ts`)
- `GET /api/mission-steps/sqlite` & `PUT /api/mission-steps/sqlite/:nodeId` — Lecture/sauvegarde SQLite des tables et documents d'étapes.
- `POST /api/mission-steps/import-doc` — Import Word (`.doc`/`.docx`) vers tables structurées.
- `POST /api/mission-steps/import-excel` — Import Excel (`.xlsx`/`.xls`) vers tables structurées.
- `POST /api/mission-steps/import-doc-report` — Import de rapports Word structurés.
- `POST /api/mission-steps/n8n-modelisation-design` — Envoi vers `N8N_MODELISATION_WEBHOOK_URL` avec fallback local (**bloqué `403` si `accountType === 'demo'`**).

### F. Agents IA, RAG & Onboarding (`server.ts`)
- `GET /api/onboarding/routing` & `PUT /api/admin/onboarding-routing` — Configuration du routage onboarding.
- `POST /api/onboarding/generate-sequential-workflow` — Génération d'un plan séquentiel à partir des tâches.
- `GET /api/agent/settings/:mode` & `PUT /api/agent/settings/:mode` — Paramètres des agents `intelligent` et `partner`.
- `POST /api/agent/workspace-chat` — Chat Agent avec appels MCP/RAG (`runGeminiChatWithMcpTools`).
- `POST /api/rag/chat` — Requête directe sur le moteur RAG Gemini/MCP.

### G. Partage collaboratif & Dossiers partagés (`server.ts`)
- Missions partagées (authentifié) : `GET /api/shared-missions`, `GET/POST/DELETE /api/conversations/:id/share`, `POST /api/conversations/:id/share/comments`.
- Missions partagées (public par token) : `GET /api/shared-missions/:token`, `POST /api/shared-missions/:token/comments`.
- Dossiers partagés (authentifié) : `GET/POST /api/shared-folders`, `POST /api/shared-folders/:folderId/files`, `DELETE /api/shared-folders/:folderId/files/:fileId`.
- Dossiers partagés (public par token) : `GET /api/shared-folders/public/:token`, `POST /api/shared-folders/public/:token/upload`.

### H. Administration SaaS (`server.ts`)
Toutes protégées par `requireAdmin()` :
- `POST /api/admin/unlock` — Déverrouillage du portail admin par code d'accès.
- `GET /api/admin/overview` — Vue d'ensemble (`registrationMode`, `demoRouteAdmin`, `demoWebhookUrl`, logiciels, clients).
- `PUT /api/admin/settings` — Mise à jour et persistance double (JSON + SQLite `app_settings`) de `registrationMode`, `demoRouteAdmin` et `demoWebhookUrl`.
- `POST /api/admin/clients`, `PUT /api/admin/clients/:userId` — Création et édition de comptes.
- `PATCH /api/admin/clients/:userId/account-type`, `PATCH /api/admin/clients/bulk-account-type` — Changement individuel ou groupé de statut (`admin`, `client`, `demo`, `plg`).
- `PATCH /api/admin/clients/:userId/status`, `PATCH /api/admin/clients/bulk-status` — Autorisation / suspension.
- `PATCH /api/admin/clients/:userId/password` — Réinitialisation mot de passe.
- `POST/PUT/DELETE /api/admin/clients/:userId/subscriptions...` et `POST /api/admin/clients/bulk-subscriptions` — Gestion des abonnements et clés API.

### I. Temps réel WebSocket & SPA (`server.ts`)
- `WS /ws/gemini-live` (et alias legacy `/api/gemini-live`) — Session vocale/interactive temps réel Gemini Live avec authentification par paramètre `?token=...` validé via `resolveSessionUserId()`.
- Dev : `vite.middlewares` (`vite.config.ts`). Prod : `express.static('dist')` + fallback `GET * -> dist/index.html`.

---

## 3. Architecture de la persistance des données

| Couche de stockage | Fichier / Clé | Données persistées | Rôle |
|---|---|---|---|
| **SQLite (`node:sqlite`)** | `aionui.db` (`server/sqliteMissionStore.ts`) | `app_settings` (`demoWebhookUrl`, `demoRouteAdmin`, `registrationMode`), `app_sessions` (jetons sessions & admin), `mission_step_tables`, `messages`, `audit_log` | Persistance durable résistante aux réinitialisations JSON et redémarrages |
| **Store JSON serveur** | `data/eaudit_app_store.json` (`server.ts`) | Utilisateurs, abonnements, conversations, messages, partages, dossiers, paramètres | État applicatif chargé en mémoire au démarrage |
| **Navigateur (`localStorage`)** | `eaudit_demo_webhook_url` (`AdminPortal.tsx`, `App.tsx`) | URL du webhook n8n Démo | Resynchronisation automatique vers `PUT /api/admin/settings` si absente côté serveur |

---

## 4. Architecture du flux Frontend -> Backend -> n8n Démo

1. **`DemarrerMenu.tsx`** émet `select_command` avec `{ command, meta: { logiciel, etape, mode, softwareId } }` (et `etapeLabel` propre pour `E-revision`).
2. **`App.tsx`** (`lastDemarrerContextRef`) / **`CommandExecutionView.tsx`** (`lastDemarrerMetaRef`) joignent `demarrerContext` dans `chatApi.sendMessage()` ou `n8nApi.executeCommand()`.
3. **`server.ts`** lit `req.user.accountType` :
   - Si **`demo`** -> appelle `serverDemo.ts` (`executeDemoGoogleSheetRequest`) -> `POST` vers le webhook n8n `/webhook/eaudit-demo-sheet` -> filtre dans Google Sheets (`hello seka` / `E-audit_demo`) sur `Logiciel`, `Mode`, `Etape de mission` et `Command` -> conversion `Json_demo` vers Markdown (ou table `Notification` en fallback).
   - Si **`admin`**, **`client`** ou **`plg`** -> traite dans **`server.ts`** (routage normal).
