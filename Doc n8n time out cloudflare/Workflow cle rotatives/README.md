# Workflows n8n — Rotation de clés API Gemini & Fallback OpenRouter

Ce dossier contient **6 solutions 100 % compatibles n8n Cloud**, sans clé API réelle en dur (uniquement des variables d’env ou des références de credentials n8n).

> **Rappel sécurité** : révoquez/régénérez les clés précédemment envoyées en clair dans le chat.  
> **Doublon détecté** : `PROJET G` et `PROJET H` avaient initialement la même clé — vérifiez qu’elles sont bien distinctes dans vos credentials n8n.

## Contenu du dossier

| Fichier | Architecture | Credentials / Notes |
|---|---|---|
| `01_Chatbot_Rotation_Model_Selector_Native.json` | 1 nœud `Code` qui teste le statut `200` + cooldown (`429`/auth) puis route vers `Model Selector` (4 Gemini) → 1 `AI Agent` | Variables d’env `GEMINI_KEY_D/E/G/H` (ou round-robin simple) |
| `02_Chatbot_Rotation_Code_Failover_429.json` | Ultra-léger : 1 Trigger + 1 nœud `Code` avec failover `429 / 500 / 503` | Variables d’env `GEMINI_KEY_D/E/G/H` |
| `03_Chatbot_Test_200_HTTP_Model_Selector.json` | **`Edit Fields (Choix Modèle)`** + 4 `Test HTTP` dynamiques + `Merge` + `Choisir Clé 200 OK` (`$input.all()`) + 4 Gemini dynamiques | Pré-relié à `OHADA D / E / G / H` |
| `04_Chatbot_4_Google_Plus_OpenRouter_Fallback.json` | Idem `03` + **1 nœud `OpenRouter (Fallback Payant)`** (`keyIndex = 5`) si les 4 clés Google échouent (ou `force_openrouter = true`) | `OHADA D / E / G / H` + `OpenRouter account` (`x-ai/grok-4.1-fast`) |
| `05_Chatbot_8_Google_Rotation.json` | **`Edit Fields (Choix Modèle)`** + **8 `Test HTTP` dynamiques** + `Merge` (8 entrées) + `Model Selector` (8) + 8 Gemini dynamiques | Slots 1–6 pré-reliés (`OHADA D/E/G/H/A/C`) ; sélectionnez vos 2 credentials sur `PROJET 7` et `PROJET 8` |
| `06_Chatbot_8_Google_Plus_OpenRouter_Fallback.json` | Idem `05` + **1 nœud `OpenRouter (Fallback Payant)`** (`keyIndex = 9`) si les 8 clés Google échouent (ou `force_openrouter = true`) | Slots 1–6 pré-reliés + `PROJET 7/8` à choisir + `OpenRouter account` |

## Points clés
- **Choix du modèle (`Edit Fields (Choix Modèle)`)** : passez un seul booléen à `true` (`gemini_3_5_flash_lite`, `gemini_3_6_flash`, `gemini_hydrogen`, `gemini_helium`). Les requêtes HTTP et les nœuds Gemini suivent automatiquement.
- **Rotation test vs production** : en mode test dans l’éditeur (`Open chat` / workflow inactif), n8n ne persiste pas `staticData` → rotation automatique via `$execution.id`. Une fois le workflow activé, Round-Robin strict via `staticData.rrIndex`.
- **Lecture robuste** : les workflows `03`–`06` lisent les résultats via `$input.all()` depuis `Merge Tests 200` afin de résister à un renommage automatique des nœuds (`D1`, `E1`, etc.).
