# Mémo Technique & Fonctionnel — Système Démo E-audit (Google Sheet & n8n)

**Date de mise à jour :** 13 décembre 2026  
**Objet :** Architecture complète, séparation stricte entre `server.ts` (comptes `Admin`, `Client`, `PLG`) et `serverDemo.ts` (comptes `Demo`), flux de données, persistance, règles de filtrage et configuration du workflow n8n.

---

## 1. Séparation des deux fichiers de routage et vue d'ensemble

Le backend sépare explicitement le traitement selon le statut du compte (`accountType`) :

- **`server.ts` (comptes `admin`, `client`, `plg`)** : traite les requêtes normales vers les workflows standards (exécution de commandes, Case 52, génération Gemini, exécution séquentielle). Par défaut (`demoRouteAdmin = false`), un compte `Admin`, `Client` ou `PLG` passe **toujours** par `server.ts` et n'est **jamais** redirigé vers la base Démo Google Sheet.
- **`serverDemo.ts` (comptes `demo`)** : traite les requêtes des comptes `Demo` vers le workflow n8n Google Sheet (`hello seka` / onglet `E-audit_demo`). L'option Admin (`Test Demo (Google Sheet)`) dans le portail d'administration reste désactivée par défaut (`Routage standard`).

Lorsqu'un utilisateur connecté avec un compte `demo` exécute une commande depuis le menu **Démarrer** ou envoie un message dans le chat :

1. **Frontend (`DemarrerMenu.tsx`, `CommandExecutionView.tsx`, `App.tsx`)**  
   - Le composant `DemarrerMenu.tsx` transmet les métadonnées exactes (`DemarrerCommandMeta` : `logiciel`, `etape` / `etapeLabel`, `mode`, `softwareId`) via `demarrerContext` lors de l'événement `select_command` ou lors de l'envoi dans le chat (`api.ts` -> `POST /api/conversations/:id/send` ou `POST /api/n8n/execute`).
   - Pour les tests de `E-revision`, `etapeLabel: test.label` garantit l'envoi du libellé exact (ex. `CA-TSE-TVA`) sans préfixe parasite.

2. **Backend Principal (`server.ts`)**  
   - Les routes `POST /api/conversations/:id/send` et `POST /api/n8n/execute` vérifient `shouldUseDemoSheetRouting(req.user?.accountType, store.demoRouteAdmin)`.
   - Pour `admin`, `client` et `plg` (avec `demoRouteAdmin = false`), `shouldUseDemoSheetRouting` retourne `false` : la requête reste dans `server.ts`.
   - Pour `demo`, `shouldUseDemoSheetRouting` retourne `true` : la requête est transmise à `executeDemoGoogleSheetRequest()` dans `serverDemo.ts` avec `webhookUrlOverride: store.demoWebhookUrl || process.env.N8N_DEMO_WEBHOOK_URL`.

3. **Routeur Démo (`serverDemo.ts`)**  
   - `parseDemoSheetCommandParams(message, hints)` extrait les paramètres normalisés sans polluer la variable `Command` avec tout le message utilisateur :
     - **`Logiciel`** : libellé exact issu du menu Démarrer (ex. `"E-audit pro"`, `"E-revision"`, `"E-contrôle"`).
     - **`Command`** : uniquement la valeur extraite de `[Command]` / `[Commande]` (ex. `"Programme de travail"`, `"Etape de mission"`, `"/feuille couverture"`, `"Table_Template"`).
     - **`Etape de mission`** : valeur exacte de `hints.etape` (ou balise `[Etape de mission]` / `[reference]` / `[Points]`, sinon fallback sur `Command`).
     - **`Mode`** : libellé exact issu du menu Démarrer ou détecté depuis les balises (`"Normal"`, `"Avancé"`, `"Methodo audit"`, `"Mode Document"`, `"Mode Database"`, etc.).
     - **`Secteur`** : laissé vide `""` (réservé pour activation ultérieure).
   - Le serveur envoie un `POST` JSON (timeout configurable via `N8N_DEMO_TIMEOUT_MS`, défaut `30000 ms`) vers l'URL Webhook n8n configurée.
   - À réception de la réponse n8n, `formatJsonDemoToMarkdown()` convertit le `Json_demo` (ex. `{ "Etape mission - Programme": [ { "table 1": ... }, { "table 2": ... } ] }`) en tableaux Markdown structurés.
   - En cas d'erreur réseau, d'URL non configurée, de `fallback: true` ou de réponse vide, `buildDemoFallbackResult()` retourne silencieusement la table de notification standard (`DEMO_OVERLOAD_NOTIFICATION_TABLE`).

---

## 2. Structure de la base Google Sheets

- **Nom du classeur (`DEMO_SPREADSHEET_NAME`) :** `hello seka`
- **ID Google Spreadsheet :** `1zARvQiB3S-SSwn88FAAxJFrcxM4tGahhS45bImbrHxI`
- **Nom de l'onglet (`DEMO_WORKSHEET_NAME`) :** `E-audit_demo`
- **GID de l'onglet :** `1631867162`

### Colonnes de l'onglet `E-audit_demo`

| Colonne | Nom exact | Rôle dans le système |
|---|---|---|
| `A` | `no` | Numéro de ligne / référence |
| `B` | `Logiciel` | Nom exact du logiciel (ex. `E-audit pro`, `E-revision`) |
| `C` | `Command` | Bloc complet de commande issu du menu Démarrer (multi-lignes, ex. `- [Command] = Programme de travail\n - [Processus] = ...`) |
| `D` | `Mode` | Mode d'exécution (ex. `Normal`, `Avancé`, `Methodo audit`, `Mode Document`, `Mode Database`) |
| `E` | `Json_demo` | Payload JSON (ou Markdown) retourné à l'application |
| `F` | `Secteur` | Optionnel (vide actuellement) |
| `G` | `Etape de mission` | Nom exact de l'étape / test (ex. `Programme de travail`, `CA-TSE-TVA`) |

---

## 3. Payload JSON envoyé par `serverDemo.ts` vers n8n

```json
{
  "spreadsheet": "hello seka",
  "sheet": "E-audit_demo",
  "filters": {
    "Command": "Programme de travail",
    "Mode": "Normal",
    "Etape de mission": "Programme de travail",
    "Logiciel": "E-audit pro"
  },
  "no": "",
  "Logiciel": "E-audit pro",
  "Command": "Programme de travail",
  "Mode": "Normal",
  "Secteur": "",
  "Etape de mission": "Programme de travail",
  "userId": "...",
  "username": "...",
  "accountType": "demo",
  "question": "- [Command] = Programme de travail\n- [Processus] = inventaire de caisse\n- [Nb de lignes] = 25",
  "attachmentsCount": 0
}
```

---

## 4. Pipeline du Workflow n8n corrigé (`workflow_n8n_demo_eaudit.json`)

1. **`Webhook - Demo Input`** (`POST /webhook/eaudit-demo-sheet`, `responseMode: "responseNode"`).
2. **`Code - Extract Filters`** :
   - Extrait `Logiciel`, `Command`, `Etape de mission` et `Mode` depuis `body.filters`, `body` ou les balises `[...]` de `body.question`.
   - Génère les clés normalisées (sans accents, minuscules, ponctuation normalisée) : `normLogiciel`, `normCommand`, `normEtape`, `normMode`.
3. **`Google Sheets - E-audit_demo (hello seka)`** :
   - Pointe sur `documentId = 1zARvQiB3S-SSwn88FAAxJFrcxM4tGahhS45bImbrHxI` (`hello seka`) et `sheetName = 1631867162` (`E-audit_demo`), avec `onError: "continueRegularOutput"`.
4. **`Filter`** (`alwaysOutputData: true`) :
   - Vérifie sur chaque ligne que `($json["Etape de mission"] + " " + $json["Command"])` normalisé contient l'étape ou la commande recherchée (remplace l'expression erronée `$json[48]["Etape de mission"]`).
   - Grâce à `alwaysOutputData: true`, si aucune ligne ne correspond ou si Google Sheets renvoie une erreur, le flux continue vers le node suivant au lieu de bloquer le webhook.
5. **`Code - Filter Json_demo & Fallback`** :
   - Écarte les lignes sans `Json_demo` ou en erreur.
   - Filtre sur `Logiciel` et `Mode` (tolérant `"Document"` vs `"Mode Document"`).
   - Calcule un score de correspondance (`Etape de mission` exact `+100` / partiel `+60`, balise `[Command]` exacte `+50` / contenue `+30`).
   - Retourne la meilleure ligne (`status: "ok"`, `fallback: false`, `Json_demo`, `output`) ou l'objet `fallback: true` avec la notification standard.
6. **`Respond to Webhook`** (`respondWith: "firstIncomingItem"`, code `200`).

---

## 5. Persistance de l'URL Webhook et des sessions

Pour éviter toute perte de configuration lors d'un redémarrage serveur ou d'une réinitialisation de `data/eaudit_app_store.json` :

- **SQLite (`server/sqliteMissionStore.ts` -> `aionui.db`)** :
  - Table `app_settings` : stocke `demoWebhookUrl` et `demoRouteAdmin` via `setServerAppSetting` / `getServerAppSetting`.
  - Table `app_sessions` : stocke les jetons de session utilisateurs et admins (`saveServerSession`, `loadServerSession`, `deleteServerSession`).
- **Synchronisation Frontend (`AdminPortal.tsx` & `App.tsx`)** :
  - Sauvegarde locale dans `localStorage` sous la clé `eaudit_demo_webhook_url`.
  - Au chargement de l'application (`App.tsx`) ou du portail d'administration (`AdminPortal.tsx`), si l'URL côté serveur est vide alors qu'elle existe en `localStorage`, elle est automatiquement resynchronisée vers `PUT /api/admin/settings`.

---

## 6. Points de contrôle & Diagnostic rapide

- **Santé de la configuration Démo :** `GET /api/demo/health`  
  Doit retourner `spreadsheet: "hello seka"`, `sheet: "E-audit_demo"`, `webhookConfigured: true` (si l'URL est enregistrée dans l'Admin ou dans `.env` via `N8N_DEMO_WEBHOOK_URL`).
- **Administration UI :** *Administration SaaS & Onboarding -> URL Webhook n8n Démo (`POST /webhook/eaudit-demo-sheet`)*.
- **Fichiers principaux :**
  - `serverDemo.ts` (parsing, appel webhook, formatage Markdown, routes `/api/demo/*`)
  - `server.ts` (routage chat `/api/conversations/:id/messages`, `/api/n8n/execute`, `/api/admin/settings`)
  - `server/sqliteMissionStore.ts` (`app_settings`, `app_sessions`)
  - `src/client/components/DemarrerMenu.tsx` (émission `demarrerContext`)
  - `src/client/components/AdminPortal.tsx` & `src/client/App.tsx` (UI Admin et synchronisation `eaudit_demo_webhook_url`)
  - `Doc systeme demo E-audit/workflow_n8n_demo_eaudit.json` (export prêt à importer dans n8n)
