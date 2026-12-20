// Auto-generated from /Doc integration commandes - menu demarrer/*.json
// Mode Normal commands organized by mission phase and step.

export type IntegratedSoftwareId =
  | 'e-audit-pro'
  | 'e-revision'
  | 'e-audit-plan'
  | 'e-cartographie'
  | 'e-risk-manager';

export type IntegratedEtapeStyleKind = 'document' | 'excel' | 'design' | 'simple';

export interface IntegratedEtapeSpec {
  id: string;
  label: string;
  norme?: string;
  styleKind: IntegratedEtapeStyleKind;
  command: string;
}

export interface IntegratedPhaseSpec {
  id: string;
  label: string;
  etapes: IntegratedEtapeSpec[];
}

export const INTEGRATED_SOFTWARE_PHASES: Record<IntegratedSoftwareId, IntegratedPhaseSpec[]> = {
  "e-audit-pro": [
    {
      "id": "revue-du-dossier-n-1",
      "label": "Revue du dossier N-1",
      "etapes": [
        {
          "id": "collecte-du-dossier-de-mission-n-1",
          "label": "Collecte du dossier de mission N-1",
          "norme": "2200 / Norme 2330",
          "styleKind": "simple",
          "command": "[Commande no] = 1\n[Logiciel] = E-audit pro\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Collecte du dossier de mission N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Plan annuel d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Point de départ de toute reconduction de mission\n[Modele] : Document, Phase, Étape de mission, Référence N-1, Statut de collecte, Emplacement\n[Document etape sequentiel] = Plan annuel d'audit N-1, Dossier de mission N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Inventaire du dossier de mission N-1, Demande des documents manquants\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 2200 / Norme 2330\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = Plan annuel d'audit N-1 et N\n[Doc 2 de [Contexte data]] = Index / arborescence du dossier N-1\n[Doc 3 de [Contexte data]] = Lettre de mission N-1\n[Doc 4 de [Contexte data]] = Rapport final N-1\n[Doc 5 de [Contexte data]] = Plan d'actions N-1\n[Doc 6 de [Contexte data]] = Liste des comptes bancaires N-1\n[Doc 7 de [Contexte data]] = Procédure rapprochements bancaires N-1\n[Doc 8 de [Contexte data]] = Journal de clôture des travaux N-1\n[Doc 9 de [Contexte data]] = Liste des pièces manquantes N-1\n[Doc 10 de [Contexte data]] = Chemin d'archivage GED / E-audit pro"
        },
        {
          "id": "revue-de-la-lettre-de-mission-n-1",
          "label": "Revue de la lettre de mission N-1",
          "norme": "2200 / Norme 2220",
          "styleKind": "document",
          "command": "[Commande no] = 2\n[Logiciel] = E-audit pro\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Revue de la lettre de mission N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Collecte du dossier de mission N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Mesurer l'évolution du mandat et du périmètre\n[Modele] : Rubrique, N-1, N, Évolution constatée, Impact sur la mission N\n[Document etape sequentiel] = Lettre de mission N-1, Rapport final N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du dossier de mission N-1, Extraction des rubriques audit de Lettre de mission N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 2200 / Norme 2220\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = Lettre de mission N-1 signée\n[Doc 2 de [Contexte data]] = Charte d'audit interne\n[Doc 3 de [Contexte data]] = Plan d'audit annuel N\n[Doc 4 de [Contexte data]] = Rapport final N-1\n[Doc 5 de [Contexte data]] = Liste des entités et comptes bancaires N-1 vs N\n[Doc 6 de [Contexte data]] = Comptes bancaires ouverts/clôturés depuis N-1\n[Doc 7 de [Contexte data]] = PV du Comité d'audit sur le mandat\n[Doc 8 de [Contexte data]] = Note de cadrage N-1\n[Doc 9 de [Contexte data]] = Évolution du volume de flux bancaires N-1/N\n[Doc 10 de [Contexte data]] = Organigramme des sponsors et audités N"
        },
        {
          "id": "revue-du-cadrage-n-1",
          "label": "Revue du cadrage N-1",
          "norme": "2210 / Norme 2220 / Norme 2230",
          "styleKind": "document",
          "command": "[Commande no] = 3\n[Logiciel] = E-audit pro\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Revue du cadrage N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Revue de la lettre de mission N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Réutiliser les choix de périmètre et de ressources\n[Modele] : Rubrique, N-1, N, Évolution constatée, Impact sur la mission N\n[Document etape sequentiel] = Cadrage de la mission N-1, Rapport final N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du dossier de mission N-1, Extraction des rubriques audit de Cadrage de la mission N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 2210 / Norme 2220 / Norme 2230\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = Note de cadrage N-1\n[Doc 2 de [Contexte data]] = Budget temps / jours-hommes N-1\n[Doc 3 de [Contexte data]] = Planning réalisé N-1\n[Doc 4 de [Contexte data]] = Rapport final N-1\n[Doc 5 de [Contexte data]] = Liste des comptes 512 et banques dans le périmètre N-1\n[Doc 6 de [Contexte data]] = Matrice de matérialité / seuils de trésorerie N-1\n[Doc 7 de [Contexte data]] = Équipe d'audit N-1 et compétences\n[Doc 8 de [Contexte data]] = Outils CAATs / scripts utilisés en N-1\n[Doc 9 de [Contexte data]] = Liste des nouveaux systèmes bancaires (TMS/ERP)\n[Doc 10 de [Contexte data]] = Note sur les exclusions de périmètre N-1"
        },
        {
          "id": "revue-de-la-cartographie-des-risques-n-1",
          "label": "Revue de la cartographie des risques N-1",
          "norme": "2120 / Norme 2210.A1",
          "styleKind": "design",
          "command": "[Commande no] = 4\n[Logiciel] = E-audit pro\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Revue de la cartographie des risques N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Revue du cadrage N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Identifier les risques déjà cotés et leur évolution\n[Modele] : Processus, Sous processus, Risque, Criticité N-1, Evolution, Dispositif de maitrise, Priorité de revue N\n[Document etape sequentiel] = Cartographie des risques N-1, Rapport final N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du dossier de mission N-1, Extraction des rubriques audit de Cartographie des risques N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 7\n\n[Norme cripp] = Norme 2120 / Norme 2210.A1\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = Cartographie des risques N-1 (cycle trésorerie)\n[Doc 2 de [Contexte data]] = Échelle de cotation impact/probabilité\n[Doc 3 de [Contexte data]] = Rapport final N-1\n[Doc 4 de [Contexte data]] = FRAP N-1 sur les rapprochements bancaires\n[Doc 5 de [Contexte data]] = Balance âgée des suspens bancaires N-1 vs N\n[Doc 6 de [Contexte data]] = Journal des incidents et fraudes aux paiements\n[Doc 7 de [Contexte data]] = Évolution des soldes et flux bancaires N-1/N\n[Doc 8 de [Contexte data]] = Cartographie des risques de la DAF / Contrôle interne\n[Doc 9 de [Contexte data]] = Rapports CAC / audits externes N-1 sur la trésorerie\n[Doc 10 de [Contexte data]] = Risques IT liés aux flux bancaires (EBICS/SWIFT)"
        },
        {
          "id": "revue-du-referentiel-de-controle-interne-n-1",
          "label": "Revue du référentiel de contrôle interne N-1",
          "norme": "2130 / Norme 2201",
          "styleKind": "design",
          "command": "[Commande no] = 5\n[Logiciel] = E-audit pro\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Revue du référentiel de contrôle interne N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Revue de la cartographie des risques N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Repartir des contrôles clés déjà validés\n[Modele] : Sous processus, Tache clé, Contrôle clé, Statut N-1, Évolution, Contrôle à reconduire O/N\n[Document etape sequentiel] = Referentiel de controle interne N-1, Rapport final N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du dossier de mission N-1, Extraction des rubriques audit de Referentiel de controle interne N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 2130 / Norme 2201\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = Référentiel de contrôle interne N-1 (RCI)\n[Doc 2 de [Contexte data]] = Matrice séparation des tâches (SOD) trésorerie\n[Doc 3 de [Contexte data]] = Procédure de rapprochement bancaire N-1\n[Doc 4 de [Contexte data]] = Preuves de revue mensuelle des ERB par le RAF/DAF\n[Doc 5 de [Contexte data]] = Règles de rapprochement auto ERP/TMS\n[Doc 6 de [Contexte data]] = Matrice des pouvoirs et signatures bancaires\n[Doc 7 de [Contexte data]] = Résultats des tests de contrôles N-1\n[Doc 8 de [Contexte data]] = Journal d'apurement des suspens > 30/90 jours\n[Doc 9 de [Contexte data]] = Rapport final N-1\n[Doc 10 de [Contexte data]] = Auto-évaluations contrôle interne N"
        },
        {
          "id": "revue-des-questionnaires-de-prise-de-connaissance-n-1",
          "label": "Revue des questionnaires de prise de connaissance N-1",
          "norme": "2201 / Norme 2310",
          "styleKind": "simple",
          "command": "[Commande no] = 6\n[Logiciel] = E-audit pro\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Revue des questionnaires de prise de connaissance N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Revue du référentiel de contrôle interne N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Éviter de redemander des informations stables\n[Modele] : Sous processus, Question N-1, Réponse N-1, Information stable O/N, Question à reposer en N\n[Document etape sequentiel] = Questionnaire prise de connaissance N-1, Rapport final N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du dossier de mission N-1, Extraction des rubriques audit de Questionnaire prise de connaissance N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 2201 / Norme 2310\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = QPC (Questionnaire prise de connaissance) N-1 rempli\n[Doc 2 de [Contexte data]] = Comptes rendus d'entretiens trésorerie N-1\n[Doc 3 de [Contexte data]] = Organigramme comptable/trésorerie N-1 vs N\n[Doc 4 de [Contexte data]] = Fiche signalétique ERP / module bancaire\n[Doc 5 de [Contexte data]] = Liste des banques partenaires N-1 vs N\n[Doc 6 de [Contexte data]] = Procédure de rapprochement bancaire N-1\n[Doc 7 de [Contexte data]] = Calendrier de clôture comptable mensuelle\n[Doc 8 de [Contexte data]] = Notes sur les flux de caisse / devises / sweepings\n[Doc 9 de [Contexte data]] = Rapport final N-1\n[Doc 10 de [Contexte data]] = Liste des changements organisationnels N"
        },
        {
          "id": "revue-du-rapport-d-orientation-n-1",
          "label": "Revue du rapport d'orientation N-1",
          "norme": "2210 / Norme 2210.A1",
          "styleKind": "simple",
          "command": "[Commande no] = 7\n[Logiciel] = E-audit pro\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Revue du rapport d'orientation N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Revue des questionnaires de prise de connaissance N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Capitaliser sur les zones à risques retenues\n[Modele] : Objectif général, Objectif spécifique, Zone à risque, Retenu N-1, À reconduire N\n[Document etape sequentiel] = Rapport d'orientation N-1, Rapport final N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du dossier de mission N-1, Extraction des rubriques audit de Rapport d'orientation N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 2210 / Norme 2210.A1\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = Rapport d'orientation N-1\n[Doc 2 de [Contexte data]] = Cartographie des risques N-1\n[Doc 3 de [Contexte data]] = Rapport final N-1\n[Doc 4 de [Contexte data]] = Tableau des zones à risques écartées en N-1\n[Doc 5 de [Contexte data]] = Balance des comptes 512 et soldes à risque\n[Doc 6 de [Contexte data]] = Synthèse des suspens anciens N-1/N\n[Doc 7 de [Contexte data]] = Recommandations ouvertes liées à la trésorerie\n[Doc 8 de [Contexte data]] = Notes de la direction générale / Comité d'audit\n[Doc 9 de [Contexte data]] = Événements de fraude/incident bancaire récents\n[Doc 10 de [Contexte data]] = Plan d'audit annuel N"
        },
        {
          "id": "revue-du-programme-de-travail-n-1",
          "label": "Revue du programme de travail N-1",
          "norme": "2240 / Norme 2240.A1",
          "styleKind": "design",
          "command": "[Commande no] = 8\n[Logiciel] = E-audit pro\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Revue du programme de travail N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Revue du rapport d'orientation N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Base de l'actualisation du programme N\n[Modele] : Point de contrôle, Risque, Assertion, Test N-1, Résultat N-1, Test à reconduire O/N, Document\n[Document etape sequentiel] = Programme de travail N-1, Rapport final N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du dossier de mission N-1, Extraction des rubriques audit de Programme de travail N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 7\n\n[Norme cripp] = Norme 2240 / Norme 2240.A1\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = Programme de travail N-1 (détail des tests)\n[Doc 2 de [Contexte data]] = Feuilles de couverture N-1\n[Doc 3 de [Contexte data]] = Feuilles de révision N-1\n[Doc 4 de [Contexte data]] = Rapport final N-1\n[Doc 5 de [Contexte data]] = FRAP N-1\n[Doc 6 de [Contexte data]] = États de rapprochement bancaire N-1 (modèles)\n[Doc 7 de [Contexte data]] = Grand Livre 512 et relevés bancaires N-1\n[Doc 8 de [Contexte data]] = Règles de lettrage automatique ERP\n[Doc 9 de [Contexte data]] = Liste des assertions comptables (Exhaustivité, Réalité, Cut-off, Évaluation)\n[Doc 10 de [Contexte data]] = Scripts d'extraction / requêtes ACL-IDEA-Excel N-1"
        },
        {
          "id": "revue-des-feuilles-de-couverture-n-1",
          "label": "Revue des feuilles de couverture N-1",
          "norme": "2310 / Norme 2330",
          "styleKind": "simple",
          "command": "[Commande no] = 9\n[Logiciel] = E-audit pro\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Revue des feuilles de couverture N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Revue du programme de travail N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Repérer les tests productifs et les échantillons utilisés\n[Modele] : Test, Référence, Échantillon N-1, Anomalies relevées N-1, Productivité du test, Document\n[Document etape sequentiel] = Feuilles de couverture N-1, Rapport final N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du dossier de mission N-1, Extraction des rubriques audit de Feuilles de couverture N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 2310 / Norme 2330\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = Feuilles de couverture N-1\n[Doc 2 de [Contexte data]] = Tableaux d'échantillonnage N-1 (banques/mois testés)\n[Doc 3 de [Contexte data]] = Programme de travail N-1\n[Doc 4 de [Contexte data]] = Liste des comptes 512 et volumes de transactions N-1\n[Doc 5 de [Contexte data]] = Justificatifs d'anomalies relevées en N-1\n[Doc 6 de [Contexte data]] = États de rapprochement bancaire échantillonnés N-1\n[Doc 7 de [Contexte data]] = Relevés bancaires N-1 utilisés dans les tests\n[Doc 8 de [Contexte data]] = Journal des écritures manuelles sur comptes 512 N-1\n[Doc 9 de [Contexte data]] = Rapport final N-1\n[Doc 10 de [Contexte data]] = Note sur la méthodologie d'échantillonnage"
        },
        {
          "id": "revue-des-feuilles-de-revision-n-1",
          "label": "Revue des feuilles de révision N-1",
          "norme": "2320 / Norme 2330",
          "styleKind": "simple",
          "command": "[Commande no] = 10\n[Logiciel] = E-audit pro\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Revue des feuilles de révision N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Revue des feuilles de couverture N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Comprendre les conclusions et assertions testées\n[Modele] : Test, Assertion, Écart N-1, Conclusion N-1, Cause racine, Test à reconduire O/N\n[Document etape sequentiel] = Feuilles de révision N-1, Rapport final N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du dossier de mission N-1, Extraction des rubriques audit de Feuilles de révision N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 2320 / Norme 2330\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = Feuilles de révision (papiers de travail) N-1\n[Doc 2 de [Contexte data]] = Feuilles de couverture N-1\n[Doc 3 de [Contexte data]] = Notes de revue / supervision du chef de mission N-1\n[Doc 4 de [Contexte data]] = Détail des écarts comptables / bancaires N-1\n[Doc 5 de [Contexte data]] = Justificatifs des suspens non expliqués N-1\n[Doc 6 de [Contexte data]] = Attestations de soldes bancaires (circularisations) N-1\n[Doc 7 de [Contexte data]] = Balances âgées des écritures en rapprochement N-1\n[Doc 8 de [Contexte data]] = FRAP rattachées aux feuilles de révision\n[Doc 9 de [Contexte data]] = Rapport final N-1\n[Doc 10 de [Contexte data]] = Tableau de correspondance tests / assertions"
        },
        {
          "id": "revue-des-frap-n-1",
          "label": "Revue des FRAP N-1",
          "norme": "2320 / Norme 2410",
          "styleKind": "design",
          "command": "[Commande no] = 11\n[Logiciel] = E-audit pro\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Revue des FRAP N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Revue des feuilles de révision N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Identifier les constats à surveiller en priorité\n[Modele] : Référence FRAP, Intitulé, Assertion, Risque, Recommandation, Statut, Priorité de suivi N\n[Document etape sequentiel] = FRAP N-1, Rapport final N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du dossier de mission N-1, Extraction des rubriques audit de FRAP N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 7\n\n[Norme cripp] = Norme 2320 / Norme 2410\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = FRAP N-1 complètes (Faits, Causes, Risques, Recommandations)\n[Doc 2 de [Contexte data]] = Preuves attachées aux FRAP (captures ERB, suspens)\n[Doc 3 de [Contexte data]] = Synthèse des FRAP N-1\n[Doc 4 de [Contexte data]] = Plan d'actions N-1 associé\n[Doc 5 de [Contexte data]] = Rapport final N-1\n[Doc 6 de [Contexte data]] = État des suspens bancaires en N pour les constats N-1\n[Doc 7 de [Contexte data]] = Logs d'accès et droits utilisateurs module banque\n[Doc 8 de [Contexte data]] = Preuves de validation managériale des ERB en N\n[Doc 9 de [Contexte data]] = Échanges contradictoires sur les FRAP N-1\n[Doc 10 de [Contexte data]] = Historique des anomalies similaires N-2 / N-3"
        },
        {
          "id": "revue-de-la-synthese-des-frap-n-1",
          "label": "Revue de la synthèse des FRAP N-1",
          "norme": "2320 / Norme 2410",
          "styleKind": "simple",
          "command": "[Commande no] = 12\n[Logiciel] = E-audit pro\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Revue de la synthèse des FRAP N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Revue des FRAP N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Vision consolidée des faiblesses antérieures\n[Modele] : Référence FRAP, Intitulé, Gravité, Statut N-1, Récurrence, Priorité N\n[Document etape sequentiel] = Synthèse des FRAP N-1, Rapport final N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du dossier de mission N-1, Extraction des rubriques audit de Synthèse des FRAP N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 2320 / Norme 2410\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = Tableau de synthèse des FRAP N-1\n[Doc 2 de [Contexte data]] = Grille de cotation de gravité / criticité\n[Doc 3 de [Contexte data]] = FRAP individuelles N-1\n[Doc 4 de [Contexte data]] = Rapport provisoire et final N-1\n[Doc 5 de [Contexte data]] = Tableau de suivi des recommandations N-1/N\n[Doc 6 de [Contexte data]] = Historique des synthèses N-2 / N-3 (récurrence)\n[Doc 7 de [Contexte data]] = Indicateurs de qualité des ERB (taux d'apurement, délais)\n[Doc 8 de [Contexte data]] = Synthèse des faiblesses de contrôle interne DAF\n[Doc 9 de [Contexte data]] = Comptes rendus du Comité d'audit N-1\n[Doc 10 de [Contexte data]] = Plan de remédiation global trésorerie"
        },
        {
          "id": "revue-du-rapport-provisoire-n-1",
          "label": "Revue du rapport provisoire N-1",
          "norme": "2400 / Norme 2420",
          "styleKind": "document",
          "command": "[Commande no] = 13\n[Logiciel] = E-audit pro\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Revue du rapport provisoire N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Revue de la synthèse des FRAP N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Comparer les observations avant contradictoire\n[Modele] : Chapitre, Observation N-1, Réponse de l'audité, Position de l'auditeur\n[Document etape sequentiel] = Rapport provisoire N-1, Rapport final N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du dossier de mission N-1, Extraction des rubriques audit de Rapport provisoire N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 4\n\n[Norme cripp] = Norme 2400 / Norme 2420\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = Rapport provisoire N-1\n[Doc 2 de [Contexte data]] = Rapport final N-1 (pour diff)\n[Doc 3 de [Contexte data]] = PV / notes de réunion de clôture N-1\n[Doc 4 de [Contexte data]] = Commentaires écrits du DAF / Trésorier N-1\n[Doc 5 de [Contexte data]] = Pièces justificatives produites tardivement en N-1\n[Doc 6 de [Contexte data]] = FRAP N-1 modifiées ou abandonnées\n[Doc 7 de [Contexte data]] = Notes d'arbitrage du Directeur de l'audit interne\n[Doc 8 de [Contexte data]] = Tableau des écarts entre provisoire et final N-1\n[Doc 9 de [Contexte data]] = Justificatifs d'apurement produits en contradictoire\n[Doc 10 de [Contexte data]] = Plan d'actions validé N-1"
        },
        {
          "id": "revue-du-rapport-final-n-1",
          "label": "Revue du rapport final N-1",
          "norme": "2400 / Norme 2410.A1 / Norme 2440",
          "styleKind": "document",
          "command": "[Commande no] = 14\n[Logiciel] = E-audit pro\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Revue du rapport final N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Revue du rapport provisoire N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Référence officielle des conclusions passées\n[Modele] : Chapitre, Conclusion N-1, Recommandation, Point à vérifier en N\n[Document etape sequentiel] = Rapport final N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du dossier de mission N-1, Extraction des rubriques audit de Rapport final N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 4\n\n[Norme cripp] = Norme 2400 / Norme 2410.A1 / Norme 2440\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = Rapport final N-1 signé et diffusé\n[Doc 2 de [Contexte data]] = Note de synthèse exécutive N-1\n[Doc 3 de [Contexte data]] = Opinion / évaluation globale du contrôle interne N-1\n[Doc 4 de [Contexte data]] = Tableau récapitulatif des recommandations N-1\n[Doc 5 de [Contexte data]] = Réponses officielles du management N-1\n[Doc 6 de [Contexte data]] = Plan d'actions annexé au rapport N-1\n[Doc 7 de [Contexte data]] = Liste de diffusion officielle N-1\n[Doc 8 de [Contexte data]] = Extrait du PV du Comité d'audit sur le rapport N-1\n[Doc 9 de [Contexte data]] = Chiffres clés trésorerie / suspens cités en N-1\n[Doc 10 de [Contexte data]] = Suivi de mise en œuvre à date N"
        },
        {
          "id": "revue-du-plan-d-actions-n-1",
          "label": "Revue du plan d'actions N-1",
          "norme": "2500 / Norme 2500.A1",
          "styleKind": "design",
          "command": "[Commande no] = 15\n[Logiciel] = E-audit pro\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Revue du plan d'actions N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Revue du rapport final N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Vérifier les engagements pris par l'audité\n[Modele] : Recommandation, Action, Responsable, Échéance, Statut, Preuve, Retard\n[Document etape sequentiel] = Plan d'actions N-1, Rapport final N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du dossier de mission N-1, Extraction des rubriques audit de Plan d'actions N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 7\n\n[Norme cripp] = Norme 2500 / Norme 2500.A1\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = Plan d'actions N-1 détaillé\n[Doc 2 de [Contexte data]] = Tableau de bord de suivi des recommandations\n[Doc 3 de [Contexte data]] = Preuves de réalisation fournies (procédures MàJ, ERB signés)\n[Doc 4 de [Contexte data]] = Justificatifs de reports d'échéance validés\n[Doc 5 de [Contexte data]] = Rapport final N-1\n[Doc 6 de [Contexte data]] = Fiches de clôture des actions soldées\n[Doc 7 de [Contexte data]] = État actuel des suspens bancaires en N\n[Doc 8 de [Contexte data]] = Paramétrages ERP mis à jour suite au plan d'actions\n[Doc 9 de [Contexte data]] = Comptes rendus de comités de suivi trimestriels\n[Doc 10 de [Contexte data]] = Organigramme des responsables d'actions actuels"
        },
        {
          "id": "revue-des-recommandations-ouvertes",
          "label": "Revue des recommandations ouvertes",
          "norme": "2500.A1",
          "styleKind": "design",
          "command": "[Commande no] = 16\n[Logiciel] = E-audit pro\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Revue des recommandations ouvertes\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Revue du plan d'actions N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Cibler les recommandations non soldées\n[Modele] : Référence, Recommandation, Échéance initiale, Statut, Jours de retard, Risque résiduel, Test à prévoir en N\n[Document etape sequentiel] = Recommandations ouvertes N-1, Rapport final N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du dossier de mission N-1, Extraction des rubriques audit de Recommandations ouvertes N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 7\n\n[Norme cripp] = Norme 2500.A1\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = Extraction des recommandations ouvertes / en retard\n[Doc 2 de [Contexte data]] = Plan d'actions N-1\n[Doc 3 de [Contexte data]] = Rapport final N-1\n[Doc 4 de [Contexte data]] = Dernières relances et réponses des audités\n[Doc 5 de [Contexte data]] = Analyse du risque résiduel sur la trésorerie\n[Doc 6 de [Contexte data]] = État des suspens non apurés liés aux recos ouvertes\n[Doc 7 de [Contexte data]] = Notes de demande de dérogation ou report\n[Doc 8 de [Contexte data]] = Reporting trimestriel au Comité d'audit\n[Doc 9 de [Contexte data]] = Pré-tests à prévoir dans le programme N\n[Doc 10 de [Contexte data]] = Contrôles compensatoires déclarés par la DAF"
        },
        {
          "id": "revue-des-recommandations-recurrentes",
          "label": "Revue des recommandations récurrentes",
          "norme": "2500 / Norme 2600",
          "styleKind": "simple",
          "command": "[Commande no] = 17\n[Logiciel] = E-audit pro\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Revue des recommandations récurrentes\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Revue des recommandations ouvertes\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Détecter les faiblesses structurelles non corrigées\n[Modele] : Référence, Constat récurrent, Années concernées, Cause racine, Risque, Action structurelle\n[Document etape sequentiel] = Recommandations récurrentes N-1, Rapport final N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du dossier de mission N-1, Extraction des rubriques audit de Recommandations récurrentes N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 2500 / Norme 2600\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = Historique des recommandations N-3, N-2, N-1\n[Doc 2 de [Contexte data]] = Synthèse des constats récurrents (suspens > 90j, absence visa ERB)\n[Doc 3 de [Contexte data]] = Rapports finaux N-2 et N-1\n[Doc 4 de [Contexte data]] = Analyses des causes racines (IT, effectifs, process)\n[Doc 5 de [Contexte data]] = État d'acceptation formalisée des risques par la DG\n[Doc 6 de [Contexte data]] = Tickets IT non résolus sur le module de rapprochement\n[Doc 7 de [Contexte data]] = Rapports CAC sur faiblesses récurrentes de trésorerie\n[Doc 8 de [Contexte data]] = Évolution des effectifs comptabilité / trésorerie\n[Doc 9 de [Contexte data]] = Comptes rendus du Comité d'audit sur les récurrences\n[Doc 10 de [Contexte data]] = Projets de transformation ERP/TMS en cours"
        },
        {
          "id": "revue-des-reponses-de-l-audite-n-1",
          "label": "Revue des réponses de l'audité N-1",
          "norme": "2410 / Norme 2500",
          "styleKind": "simple",
          "command": "[Commande no] = 18\n[Logiciel] = E-audit pro\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Revue des réponses de l'audité N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Revue des recommandations récurrentes\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Mesurer la qualité de coopération et d'engagement\n[Modele] : Référence FRAP, Position de l'audité, Engagement, Respecté O/N, Observation\n[Document etape sequentiel] = Réponses de l'audité N-1, Rapport final N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du dossier de mission N-1, Extraction des rubriques audit de Réponses de l'audité N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 2410 / Norme 2500\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = Réponses écrites de l'audité aux FRAP et rapport N-1\n[Doc 2 de [Contexte data]] = Fiches de suivi des engagements N-1\n[Doc 3 de [Contexte data]] = Historique des délais de transmission des pièces N-1\n[Doc 4 de [Contexte data]] = PV des réunions d'ouverture et de clôture N-1\n[Doc 5 de [Contexte data]] = Échanges emails de relance / escalade N-1\n[Doc 6 de [Contexte data]] = Rapport final N-1\n[Doc 7 de [Contexte data]] = Évaluation de la fiabilité des déclarations (pré-tests vs dires)\n[Doc 8 de [Contexte data]] = Liste des points contestés puis confirmés/infirmés\n[Doc 9 de [Contexte data]] = Changements de dirigeants / interlocuteurs depuis N-1\n[Doc 10 de [Contexte data]] = Grille d'appréciation de la maturité contrôle interne"
        },
        {
          "id": "revue-des-ecarts-budget-realise-n-1",
          "label": "Revue des écarts budget/réalisé N-1",
          "norme": "2030 / Norme 2230",
          "styleKind": "simple",
          "command": "[Commande no] = 19\n[Logiciel] = E-audit pro\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Revue des écarts budget/réalisé N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Revue des réponses de l'audité N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Calibrer les ressources et jours-hommes de N\n[Modele] : Phase, Jours-hommes budgétés, Jours-hommes réalisés, Écart, Cause, Ajustement N\n[Document etape sequentiel] = Écarts budget/réalisé N-1, Rapport final N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du dossier de mission N-1, Extraction des rubriques audit de Écarts budget/réalisé N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 2030 / Norme 2230\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = Feuilles de temps (timesheets) par phase N-1\n[Doc 2 de [Contexte data]] = Budget initial approuvé N-1\n[Doc 3 de [Contexte data]] = Tableau des écarts budget / réalisé N-1\n[Doc 4 de [Contexte data]] = Planning prévisionnel vs réel N-1\n[Doc 5 de [Contexte data]] = Rapport final N-1 (dates d'émission)\n[Doc 6 de [Contexte data]] = Compte rendu de débriefing de fin de mission N-1\n[Doc 7 de [Contexte data]] = Volume de comptes bancaires / lignes à auditer N vs N-1\n[Doc 8 de [Contexte data]] = Liste des tâches chronophages (retraitements Excel/PDF)\n[Doc 9 de [Contexte data]] = Disponibilité et profils des auditeurs pour N\n[Doc 10 de [Contexte data]] = Budget global du département d'audit N"
        },
        {
          "id": "revue-des-difficultes-rencontrees-n-1",
          "label": "Revue des difficultés rencontrées N-1",
          "norme": "2201 / Norme 2230",
          "styleKind": "simple",
          "command": "[Commande no] = 20\n[Logiciel] = E-audit pro\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Revue des difficultés rencontrées N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Revue des écarts budget/réalisé N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Anticiper les blocages (accès, pièces, disponibilité)\n[Modele] : Difficulté, Phase, Cause, Impact, Mesure préventive N\n[Document etape sequentiel] = Difficultés rencontrées N-1, Rapport final N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du dossier de mission N-1, Extraction des rubriques audit de Difficultés rencontrées N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 2201 / Norme 2230\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = Journal des incidents et blocages de mission N-1\n[Doc 2 de [Contexte data]] = Débriefing de fin de mission N-1\n[Doc 3 de [Contexte data]] = Historique des demandes d'accès ERP / TMS / e-banking\n[Doc 4 de [Contexte data]] = Liste des pièces non obtenues ou reçues hors délai N-1\n[Doc 5 de [Contexte data]] = Problèmes de format de fichiers (PDF scannés vs CSV/MT940)\n[Doc 6 de [Contexte data]] = Calendrier des périodes de clôture comptable/fiscale\n[Doc 7 de [Contexte data]] = Notes sur l'indisponibilité des interlocuteurs clés\n[Doc 8 de [Contexte data]] = Rapport final N-1 (section déroulement)\n[Doc 9 de [Contexte data]] = Liste des demandes d'extraction IT en attente\n[Doc 10 de [Contexte data]] = Plan de prévention et d'escalade pour N"
        },
        {
          "id": "revue-des-limitations-d-etendue-n-1",
          "label": "Revue des limitations d'étendue N-1",
          "norme": "1110.A1 / Norme 2220",
          "styleKind": "simple",
          "command": "[Commande no] = 21\n[Logiciel] = E-audit pro\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Revue des limitations d'étendue N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Revue des difficultés rencontrées N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Lever ou documenter à nouveau les limitations\n[Modele] : Limitation, Périmètre concerné, Cause, Assertion non couverte, Levée possible en N O/N\n[Document etape sequentiel] = Limitations d'étendue N-1, Rapport final N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du dossier de mission N-1, Extraction des rubriques audit de Limitations d'étendue N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 1110.A1 / Norme 2220\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = Registre des limitations d'étendue N-1\n[Doc 2 de [Contexte data]] = Rapport final N-1 (mentions de limitations)\n[Doc 3 de [Contexte data]] = Courriers / notes de refus d'accès ou d'indisponibilité\n[Doc 4 de [Contexte data]] = Comptes bancaires étrangers / filiales exclus en N-1\n[Doc 5 de [Contexte data]] = Périodes ou écritures non testées faute de justificatifs\n[Doc 6 de [Contexte data]] = Avis du Comité d'audit sur les limitations N-1\n[Doc 7 de [Contexte data]] = État de disponibilité actuelle des données (archives/ERP)\n[Doc 8 de [Contexte data]] = Droits de lecture directe accordés à l'audit en N\n[Doc 9 de [Contexte data]] = Liste des assertions non couvertes en N-1\n[Doc 10 de [Contexte data]] = Note juridique / conformité sur le secret bancaire interne"
        },
        {
          "id": "revue-des-interlocuteurs-et-organigramme-n-1",
          "label": "Revue des interlocuteurs et organigramme N-1",
          "norme": "2110 / Norme 2201",
          "styleKind": "simple",
          "command": "[Commande no] = 22\n[Logiciel] = E-audit pro\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Revue des interlocuteurs et organigramme N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Revue des limitations d'étendue N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Identifier les changements d'acteurs\n[Modele] : Direction, Poste, Titulaire N-1, Titulaire N, Changement, Impact sur la mission\n[Document etape sequentiel] = Interlocuteurs et organigramme N-1, Rapport final N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du dossier de mission N-1, Extraction des rubriques audit de Interlocuteurs et organigramme N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 2110 / Norme 2201\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = Organigramme DAF / Trésorerie / Comptabilité N-1\n[Doc 2 de [Contexte data]] = Organigramme actualisé N\n[Doc 3 de [Contexte data]] = Liste des interlocuteurs de la mission N-1\n[Doc 4 de [Contexte data]] = Mouvements RH (départs, recrutements, intérims)\n[Doc 5 de [Contexte data]] = Matrice des délégations de signature bancaire N-1 vs N\n[Doc 6 de [Contexte data]] = Liste des administrateurs et utilisateurs ERP/e-banking\n[Doc 7 de [Contexte data]] = Fiches de poste préparateurs et superviseurs des ERB\n[Doc 8 de [Contexte data]] = Annuaire des correspondants bancaires externes\n[Doc 9 de [Contexte data]] = Liste des prestataires / CSP comptables éventuels\n[Doc 10 de [Contexte data]] = Rapport final N-1 (destinataires)"
        },
        {
          "id": "revue-des-changements-de-procedures-depuis-n-1",
          "label": "Revue des changements de procédures depuis N-1",
          "norme": "2130 / Norme 2201",
          "styleKind": "simple",
          "command": "[Commande no] = 23\n[Logiciel] = E-audit pro\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Revue des changements de procédures depuis N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Revue des interlocuteurs et organigramme N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Repérer les nouvelles règles à tester\n[Modele] : Procédure, Version N-1, Version N, Changement, Contrôle impacté, Test à ajouter\n[Document etape sequentiel] = Procédures N-1, Rapport final N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du dossier de mission N-1, Extraction des rubriques audit de Procédures N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 2130 / Norme 2201\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = Manuel des procédures trésorerie / ERB version N-1\n[Doc 2 de [Contexte data]] = Manuel des procédures version N (avec suivi des modifications)\n[Doc 3 de [Contexte data]] = Notes de service comptables et bancaires depuis N-1\n[Doc 4 de [Contexte data]] = Nouvelles règles d'apurement des suspens et seuils d'écart\n[Doc 5 de [Contexte data]] = Modifications de workflows de validation électronique\n[Doc 6 de [Contexte data]] = Notes de mise à jour ERP / module rapprochement bancaire\n[Doc 7 de [Contexte data]] = Nouvelles instructions groupe ou réglementaires (fraude virement)\n[Doc 8 de [Contexte data]] = Règles de gestion des comptes en devises / cash pooling\n[Doc 9 de [Contexte data]] = Rapport final N-1 (recommandations procédurales)\n[Doc 10 de [Contexte data]] = Tableau comparatif des contrôles impactés N-1 vs N"
        },
        {
          "id": "revue-des-evenements-significatifs-depuis-n-1",
          "label": "Revue des événements significatifs depuis N-1",
          "norme": "2120.A2 / Norme 2210.A2",
          "styleKind": "simple",
          "command": "[Commande no] = 24\n[Logiciel] = E-audit pro\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Revue des événements significatifs depuis N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Revue des changements de procédures depuis N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Intégrer incidents, fraudes, réorganisations\n[Modele] : Événement, Date, Processus impacté, Risque nouveau, Impact sur le programme N\n[Document etape sequentiel] = Événements significatifs N-1, Rapport final N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du dossier de mission N-1, Extraction des rubriques audit de Événements significatifs N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 2120.A2 / Norme 2210.A2\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = Registre des incidents opérationnels et bancaires depuis N-1\n[Doc 2 de [Contexte data]] = Déclarations de fraudes / tentatives (faux président, faux RIB)\n[Doc 3 de [Contexte data]] = Notes de réorganisation (fusion, CSP, externalisation)\n[Doc 4 de [Contexte data]] = Ouvertures / fermetures de comptes bancaires ou changement de banques\n[Doc 5 de [Contexte data]] = Projets IT / migrations ERP / changements de protocole bancaire\n[Doc 6 de [Contexte data]] = Incidents de panne ou perte d'intégration des relevés MT940\n[Doc 7 de [Contexte data]] = Écarts de trésorerie exceptionnels ou litiges bancaires\n[Doc 8 de [Contexte data]] = Alertes éthiques / lanceurs d'alerte sur la fonction finance\n[Doc 9 de [Contexte data]] = Rapports d'enquêtes internes ou contrôles fiscaux/bancaires\n[Doc 10 de [Contexte data]] = Rapport final N-1 (contexte antérieur)"
        },
        {
          "id": "note-de-synthese-de-la-revue-du-dossier-n-1",
          "label": "Note de synthèse de la revue du dossier N-1",
          "norme": "2200 / Norme 2340",
          "styleKind": "document",
          "command": "[Commande no] = 25\n[Logiciel] = E-audit pro\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Note de synthèse de la revue du dossier N-1\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Revue des événements significatifs depuis N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Livrable de décision : reconduire, adapter ou refondre\n[Modele] : Chapitre, Conclusion, Décision (reconduire / adapter / refondre), Justification\n[Document etape sequentiel] = Revue du dossier N-1 (étapes 1 à 24), Rapport final N-1, Plan d'actions N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Revue des recommandations ouvertes, Revue des événements significatifs depuis N-1, Revue des changements de procédures depuis N-1\nNb de [Workflow de [Etape de mission]] = 3\n[Nb de lignes] = 15\n[Nb de colonnes] = 4\n\n[Norme cripp] = Norme 2200 / Norme 2340\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = Synthèse consolidée des étapes 1 à 24\n[Doc 2 de [Contexte data]] = Rapport final N-1\n[Doc 3 de [Contexte data]] = Plan d'actions N-1 et état des recommandations ouvertes\n[Doc 4 de [Contexte data]] = Tableau des recommandations récurrentes\n[Doc 5 de [Contexte data]] = Bilan des écarts budget/réalisé et difficultés N-1\n[Doc 6 de [Contexte data]] = Synthèse des changements de procédures et d'organisation\n[Doc 7 de [Contexte data]] = Synthèse des événements significatifs / fraudes depuis N-1\n[Doc 8 de [Contexte data]] = État actualisé des soldes 512 et suspens majeurs N\n[Doc 9 de [Contexte data]] = Critères de décision (reconduire / adapter / refondre)\n[Doc 10 de [Contexte data]] = Directives du Directeur d'audit / Comité d'audit pour N"
        }
      ]
    },
    {
      "id": "actualisation-des-etapes-de-mission-n-1",
      "label": "Actualisation des étapes de mission N-1",
      "etapes": [
        {
          "id": "actualisation-de-la-lettre-de-mission",
          "label": "Actualisation de la lettre de mission",
          "norme": "2200 / Norme 2220",
          "styleKind": "document",
          "command": "[Commande no] = 26\n[Logiciel] = E-audit pro\n[Phase] = Actualisation des étapes de mission N-1\n[Etape de mission] = Actualisation de la lettre de mission\n[Nature de [Etape de mission]] = [Actualisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Note de synthèse de la revue du dossier N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Mettre à jour dates, équipe et périmètre plutôt que repartir de zéro\n[Modele] : Rubrique, Valeur N-1, Valeur N, Mise à jour effectuée\n[Document etape sequentiel] = Lettre de mission N-1, Note de synthèse de la revue du dossier N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Comparaison automatique N / N-1, Extraction des rubriques audit de Lettre de mission N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 4\n\n[Norme cripp] = Norme 2200 / Norme 2220\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = Lettre de mission N-1 (texte source)\n[Doc 2 de [Contexte data]] = Note de synthèse de la revue du dossier N-1\n[Doc 3 de [Contexte data]] = Plan annuel d'audit N (dates et objectifs)\n[Doc 4 de [Contexte data]] = Liste actualisée des entités et comptes bancaires N\n[Doc 5 de [Contexte data]] = Composition et rôles de l'équipe d'audit N\n[Doc 6 de [Contexte data]] = Liste actualisée des interlocuteurs et sponsors N\n[Doc 7 de [Contexte data]] = Nouvelles zones d'attention (fraudes, recos ouvertes, limitations levées)\n[Doc 8 de [Contexte data]] = Calendrier d'intervention validé avec la DAF\n[Doc 9 de [Contexte data]] = Charte d'audit interne en vigueur\n[Doc 10 de [Contexte data]] = Modèle standard de lettre de mission E-audit pro"
        },
        {
          "id": "actualisation-du-cadrage-de-la-mission",
          "label": "Actualisation du cadrage de la mission",
          "norme": "2210 / Norme 2220 / Norme 2230",
          "styleKind": "document",
          "command": "[Commande no] = 27\n[Logiciel] = E-audit pro\n[Phase] = Actualisation des étapes de mission N-1\n[Etape de mission] = Actualisation du cadrage de la mission\n[Nature de [Etape de mission]] = [Actualisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Actualisation de la lettre de mission\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Ajuster objectifs, ressources et planning\n[Modele] : Rubrique, Valeur N-1, Valeur N, Mise à jour effectuée\n[Document etape sequentiel] = Cadrage de la mission N-1, Note de synthèse de la revue du dossier N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Comparaison automatique N / N-1, Extraction des rubriques audit de Cadrage de la mission N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 4\n\n[Norme cripp] = Norme 2210 / Norme 2220 / Norme 2230\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = Cadrage de la mission N-1\n[Doc 2 de [Contexte data]] = Note de synthèse de la revue du dossier N-1\n[Doc 3 de [Contexte data]] = Lettre de mission actualisée N\n[Doc 4 de [Contexte data]] = Analyse des écarts budget/réalisé N-1 (ajustement JH)\n[Doc 5 de [Contexte data]] = Plan de prévention des difficultés rencontrées en N-1\n[Doc 6 de [Contexte data]] = Périmètre chiffré N (nb de banques, comptes 512, flux annuels)\n[Doc 7 de [Contexte data]] = Disponibilité des ressources et compétences (IT/data) N\n[Doc 8 de [Contexte data]] = Rétroplanning détaillé jalonné (ouverture, terrain, clôture)\n[Doc 9 de [Contexte data]] = Liste des outils d'analyse automatisée (CAATs) à déployer\n[Doc 10 de [Contexte data]] = Règles de gouvernance et points d'étape hebdomadaires"
        },
        {
          "id": "actualisation-de-la-collecte-documentaire",
          "label": "Actualisation de la collecte documentaire",
          "norme": "2310 / Norme 2330",
          "styleKind": "simple",
          "command": "[Commande no] = 28\n[Logiciel] = E-audit pro\n[Phase] = Actualisation des étapes de mission N-1\n[Etape de mission] = Actualisation de la collecte documentaire\n[Nature de [Etape de mission]] = [Actualisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Actualisation du cadrage de la mission\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Ne redemander que les documents modifiés ou manquants\n[Modele] : Processus, Document, Statut N-1, Modifié en N O/N, À redemander O/N\n[Document etape sequentiel] = Collecte documentaire N-1, Note de synthèse de la revue du dossier N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Comparaison automatique N / N-1, Extraction des rubriques audit de Collecte documentaire N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 2310 / Norme 2330\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = Liste de collecte documentaire N-1 (PBC list)\n[Doc 2 de [Contexte data]] = Note de synthèse de la revue du dossier N-1\n[Doc 3 de [Contexte data]] = Inventaire des documents déjà valides et inchangés\n[Doc 4 de [Contexte data]] = Liste des procédures/organigrammes modifiés depuis N-1\n[Doc 5 de [Contexte data]] = Liste actualisée des comptes bancaires et relevés N requis (MT940/PDF)\n[Doc 6 de [Contexte data]] = États de rapprochement bancaire N et balances 512 N à collecter\n[Doc 7 de [Contexte data]] = Extractions Grand Livre 512 et journaux de trésorerie N\n[Doc 8 de [Contexte data]] = Preuves de clôture des recommandations N-1 à collecter\n[Doc 9 de [Contexte data]] = Formats de fichiers imposés et spécifications techniques d'extraction\n[Doc 10 de [Contexte data]] = Calendrier de mise à disposition et destinataires des demandes"
        },
        {
          "id": "actualisation-du-questionnaire-de-prise-de-connaissance",
          "label": "Actualisation du questionnaire de prise de connaissance",
          "norme": "2201 / Norme 2310",
          "styleKind": "simple",
          "command": "[Commande no] = 29\n[Logiciel] = E-audit pro\n[Phase] = Actualisation des étapes de mission N-1\n[Etape de mission] = Actualisation du questionnaire de prise de connaissance\n[Nature de [Etape de mission]] = [Actualisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Actualisation de la collecte documentaire\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Cibler uniquement les changements\n[Modele] : Sous processus, Question N-1, Réponse N-1, Changement N, Question mise à jour\n[Document etape sequentiel] = Questionnaire prise de connaissance N-1, Note de synthèse de la revue du dossier N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Comparaison automatique N / N-1, Extraction des rubriques audit de Questionnaire prise de connaissance N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 2201 / Norme 2310\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = QPC N-1 rempli et annoté (stable vs variable)\n[Doc 2 de [Contexte data]] = Note de synthèse de la revue du dossier N-1\n[Doc 3 de [Contexte data]] = Liste des changements de procédures depuis N-1\n[Doc 4 de [Contexte data]] = Liste des nouveaux interlocuteurs / organigramme N\n[Doc 5 de [Contexte data]] = Événements significatifs et évolutions SI bancaires depuis N-1\n[Doc 6 de [Contexte data]] = Nouvelles questions sur les recommandations ouvertes/récurrentes\n[Doc 7 de [Contexte data]] = Questions ciblées sur le traitement des suspens âgés en N\n[Doc 8 de [Contexte data]] = Questions sur les nouveaux comptes, devises ou moyens de paiement\n[Doc 9 de [Contexte data]] = Questions sur les contrôles anti-fraude et validation des IBAN\n[Doc 10 de [Contexte data]] = Guide d'entretien actualisé pour les réunions de lancement N"
        },
        {
          "id": "actualisation-de-la-cartographie-des-processus",
          "label": "Actualisation de la cartographie des processus",
          "norme": "2120 / Norme 2130",
          "styleKind": "design",
          "command": "[Commande no] = 30\n[Logiciel] = E-audit pro\n[Phase] = Actualisation des étapes de mission N-1\n[Etape de mission] = Actualisation de la cartographie des processus\n[Nature de [Etape de mission]] = [Actualisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Actualisation du questionnaire de prise de connaissance\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = rapprochements bancaires\n[Objectif] = Refléter les évolutions organisationnelles\n[Modele] : Cycle, Processus, Sous processus, Opération N-1, Opération N, Changement, Acteur\n[Document etape sequentiel] = Cartographie des processus N-1, Note de synthèse de la revue du dossier N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Comparaison automatique N / N-1, Extraction des rubriques audit de Cartographie des processus N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 7\n\n[Norme cripp] = Norme 2120 / Norme 2130\n[Documents [Contexte data]] = Activate\nNb de [Documents [Contexte data]] = 10\n[Doc 1 de [Contexte data]] = Cartographie des processus N-1 (cycle trésorerie / ERB)\n[Doc 2 de [Contexte data]] = Note de synthèse de la revue du dossier N-1\n[Doc 3 de [Contexte data]] = Organigramme actualisé et fiches de poste N\n[Doc 4 de [Contexte data]] = Procédure de rapprochement bancaire N actualisée\n[Doc 5 de [Contexte data]] = Architecture des flux applicatifs (Banque ↔ EBICS ↔ TMS ↔ ERP)\n[Doc 6 de [Contexte data]] = Matrice RACI actualisée (préparation, justification, revue, comptabilisation)\n[Doc 7 de [Contexte data]] = Liste des opérations automatisées vs manuelles en N\n[Doc 8 de [Contexte data]] = Règles de gestion des écarts, rejets et suspens en N\n[Doc 9 de [Contexte data]] = Liste des nouveaux sous-processus (cartes affaires, PSP, devises)\n[Doc 10 de [Contexte data]] = Comptes rendus des entretiens de prise de connaissance N"
        }
      ]
    }
  ],
  "e-revision": [
    {
      "id": "phase-de-reconduction-et-d-acceptation",
      "label": "Phase de reconduction et d'acceptation",
      "etapes": [
        {
          "id": "questionnaire-de-reconduction-et-revue-des-conclusions-de-l-exercice-precedent",
          "label": "Questionnaire de reconduction et revue des conclusions de l'exercice précédent",
          "norme": "ISA 210 / ISA 220",
          "styleKind": "simple",
          "command": "[Commande no] = 1\n[Logiciel] = E-revision\n[Phase] = Phase de reconduction et d'acceptation\n[Etape de mission] = Questionnaire de reconduction et revue des conclusions de l'exercice précédent\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Plan annuel d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Questionnaire généré, points d'attention repris du dossier permanent N-1\n[Modele] : Rubrique, Conclusion N-1, Point d'attention, Statut N, Décision\n[Document etape sequentiel] = Dossier permanent N-1, Rapport de mission N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Dossier permanent N-1, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 210 / ISA 220\n[Documents [Contexte data]] = Dossier permanent N-1, Rapport de mission N-1, Note de synthèse fin de mission N-1, Lettre de mission N-1, Historique des honoraires"
        },
        {
          "id": "evaluation-des-menaces-a-l-independance-et-revue-des-honoraires",
          "label": "Évaluation des menaces à l'indépendance et revue des honoraires",
          "norme": "ISA 220 / Code d'éthique IESBA",
          "styleKind": "simple",
          "command": "[Commande no] = 2\n[Logiciel] = E-revision\n[Phase] = Phase de reconduction et d'acceptation\n[Etape de mission] = Évaluation des menaces à l'indépendance et revue des honoraires\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Questionnaire de reconduction et revue des conclusions de l'exercice précédent\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Questionnaire de menaces et ratio de dépendance économique calculé depuis les honoraires saisis\n[Modele] : Menace, Nature, Source, Mesure de sauvegarde, Conclusion\n[Document etape sequentiel] = Honoraires N et N-1, Questionnaire d'indépendance\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Honoraires N et N-1, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 220 / Code d'éthique IESBA\n[Documents [Contexte data]] = Honoraires audit et hors audit N et N-1, Liste des services rendus au client, Déclarations d'indépendance de l'équipe, Politique d'indépendance du cabinet, Liens financiers ou personnels déclarés"
        },
        {
          "id": "controle-de-conformite-lab-ft-du-client",
          "label": "Contrôle de conformité LAB/FT du client",
          "norme": "Réglementation LAB/FT / ISA 250",
          "styleKind": "simple",
          "command": "[Commande no] = 3\n[Logiciel] = E-revision\n[Phase] = Phase de reconduction et d'acceptation\n[Etape de mission] = Contrôle de conformité LAB/FT du client\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Évaluation des menaces à l'indépendance et revue des honoraires\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Questionnaire de vigilance standard\n[Modele] : Critère de vigilance, Réponse, Source, Niveau de risque, Mesure\n[Document etape sequentiel] = Fiche d'identité de l'entité\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Fiche d'identité de l'entité, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Réglementation LAB/FT / ISA 250\n[Documents [Contexte data]] = Statuts et extrait RCCM, Liste des bénéficiaires effectifs, Liste des administrateurs et dirigeants, Pays et zones d'activité, Résultats de screening PPE et sanctions"
        },
        {
          "id": "confirmation-de-la-competence-et-des-ressources-de-l-equipe",
          "label": "Confirmation de la compétence et des ressources de l'équipe",
          "norme": "ISA 220",
          "styleKind": "simple",
          "command": "[Commande no] = 4\n[Logiciel] = E-revision\n[Phase] = Phase de reconduction et d'acceptation\n[Etape de mission] = Confirmation de la compétence et des ressources de l'équipe\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Contrôle de conformité LAB/FT du client\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Adéquation profils / secteur du client\n[Modele] : Poste, Profil requis, Collaborateur proposé, Adéquation, Formation requise\n[Document etape sequentiel] = Plan d'affectation N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Plan d'affectation N-1, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 220\n[Documents [Contexte data]] = Matrice des compétences du cabinet, Profils et certifications des collaborateurs, Disponibilités de l'équipe, Besoins sectoriels du client, Équipe N-1"
        },
        {
          "id": "mise-a-jour-de-la-lettre-de-mission",
          "label": "Mise à jour de la lettre de mission",
          "norme": "ISA 210",
          "styleKind": "document",
          "command": "[Commande no] = 5\n[Logiciel] = E-revision\n[Phase] = Phase de reconduction et d'acceptation\n[Etape de mission] = Mise à jour de la lettre de mission\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Confirmation de la compétence et des ressources de l'équipe\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Lettre pré-remplie avec périmètre, responsabilités et honoraires\n[Modele] : Rubrique, Valeur N-1, Valeur N, Mise à jour effectuée\n[Document etape sequentiel] = Lettre de mission N-1, Évaluation des menaces à l'indépendance\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Lettre de mission N-1, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 4\n\n[Norme cripp] = ISA 210\n[Documents [Contexte data]] = Lettre de mission N-1, Honoraires proposés N, Périmètre et référentiel comptable (SYSCOHADA révisé), Calendrier prévisionnel, Modifications réglementaires ou statutaires"
        }
      ]
    },
    {
      "id": "phase-de-connaissance-de-l-entite",
      "label": "Phase de connaissance de l'entité",
      "etapes": [
        {
          "id": "mise-a-jour-de-la-fiche-d-identite-de-l-entite",
          "label": "Mise à jour de la fiche d'identité de l'entité",
          "norme": "ISA 315",
          "styleKind": "simple",
          "command": "[Commande no] = 6\n[Logiciel] = E-revision\n[Phase] = Phase de connaissance de l'entité\n[Etape de mission] = Mise à jour de la fiche d'identité de l'entité\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Mise à jour de la lettre de mission\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Fiche reprise du dossier permanent, changements signalés\n[Modele] : Rubrique, Valeur N-1, Valeur N, Changement, Source\n[Document etape sequentiel] = Dossier permanent N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Dossier permanent N-1, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 315\n[Documents [Contexte data]] = Fiche d'identité N-1, Statuts à jour et RCCM, Organigramme juridique, Liste des dirigeants et administrateurs, Actionnariat actualisé"
        },
        {
          "id": "note-d-actualisation-de-l-activite-et-du-modele-economique",
          "label": "Note d'actualisation de l'activité et du modèle économique",
          "norme": "ISA 315",
          "styleKind": "document",
          "command": "[Commande no] = 7\n[Logiciel] = E-revision\n[Phase] = Phase de connaissance de l'entité\n[Etape de mission] = Note d'actualisation de l'activité et du modèle économique\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Mise à jour de la fiche d'identité de l'entité\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Synthèse des évolutions de l'exercice\n[Modele] : Axe, Situation N-1, Évolution N, Risque associé, Impact audit\n[Document etape sequentiel] = Fiche d'identité de l'entité, Rapport de gestion\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Fiche d'identité de l'entité, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 315\n[Documents [Contexte data]] = Rapport de gestion N-1 et projet N, Plan stratégique et budget, Répartition du chiffre d'affaires par activité, Contrats clés clients et fournisseurs, Presse et communications de l'entité"
        },
        {
          "id": "guide-et-compte-rendu-des-entretiens-de-planification",
          "label": "Guide et compte rendu des entretiens de planification",
          "norme": "ISA 315 / ISA 260",
          "styleKind": "document",
          "command": "[Commande no] = 8\n[Logiciel] = E-revision\n[Phase] = Phase de connaissance de l'entité\n[Etape de mission] = Guide et compte rendu des entretiens de planification\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Note d'actualisation de l'activité et du modèle économique\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Guides par interlocuteur (direction, DAF, audit interne, gouvernance), comptes rendus structurés\n[Modele] : Interlocuteur, Thème, Question, Réponse, Suite à donner\n[Document etape sequentiel] = Fiche d'identité de l'entité, Note d'actualisation de l'activité\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Fiche d'identité de l'entité, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 315 / ISA 260\n[Documents [Contexte data]] = Organigramme N, Comptes rendus d'entretiens N-1, Cartographie des risques de l'entité, Rapports d'audit interne, PV du conseil d'administration"
        },
        {
          "id": "analyse-des-faits-marquants-et-des-changements",
          "label": "Analyse des faits marquants et des changements",
          "norme": "ISA 315",
          "styleKind": "simple",
          "command": "[Commande no] = 9\n[Logiciel] = E-revision\n[Phase] = Phase de connaissance de l'entité\n[Etape de mission] = Analyse des faits marquants et des changements\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Guide et compte rendu des entretiens de planification\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Opérations significatives et changements (organisation, systèmes, dirigeants) à partir des documents importés\n[Modele] : Événement, Date, Domaine impacté, Risque d'anomalie, Procédure associée\n[Document etape sequentiel] = Note d'actualisation de l'activité\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Note d'actualisation de l'activité, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 315\n[Documents [Contexte data]] = PV d'assemblées et du conseil, Contrats et avenants signés, Notes de direction, Changements de systèmes d'information, Opérations de restructuration ou de financement"
        },
        {
          "id": "analyse-sectorielle-reglementaire-et-de-l-environnement-economique",
          "label": "Analyse sectorielle, réglementaire et de l'environnement économique",
          "norme": "ISA 315 / ISA 250",
          "styleKind": "document",
          "command": "[Commande no] = 10\n[Logiciel] = E-revision\n[Phase] = Phase de connaissance de l'entité\n[Etape de mission] = Analyse sectorielle, réglementaire et de l'environnement économique\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Analyse des faits marquants et des changements\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Note actualisée, risques par secteur\n[Modele] : Facteur, Description, Source, Risque pour l'entité, Assertion concernée\n[Document etape sequentiel] = Note d'actualisation de l'activité\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Note d'actualisation de l'activité, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 315 / ISA 250\n[Documents [Contexte data]] = Études sectorielles, Textes réglementaires applicables (OHADA, BCEAO, fiscal), Indicateurs macroéconomiques, Benchmark des concurrents, Évolutions fiscales de l'exercice"
        },
        {
          "id": "revue-des-pv-du-budget-des-reportings-et-des-controles-en-cours",
          "label": "Revue des PV, du budget, des reportings et des contrôles en cours",
          "norme": "ISA 315 / ISA 250",
          "styleKind": "simple",
          "command": "[Commande no] = 11\n[Logiciel] = E-revision\n[Phase] = Phase de connaissance de l'entité\n[Etape de mission] = Revue des PV, du budget, des reportings et des contrôles en cours\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Analyse sectorielle, réglementaire et de l'environnement économique\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Synthèse des documents importés (décisions, litiges, écarts, redressements possibles)\n[Modele] : Document, Date, Décision ou écart, Impact comptable, Procédure à prévoir\n[Document etape sequentiel] = Faits marquants, Fiche d'identité de l'entité\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Faits marquants, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 315 / ISA 250\n[Documents [Contexte data]] = PV d'assemblées et du conseil, Budget N et réalisé, Reportings de gestion, Courriers de l'administration fiscale, Correspondances avocats et litiges"
        },
        {
          "id": "mise-a-jour-de-la-liste-des-parties-liees",
          "label": "Mise à jour de la liste des parties liées",
          "norme": "ISA 550",
          "styleKind": "simple",
          "command": "[Commande no] = 12\n[Logiciel] = E-revision\n[Phase] = Phase de connaissance de l'entité\n[Etape de mission] = Mise à jour de la liste des parties liées\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Revue des PV, du budget, des reportings et des contrôles en cours\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Reprise du dossier permanent\n[Modele] : Partie liée, Nature du lien, Transactions N, Solde, Risque\n[Document etape sequentiel] = Dossier permanent N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Dossier permanent N-1, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 550\n[Documents [Contexte data]] = Liste des parties liées N-1, Registre des conventions réglementées, Organigramme du groupe, Comptes courants d'associés, Déclarations des dirigeants"
        }
      ]
    },
    {
      "id": "phase-de-procedures-analytiques",
      "label": "Phase de procédures analytiques",
      "etapes": [
        {
          "id": "balance-comparative-n-n-1-et-variations-du-bilan-et-du-resultat",
          "label": "Balance comparative N / N-1 et variations du bilan et du résultat",
          "norme": "ISA 315 / ISA 520",
          "styleKind": "design",
          "command": "[Commande no] = 13\n[Logiciel] = E-revision\n[Phase] = Phase de procédures analytiques\n[Etape de mission] = Balance comparative N / N-1 et variations du bilan et du résultat\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Mise à jour de la liste des parties liées\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Calcul par import des balances, complète Revue analytique générale et Lead balance\n[Modele] : Compte, Libellé, Solde N, Solde N-1, Variation, Variation en pourcentage, Explication\n[Document etape sequentiel] = Balances générales N et N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Balances générales N et N-1, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 7\n\n[Norme cripp] = ISA 315 / ISA 520\n[Documents [Contexte data]] = Balance générale N, Balance générale N-1, Plan comptable SYSCOHADA révisé, Grand livre N, Bilan et compte de résultat N-1"
        },
        {
          "id": "ratios-financiers-et-indicateurs-cles",
          "label": "Ratios financiers et indicateurs clés",
          "norme": "ISA 520",
          "styleKind": "design",
          "command": "[Commande no] = 14\n[Logiciel] = E-revision\n[Phase] = Phase de procédures analytiques\n[Etape de mission] = Ratios financiers et indicateurs clés\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Balance comparative N / N-1 et variations du bilan et du résultat\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Calcul direct depuis la balance\n[Modele] : Ratio, Formule, Valeur N, Valeur N-1, Variation, Commentaire\n[Document etape sequentiel] = Balance comparative\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Balance comparative, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = ISA 520\n[Documents [Contexte data]] = Balance générale N, Balance générale N-1, Ratios sectoriels de référence, Budget N, Rapport de gestion"
        },
        {
          "id": "analyse-de-la-marge-et-du-chiffre-d-affaires-par-ligne-d-activite",
          "label": "Analyse de la marge et du chiffre d'affaires par ligne d'activité",
          "norme": "ISA 520",
          "styleKind": "design",
          "command": "[Commande no] = 15\n[Logiciel] = E-revision\n[Phase] = Phase de procédures analytiques\n[Etape de mission] = Analyse de la marge et du chiffre d'affaires par ligne d'activité\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Ratios financiers et indicateurs clés\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Analyse sur import des données de ventes\n[Modele] : Ligne d'activité, Chiffre d'affaires N, Chiffre d'affaires N-1, Marge N, Marge N-1, Variation, Explication\n[Document etape sequentiel] = Balance comparative\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Balance comparative, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 7\n\n[Norme cripp] = ISA 520\n[Documents [Contexte data]] = Journal des ventes N, Journal des ventes N-1, Tarifs et grilles de prix, Statistiques de volumes, Comptabilité analytique"
        },
        {
          "id": "rapprochement-des-donnees-financieres-et-non-financieres",
          "label": "Rapprochement des données financières et non financières",
          "norme": "ISA 520",
          "styleKind": "simple",
          "command": "[Commande no] = 16\n[Logiciel] = E-revision\n[Phase] = Phase de procédures analytiques\n[Etape de mission] = Rapprochement des données financières et non financières\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Analyse de la marge et du chiffre d'affaires par ligne d'activité\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Test de vraisemblance sur données importées\n[Modele] : Indicateur non financier, Valeur, Donnée financière associée, Écart, Conclusion\n[Document etape sequentiel] = Analyse de la marge et du chiffre d'affaires\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Analyse de la marge et du chiffre d'affaires, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 520\n[Documents [Contexte data]] = Effectifs et masse salariale, Volumes produits et vendus, Consommations d'énergie, Kilomètres ou heures facturés, Balance générale N"
        },
        {
          "id": "analyse-previsionnelle-de-la-tresorerie-et-situations-intermediaires",
          "label": "Analyse prévisionnelle de la trésorerie et situations intermédiaires",
          "norme": "ISA 315 / ISA 570",
          "styleKind": "design",
          "command": "[Commande no] = 17\n[Logiciel] = E-revision\n[Phase] = Phase de procédures analytiques\n[Etape de mission] = Analyse prévisionnelle de la trésorerie et situations intermédiaires\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Rapprochement des données financières et non financières\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Calcul sur balance à date\n[Modele] : Période, Solde de trésorerie, Encaissements, Décaissements, Variation, Alerte\n[Document etape sequentiel] = Balance comparative, Ratios financiers\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Balance comparative, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = ISA 315 / ISA 570\n[Documents [Contexte data]] = Balance à date intermédiaire, Plan de trésorerie, Relevés bancaires, Échéancier des dettes et créances, Situations intermédiaires"
        }
      ]
    },
    {
      "id": "phase-de-comprehension-du-controle-interne",
      "label": "Phase de compréhension du contrôle interne",
      "etapes": [
        {
          "id": "descriptions-et-cartographie-des-cycles-significatifs",
          "label": "Descriptions et cartographie des cycles significatifs",
          "norme": "ISA 315",
          "styleKind": "design",
          "command": "[Commande no] = 18\n[Logiciel] = E-revision\n[Phase] = Phase de compréhension du contrôle interne\n[Etape de mission] = Descriptions et cartographie des cycles significatifs\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Analyse prévisionnelle de la trésorerie et situations intermédiaires\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Cycles retenus selon la matérialité\n[Modele] : Cycle, Processus, Sous processus, Opération, Acteur, Système\n[Document etape sequentiel] = Balance comparative, Seuils de signification\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Balance comparative, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = ISA 315\n[Documents [Contexte data]] = Manuel des procédures, Organigramme et fiches de poste, Balance générale N, Cartographie des applications, Descriptions de cycles N-1"
        },
        {
          "id": "questionnaire-de-prise-de-connaissance-par-cycle",
          "label": "Questionnaire de prise de connaissance par cycle",
          "norme": "ISA 315",
          "styleKind": "simple",
          "command": "[Commande no] = 19\n[Logiciel] = E-revision\n[Phase] = Phase de compréhension du contrôle interne\n[Etape de mission] = Questionnaire de prise de connaissance par cycle\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Descriptions et cartographie des cycles significatifs\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Généré par cycle comptable\n[Modele] : Cycle, Question, Réponse, Contrôle clé identifié, Document\n[Document etape sequentiel] = Cartographie des cycles significatifs\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Cartographie des cycles significatifs, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 315\n[Documents [Contexte data]] = Manuel des procédures, Descriptions de cycles, Questionnaires N-1, Comptes rendus d'entretiens, Matrice des contrôles N-1"
        },
        {
          "id": "tests-de-cheminement-walkthroughs",
          "label": "Tests de cheminement (walkthroughs)",
          "norme": "ISA 315",
          "styleKind": "design",
          "command": "[Commande no] = 20\n[Logiciel] = E-revision\n[Phase] = Phase de compréhension du contrôle interne\n[Etape de mission] = Tests de cheminement (walkthroughs)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Questionnaire de prise de connaissance par cycle\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Feuille de test générée par processus clé\n[Modele] : Processus, Étape, Document suivi, Contrôle observé, Conclusion\n[Document etape sequentiel] = Questionnaire de prise de connaissance par cycle\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Questionnaire de prise de connaissance par cycle, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 315\n[Documents [Contexte data]] = Cartographie des cycles, Échantillon d'opérations de bout en bout, Manuel des procédures, Pièces justificatives associées, Walkthroughs N-1"
        },
        {
          "id": "evaluation-de-l-environnement-de-controle-de-l-evaluation-des-risques-et-du-suivi-des-controles",
          "label": "Évaluation de l'environnement de contrôle, de l'évaluation des risques et du suivi des contrôles",
          "norme": "ISA 315",
          "styleKind": "simple",
          "command": "[Commande no] = 21\n[Logiciel] = E-revision\n[Phase] = Phase de compréhension du contrôle interne\n[Etape de mission] = Évaluation de l'environnement de contrôle, de l'évaluation des risques et du suivi des contrôles\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Tests de cheminement (walkthroughs)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Questionnaire structuré, conclusion rédigée\n[Modele] : Composante, Question, Réponse, Évaluation, Conclusion\n[Document etape sequentiel] = Rapport d'audit interne, Entretiens de planification\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Rapport d'audit interne, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 315\n[Documents [Contexte data]] = Code de conduite et chartes, Organigramme de gouvernance, Dispositif de gestion des risques, Rapports d'audit interne, PV du comité d'audit"
        },
        {
          "id": "matrice-des-controles-cles-par-cycle",
          "label": "Matrice des contrôles clés par cycle",
          "norme": "ISA 315 / ISA 330",
          "styleKind": "design",
          "command": "[Commande no] = 22\n[Logiciel] = E-revision\n[Phase] = Phase de compréhension du contrôle interne\n[Etape de mission] = Matrice des contrôles clés par cycle\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Évaluation de l'environnement de contrôle, de l'évaluation des risques et du suivi des contrôles\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Tirée de la base de contrôles, étend Matrice de contrôle des comptes\n[Modele] : Cycle, Risque, Assertion, Contrôle clé, Type, Fréquence, Preuve\n[Document etape sequentiel] = Cartographie des cycles, Tests de cheminement\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Cartographie des cycles, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 7\n\n[Norme cripp] = ISA 315 / ISA 330\n[Documents [Contexte data]] = Base de contrôles E-revision, Manuel des procédures, Résultats des walkthroughs, Matrice des contrôles N-1, Cartographie des risques"
        },
        {
          "id": "evaluation-des-controles-informatiques-generaux-et-applicatifs",
          "label": "Évaluation des contrôles informatiques généraux et applicatifs",
          "norme": "ISA 315",
          "styleKind": "simple",
          "command": "[Commande no] = 23\n[Logiciel] = E-revision\n[Phase] = Phase de compréhension du contrôle interne\n[Etape de mission] = Évaluation des contrôles informatiques généraux et applicatifs\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Matrice des contrôles clés par cycle\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Questionnaire SI standard\n[Modele] : Domaine SI, Question, Réponse, Application concernée, Évaluation\n[Document etape sequentiel] = Cartographie des cycles\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Cartographie des cycles, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 315\n[Documents [Contexte data]] = Cartographie des applications, Politique de sécurité SI, Plan de sauvegarde et continuité, Procédures de gestion des changements, Rapports d'audit SI"
        },
        {
          "id": "revue-des-habilitations-et-de-la-separation-des-taches",
          "label": "Revue des habilitations et de la séparation des tâches",
          "norme": "ISA 315 / ISA 330",
          "styleKind": "design",
          "command": "[Commande no] = 24\n[Logiciel] = E-revision\n[Phase] = Phase de compréhension du contrôle interne\n[Etape de mission] = Revue des habilitations et de la séparation des tâches\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Évaluation des contrôles informatiques généraux et applicatifs\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Test sur matrice d'habilitations importée\n[Modele] : Utilisateur, Profil, Fonction, Droit attribué, Conflit détecté, Conclusion\n[Document etape sequentiel] = Évaluation des contrôles informatiques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Évaluation des contrôles informatiques, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = ISA 315 / ISA 330\n[Documents [Contexte data]] = Matrice d'habilitations ERP, Liste des utilisateurs actifs, Fiches de poste, Liste du personnel et mouvements RH, Matrice de séparation des tâches"
        },
        {
          "id": "tableau-des-deficiences-de-controle-interne-et-suivi-des-recommandations-n-1",
          "label": "Tableau des déficiences de contrôle interne et suivi des recommandations N-1",
          "norme": "ISA 265",
          "styleKind": "design",
          "command": "[Commande no] = 25\n[Logiciel] = E-revision\n[Phase] = Phase de compréhension du contrôle interne\n[Etape de mission] = Tableau des déficiences de contrôle interne et suivi des recommandations N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Revue des habilitations et de la séparation des tâches\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Déficiences qualifiées, suivi automatisé des recommandations\n[Modele] : Déficience, Cycle, Gravité, Recommandation, Statut N-1, Statut N\n[Document etape sequentiel] = Matrice des contrôles clés, Lettre de contrôle interne N-1\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Matrice des contrôles clés, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = ISA 265\n[Documents [Contexte data]] = Lettre de contrôle interne N-1, Suivi des recommandations N-1, Résultats des tests de contrôles, Rapports d'audit interne, Réponses de la direction"
        },
        {
          "id": "evaluation-des-prestataires-externalises",
          "label": "Évaluation des prestataires externalisés",
          "norme": "ISA 402",
          "styleKind": "simple",
          "command": "[Commande no] = 26\n[Logiciel] = E-revision\n[Phase] = Phase de compréhension du contrôle interne\n[Etape de mission] = Évaluation des prestataires externalisés\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Tableau des déficiences de contrôle interne et suivi des recommandations N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Questionnaire de risques de sous-traitance\n[Modele] : Prestataire, Service externalisé, Risque, Rapport d'assurance disponible, Évaluation\n[Document etape sequentiel] = Cartographie des cycles\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Cartographie des cycles, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 402\n[Documents [Contexte data]] = Liste des prestataires externalisés, Contrats de sous-traitance, Rapports d'assurance du prestataire, Flux de données externalisés, Revues de performance des prestataires"
        }
      ]
    },
    {
      "id": "phase-d-evaluation-des-risques",
      "label": "Phase d'évaluation des risques",
      "etapes": [
        {
          "id": "guide-de-l-atelier-d-evaluation-des-risques-de-l-equipe",
          "label": "Guide de l'atelier d'évaluation des risques de l'équipe",
          "norme": "ISA 315 / ISA 240",
          "styleKind": "document",
          "command": "[Commande no] = 27\n[Logiciel] = E-revision\n[Phase] = Phase d'évaluation des risques\n[Etape de mission] = Guide de l'atelier d'évaluation des risques de l'équipe\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Évaluation des prestataires externalisés\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Support généré depuis les risques identifiés\n[Modele] : Thème, Risque identifié, Question de discussion, Participant, Décision\n[Document etape sequentiel] = Entretiens de planification, Faits marquants\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Entretiens de planification, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 315 / ISA 240\n[Documents [Contexte data]] = Compte rendu des entretiens, Note sur l'activité et le secteur, Analyse des faits marquants, Ratios et analyses préliminaires, Risques de fraude connus"
        },
        {
          "id": "risques-d-anomalies-significatives-etats-financiers-et-assertions",
          "label": "Risques d'anomalies significatives (états financiers et assertions)",
          "norme": "ISA 315",
          "styleKind": "design",
          "command": "[Commande no] = 28\n[Logiciel] = E-revision\n[Phase] = Phase d'évaluation des risques\n[Etape de mission] = Risques d'anomalies significatives (états financiers et assertions)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Guide de l'atelier d'évaluation des risques de l'équipe\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Risques liés aux comptes et aux assertions, étend Évaluation risque\n[Modele] : Poste, Cycle, Risque, Assertion, Probabilité, Impact, Criticité\n[Document etape sequentiel] = Atelier d'évaluation des risques, Balance comparative\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Atelier d'évaluation des risques, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 7\n\n[Norme cripp] = ISA 315\n[Documents [Contexte data]] = Balance comparative, Analyse des faits marquants, Cartographie des cycles, Résultats des analyses analytiques, Risques N-1"
        },
        {
          "id": "risque-inherent-et-risque-lie-au-controle-interne-par-poste",
          "label": "Risque inhérent et risque lié au contrôle interne par poste",
          "norme": "ISA 315",
          "styleKind": "design",
          "command": "[Commande no] = 29\n[Logiciel] = E-revision\n[Phase] = Phase d'évaluation des risques\n[Etape de mission] = Risque inhérent et risque lié au contrôle interne par poste\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Risques d'anomalies significatives (états financiers et assertions)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Cotation par poste du bilan\n[Modele] : Poste du bilan, Risque inhérent, Risque lié au contrôle interne, Risque combiné, Justification\n[Document etape sequentiel] = Risques d'anomalies significatives, Matrice des contrôles clés\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Risques d'anomalies significatives, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 315\n[Documents [Contexte data]] = Risques d'anomalies significatives, Matrice des contrôles clés, Évaluation de l'environnement de contrôle, Balance comparative, Cotation N-1"
        },
        {
          "id": "matrice-de-risques-significatifs",
          "label": "Matrice de risques significatifs",
          "norme": "ISA 315",
          "styleKind": "design",
          "command": "[Commande no] = 30\n[Logiciel] = E-revision\n[Phase] = Phase d'évaluation des risques\n[Etape de mission] = Matrice de risques significatifs\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Risque inhérent et risque lié au contrôle interne par poste\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Isole les risques à attention particulière\n[Modele] : Risque, Poste, Assertion, Raison du caractère significatif, Réponse prévue\n[Document etape sequentiel] = Risque inhérent et risque lié au contrôle\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Risque inhérent et risque lié au contrôle, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 315\n[Documents [Contexte data]] = Cotation des risques par poste, Évaluation du risque de fraude, Estimations comptables, Opérations inhabituelles, Parties liées"
        },
        {
          "id": "matrice-risques-assertions-procedures",
          "label": "Matrice risques – assertions – procédures",
          "norme": "ISA 315 / ISA 330",
          "styleKind": "design",
          "command": "[Commande no] = 31\n[Logiciel] = E-revision\n[Phase] = Phase d'évaluation des risques\n[Etape de mission] = Matrice risques – assertions – procédures\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Matrice de risques significatifs\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Lien automatique vers les feuilles de test et le programme de contrôle\n[Modele] : Risque, Assertion, Poste, Procédure, Feuille de test, Référence\n[Document etape sequentiel] = Matrice de risques significatifs\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Matrice de risques significatifs, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = ISA 315 / ISA 330\n[Documents [Contexte data]] = Matrice de risques significatifs, Base des feuilles de test E-revision, Programme de contrôle N-1, Matrice des contrôles clés, Seuils de signification"
        },
        {
          "id": "evaluation-du-risque-de-fraude",
          "label": "Évaluation du risque de fraude",
          "norme": "ISA 240",
          "styleKind": "design",
          "command": "[Commande no] = 32\n[Logiciel] = E-revision\n[Phase] = Phase d'évaluation des risques\n[Etape de mission] = Évaluation du risque de fraude\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Matrice risques – assertions – procédures\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Triangle de la fraude, produits, contournement par la direction\n[Modele] : Facteur, Pression, Opportunité, Rationalisation, Risque de fraude, Réponse\n[Document etape sequentiel] = Atelier d'évaluation des risques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Atelier d'évaluation des risques, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = ISA 240\n[Documents [Contexte data]] = Entretiens avec la direction et la gouvernance, Dispositif anti-fraude, Incidents et alertes éthiques, Objectifs et primes de la direction, Résultats des analyses analytiques"
        },
        {
          "id": "analyse-des-indicateurs-de-fraude-red-flags",
          "label": "Analyse des indicateurs de fraude (red flags)",
          "norme": "ISA 240",
          "styleKind": "design",
          "command": "[Commande no] = 33\n[Logiciel] = E-revision\n[Phase] = Phase d'évaluation des risques\n[Etape de mission] = Analyse des indicateurs de fraude (red flags)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Évaluation du risque de fraude\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Détection sur données importées (écritures manuelles, anomalies)\n[Modele] : Test, Population, Anomalie détectée, Montant, Gravité, Suite\n[Document etape sequentiel] = Évaluation du risque de fraude\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Évaluation du risque de fraude, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = ISA 240\n[Documents [Contexte data]] = Journal comptable complet N, Écritures manuelles et de clôture, Liste des utilisateurs saisisseurs, Écritures hors horaires, Balance générale N"
        },
        {
          "id": "risques-sur-les-estimations-comptables-et-les-parties-liees",
          "label": "Risques sur les estimations comptables et les parties liées",
          "norme": "ISA 540 / ISA 550",
          "styleKind": "design",
          "command": "[Commande no] = 34\n[Logiciel] = E-revision\n[Phase] = Phase d'évaluation des risques\n[Etape de mission] = Risques sur les estimations comptables et les parties liées\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Analyse des indicateurs de fraude (red flags)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Provisions, dépréciations, apparentés\n[Modele] : Estimation, Poste, Méthode, Incertitude, Risque, Procédure\n[Document etape sequentiel] = Matrice de risques significatifs\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Matrice de risques significatifs, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = ISA 540 / ISA 550\n[Documents [Contexte data]] = Détail des provisions et dépréciations, Méthodes d'évaluation retenues, Liste des parties liées, Hypothèses de la direction, Conventions réglementées"
        },
        {
          "id": "risques-de-non-conformite-informatique-et-premiere-application-syscohada",
          "label": "Risques de non-conformité, informatique et première application SYSCOHADA",
          "norme": "ISA 250 / ISA 315",
          "styleKind": "simple",
          "command": "[Commande no] = 35\n[Logiciel] = E-revision\n[Phase] = Phase d'évaluation des risques\n[Etape de mission] = Risques de non-conformité, informatique et première application SYSCOHADA\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Risques sur les estimations comptables et les parties liées\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Grilles d'évaluation standard\n[Modele] : Domaine, Exigence, Situation constatée, Risque, Réponse\n[Document etape sequentiel] = Évaluation des contrôles informatiques, Analyse réglementaire\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Évaluation des contrôles informatiques, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 250 / ISA 315\n[Documents [Contexte data]] = Textes applicables, Plan comptable SYSCOHADA révisé, Évaluation SI, Notes de transition comptable, Déclarations fiscales et sociales"
        },
        {
          "id": "continuite-d-exploitation-litiges-evenements-posterieurs-et-operations-inhabituelles",
          "label": "Continuité d'exploitation, litiges, événements postérieurs et opérations inhabituelles",
          "norme": "ISA 570 / ISA 560 / ISA 501",
          "styleKind": "design",
          "command": "[Commande no] = 36\n[Logiciel] = E-revision\n[Phase] = Phase d'évaluation des risques\n[Etape de mission] = Continuité d'exploitation, litiges, événements postérieurs et opérations inhabituelles\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Risques de non-conformité, informatique et première application SYSCOHADA\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Analyses structurées depuis les données importées\n[Modele] : Thème, Indice relevé, Montant, Risque, Procédure prévue\n[Document etape sequentiel] = Analyse prévisionnelle de la trésorerie, Faits marquants\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Analyse prévisionnelle de la trésorerie, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 570 / ISA 560 / ISA 501\n[Documents [Contexte data]] = Plan de trésorerie et budget, Courriers d'avocats, Litiges en cours, PV postérieurs à la clôture, Opérations inhabituelles"
        },
        {
          "id": "mise-a-jour-de-l-evaluation-en-cours-de-mission",
          "label": "Mise à jour de l'évaluation en cours de mission",
          "norme": "ISA 315 / ISA 330",
          "styleKind": "design",
          "command": "[Commande no] = 37\n[Logiciel] = E-revision\n[Phase] = Phase d'évaluation des risques\n[Etape de mission] = Mise à jour de l'évaluation en cours de mission\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Continuité d'exploitation, litiges, événements postérieurs et opérations inhabituelles\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Recalcul selon les constats des feuilles de test\n[Modele] : Risque, Cotation initiale, Constat, Cotation révisée, Modification du programme\n[Document etape sequentiel] = Matrice risques – assertions – procédures\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Matrice risques – assertions – procédures, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 315 / ISA 330\n[Documents [Contexte data]] = Constats des feuilles de test, Anomalies relevées, Matrice de risques initiale, Programme de contrôle, Notes de revue manager"
        }
      ]
    },
    {
      "id": "phase-de-seuils-de-signification",
      "label": "Phase de seuils de signification",
      "etapes": [
        {
          "id": "choix-du-referentiel-et-seuil-de-signification-global",
          "label": "Choix du référentiel et seuil de signification global",
          "norme": "ISA 320",
          "styleKind": "design",
          "command": "[Commande no] = 38\n[Logiciel] = E-revision\n[Phase] = Phase de seuils de signification\n[Etape de mission] = Choix du référentiel et seuil de signification global\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Mise à jour de l'évaluation en cours de mission\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Calcul sur produits, résultat, total actif ou capitaux propres\n[Modele] : Référentiel, Base, Montant de la base, Taux appliqué, Seuil global, Justification\n[Document etape sequentiel] = Balance comparative\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Balance comparative, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = ISA 320\n[Documents [Contexte data]] = Balance générale N, Comptes de résultat prévisionnels, Total bilan et capitaux propres, Grille de seuils du cabinet, Seuils N-1"
        },
        {
          "id": "seuil-d-execution",
          "label": "Seuil d'exécution",
          "norme": "ISA 320",
          "styleKind": "design",
          "command": "[Commande no] = 39\n[Logiciel] = E-revision\n[Phase] = Phase de seuils de signification\n[Etape de mission] = Seuil d'exécution\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Choix du référentiel et seuil de signification global\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Pourcentage appliqué au seuil global\n[Modele] : Seuil global, Pourcentage, Seuil d'exécution, Facteur de risque, Justification\n[Document etape sequentiel] = Seuil de signification global\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Seuil de signification global, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 320\n[Documents [Contexte data]] = Seuil global, Évaluation des risques, Anomalies historiques N-1, Environnement de contrôle, Grille du cabinet"
        },
        {
          "id": "seuils-specifiques-et-seuil-de-remontee-des-anomalies",
          "label": "Seuils spécifiques et seuil de remontée des anomalies",
          "norme": "ISA 320 / ISA 450",
          "styleKind": "design",
          "command": "[Commande no] = 40\n[Logiciel] = E-revision\n[Phase] = Phase de seuils de signification\n[Etape de mission] = Seuils spécifiques et seuil de remontée des anomalies\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Seuil d'exécution\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Calculs par poste sensible\n[Modele] : Poste sensible, Seuil spécifique, Seuil de remontée, Motif, Montant retenu\n[Document etape sequentiel] = Seuil d'exécution, Matrice de risques significatifs\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Seuil d'exécution, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 320 / ISA 450\n[Documents [Contexte data]] = Seuil d'exécution, Parties liées et rémunérations, Postes à risque significatif, Exigences réglementaires, Grille du cabinet"
        },
        {
          "id": "note-de-justification-des-seuils",
          "label": "Note de justification des seuils",
          "norme": "ISA 320",
          "styleKind": "document",
          "command": "[Commande no] = 41\n[Logiciel] = E-revision\n[Phase] = Phase de seuils de signification\n[Etape de mission] = Note de justification des seuils\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Seuils spécifiques et seuil de remontée des anomalies\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Note rédigée automatiquement, validation par l'associé hors automatisation\n[Modele] : Seuil, Base de calcul, Montant, Justification, Validation associé\n[Document etape sequentiel] = Seuils global, d'exécution et spécifiques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Seuils global, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 320\n[Documents [Contexte data]] = Seuil global, Seuil d'exécution, Seuils spécifiques, Évaluation des risques, Seuils N-1"
        },
        {
          "id": "revision-des-seuils-en-cours-de-mission",
          "label": "Révision des seuils en cours de mission",
          "norme": "ISA 320",
          "styleKind": "design",
          "command": "[Commande no] = 42\n[Logiciel] = E-revision\n[Phase] = Phase de seuils de signification\n[Etape de mission] = Révision des seuils en cours de mission\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Note de justification des seuils\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Recalcul depuis la balance actualisée\n[Modele] : Seuil initial, Base actualisée, Seuil révisé, Écart, Motif\n[Document etape sequentiel] = Seuil de signification global\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Seuil de signification global, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 320\n[Documents [Contexte data]] = Balance actualisée, Seuils initiaux, Résultat intermédiaire, Faits postérieurs, Note de justification des seuils"
        }
      ]
    },
    {
      "id": "phase-de-strategie-et-de-plan-de-mission",
      "label": "Phase de stratégie et de plan de mission",
      "etapes": [
        {
          "id": "strategie-generale-d-audit",
          "label": "Stratégie générale d'audit",
          "norme": "ISA 300",
          "styleKind": "document",
          "command": "[Commande no] = 43\n[Logiciel] = E-revision\n[Phase] = Phase de stratégie et de plan de mission\n[Etape de mission] = Stratégie générale d'audit\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Révision des seuils en cours de mission\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Étendue, calendrier et direction déduits des risques et seuils\n[Modele] : Rubrique, Description, Risque lié, Décision, Responsable\n[Document etape sequentiel] = Matrice de risques significatifs, Seuils de signification\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Matrice de risques significatifs, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 300\n[Documents [Contexte data]] = Matrice de risques significatifs, Seuils de signification, Évaluation du contrôle interne, Calendrier d'intervention, Stratégie N-1"
        },
        {
          "id": "plan-de-mission-detaille",
          "label": "Plan de mission détaillé",
          "norme": "ISA 300",
          "styleKind": "design",
          "command": "[Commande no] = 44\n[Logiciel] = E-revision\n[Phase] = Phase de stratégie et de plan de mission\n[Etape de mission] = Plan de mission détaillé\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Stratégie générale d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Décline la stratégie en procédures\n[Modele] : Cycle, Risque, Procédure, Nature, Étendue, Date, Responsable\n[Document etape sequentiel] = Stratégie générale d'audit\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Stratégie générale d'audit, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 7\n\n[Norme cripp] = ISA 300\n[Documents [Contexte data]] = Stratégie générale d'audit, Matrice risques – assertions – procédures, Cartographie des cycles, Plan de mission N-1, Seuils d'exécution"
        },
        {
          "id": "approche-par-cycle-et-decisions-d-appui-controle-interne-audit-interne",
          "label": "Approche par cycle et décisions d'appui (contrôle interne, audit interne)",
          "norme": "ISA 330 / ISA 610",
          "styleKind": "design",
          "command": "[Commande no] = 45\n[Logiciel] = E-revision\n[Phase] = Phase de stratégie et de plan de mission\n[Etape de mission] = Approche par cycle et décisions d'appui (contrôle interne, audit interne)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Plan de mission détaillé\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Approche proposée selon l'évaluation des contrôles\n[Modele] : Cycle, Évaluation du contrôle interne, Approche (contrôles ou substantive), Appui audit interne, Justification\n[Document etape sequentiel] = Matrice des contrôles clés, Plan de mission\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Matrice des contrôles clés, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 330 / ISA 610\n[Documents [Contexte data]] = Matrice des contrôles clés, Résultats des walkthroughs, Rapports d'audit interne, Évaluation des risques, Déficiences relevées"
        },
        {
          "id": "plan-d-echantillonnage",
          "label": "Plan d'échantillonnage",
          "norme": "ISA 530 / ISA 500",
          "styleKind": "design",
          "command": "[Commande no] = 46\n[Logiciel] = E-revision\n[Phase] = Phase de stratégie et de plan de mission\n[Etape de mission] = Plan d'échantillonnage\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Approche par cycle et décisions d'appui (contrôle interne, audit interne)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Tailles calculées selon risque et seuils\n[Modele] : Population, Poste, Méthode, Risque, Seuil d'exécution, Taille d'échantillon\n[Document etape sequentiel] = Seuils d'exécution, Approche par cycle\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Seuils d'exécution, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = ISA 530 / ISA 500\n[Documents [Contexte data]] = Balance générale N, Seuil d'exécution, Niveau de risque par cycle, Populations (journaux, listes), Grille d'échantillonnage du cabinet"
        },
        {
          "id": "plans-de-circularisation-et-d-assistance-aux-inventaires",
          "label": "Plans de circularisation et d'assistance aux inventaires",
          "norme": "ISA 505 / ISA 501",
          "styleKind": "design",
          "command": "[Commande no] = 47\n[Logiciel] = E-revision\n[Phase] = Phase de stratégie et de plan de mission\n[Etape de mission] = Plans de circularisation et d'assistance aux inventaires\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Plan d'échantillonnage\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Listes de tiers et d'inventaires générées depuis la balance\n[Modele] : Tiers ou site, Compte, Solde, Type de confirmation, Date, Responsable\n[Document etape sequentiel] = Plan d'échantillonnage\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Plan d'échantillonnage, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = ISA 505 / ISA 501\n[Documents [Contexte data]] = Balance auxiliaire clients et fournisseurs, Liste des banques et comptes, Liste des sites de stockage, Liste des avocats et assureurs, Calendrier d'inventaire"
        },
        {
          "id": "plan-des-techniques-informatisees-et-de-revue-des-ecritures-manuelles",
          "label": "Plan des techniques informatisées et de revue des écritures manuelles",
          "norme": "ISA 240 / ISA 330",
          "styleKind": "design",
          "command": "[Commande no] = 48\n[Logiciel] = E-revision\n[Phase] = Phase de stratégie et de plan de mission\n[Etape de mission] = Plan des techniques informatisées et de revue des écritures manuelles\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Plans de circularisation et d'assistance aux inventaires\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Extractions et tests définis par risque\n[Modele] : Test, Source de données, Critère, Population, Risque couvert, Responsable\n[Document etape sequentiel] = Analyse des red flags, Plan de mission\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Analyse des red flags, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = ISA 240 / ISA 330\n[Documents [Contexte data]] = Journal comptable N, Liste des écritures manuelles, Habilitations de saisie, Scripts d'extraction N-1, Dictionnaire de données ERP"
        },
        {
          "id": "plan-de-travail-sur-les-estimations-et-les-experts",
          "label": "Plan de travail sur les estimations et les experts",
          "norme": "ISA 540 / ISA 620",
          "styleKind": "design",
          "command": "[Commande no] = 49\n[Logiciel] = E-revision\n[Phase] = Phase de stratégie et de plan de mission\n[Etape de mission] = Plan de travail sur les estimations et les experts\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Plan des techniques informatisées et de revue des écritures manuelles\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Diligences par estimation\n[Modele] : Estimation, Méthode de la direction, Diligence, Expert, Date\n[Document etape sequentiel] = Risques sur les estimations comptables\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Risques sur les estimations comptables, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 540 / ISA 620\n[Documents [Contexte data]] = Détail des estimations N, Méthodes et hypothèses de la direction, Rapports d'experts, Évaluations d'actifs, Données de marché"
        },
        {
          "id": "plan-de-coordination-co-commissariat-et-d-audit-des-filiales-et-agences",
          "label": "Plan de coordination (co-commissariat) et d'audit des filiales et agences",
          "norme": "ISA 600",
          "styleKind": "design",
          "command": "[Commande no] = 50\n[Logiciel] = E-revision\n[Phase] = Phase de stratégie et de plan de mission\n[Etape de mission] = Plan de coordination (co-commissariat) et d'audit des filiales et agences\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Plan de travail sur les estimations et les experts\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Répartition des cycles et du périmètre\n[Modele] : Entité, Cycle, Auditeur responsable, Seuil de composante, Échéance\n[Document etape sequentiel] = Plan de mission\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Plan de mission, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 600\n[Documents [Contexte data]] = Organigramme juridique, Liste des filiales et agences, Seuils de composante, Contrats de co-commissariat, Instructions du groupe"
        },
        {
          "id": "programmes-de-travail-adaptes-par-cycle",
          "label": "Programmes de travail adaptés par cycle",
          "norme": "ISA 330",
          "styleKind": "design",
          "command": "[Commande no] = 51\n[Logiciel] = E-revision\n[Phase] = Phase de stratégie et de plan de mission\n[Etape de mission] = Programmes de travail adaptés par cycle\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Plan de coordination (co-commissariat) et d'audit des filiales et agences\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Généré depuis les feuilles de test, étend Programme de contrôle\n[Modele] : Cycle, Test, Objectif, Assertion, Procédure, Échantillon, Référence\n[Document etape sequentiel] = Plan de mission, Plan d'échantillonnage\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Plan de mission, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 7\n\n[Norme cripp] = ISA 330\n[Documents [Contexte data]] = Base des feuilles de test E-revision, Plan de mission, Plan d'échantillonnage, Matrice risques – assertions – procédures, Programmes N-1"
        },
        {
          "id": "plan-de-verifications-specifiques",
          "label": "Plan de vérifications spécifiques",
          "norme": "ISA 250 / ISA 720",
          "styleKind": "design",
          "command": "[Commande no] = 52\n[Logiciel] = E-revision\n[Phase] = Phase de stratégie et de plan de mission\n[Etape de mission] = Plan de vérifications spécifiques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Programmes de travail adaptés par cycle\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Conventions réglementées, conformité légale, rapport de gestion\n[Modele] : Vérification, Texte de référence, Procédure, Document, Échéance\n[Document etape sequentiel] = Stratégie générale d'audit\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Stratégie générale d'audit, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 250 / ISA 720\n[Documents [Contexte data]] = Textes légaux applicables, Liste des conventions réglementées, Rapport de gestion projet, Registre des assemblées, Liste des vérifications N-1"
        }
      ]
    },
    {
      "id": "phase-de-ressources-et-de-calendrier",
      "label": "Phase de ressources et de calendrier",
      "etapes": [
        {
          "id": "budget-d-heures-par-cycle-et-par-grade",
          "label": "Budget d'heures par cycle et par grade",
          "norme": "ISA 300 / ISA 220",
          "styleKind": "design",
          "command": "[Commande no] = 53\n[Logiciel] = E-revision\n[Phase] = Phase de ressources et de calendrier\n[Etape de mission] = Budget d'heures par cycle et par grade\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Plan de vérifications spécifiques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Ventilation selon les risques et les cycles\n[Modele] : Cycle, Grade, Heures budgétées, Taux, Coût, Écart N-1\n[Document etape sequentiel] = Plan de mission détaillé\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Plan de mission détaillé, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = ISA 300 / ISA 220\n[Documents [Contexte data]] = Plan de mission, Matrice des risques, Budget N-1 et réalisé, Grille de taux horaires, Honoraires convenus"
        },
        {
          "id": "calendrier-d-intervention-et-de-cloture",
          "label": "Calendrier d'intervention et de clôture",
          "norme": "ISA 300",
          "styleKind": "design",
          "command": "[Commande no] = 54\n[Logiciel] = E-revision\n[Phase] = Phase de ressources et de calendrier\n[Etape de mission] = Calendrier d'intervention et de clôture\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Budget d'heures par cycle et par grade\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Phases intérim, pré-clôture et final\n[Modele] : Phase, Date de début, Date de fin, Cycle, Livrable, Responsable\n[Document etape sequentiel] = Budget d'heures, Plan de mission\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Budget d'heures, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = ISA 300\n[Documents [Contexte data]] = Plan de mission, Calendrier de clôture de l'entité, Disponibilité de l'équipe, Échéances légales, Calendrier N-1"
        },
        {
          "id": "matrice-d-affectation-de-l-equipe",
          "label": "Matrice d'affectation de l'équipe",
          "norme": "ISA 220",
          "styleKind": "design",
          "command": "[Commande no] = 55\n[Logiciel] = E-revision\n[Phase] = Phase de ressources et de calendrier\n[Etape de mission] = Matrice d'affectation de l'équipe\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Calendrier d'intervention et de clôture\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Tâches réparties selon les compétences\n[Modele] : Collaborateur, Grade, Cycle affecté, Compétence, Charge\n[Document etape sequentiel] = Budget d'heures par cycle\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Budget d'heures par cycle, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 220\n[Documents [Contexte data]] = Budget d'heures, Matrice des compétences, Liste des collaborateurs, Calendrier d'intervention, Affectation N-1"
        },
        {
          "id": "note-de-briefing-de-l-equipe",
          "label": "Note de briefing de l'équipe",
          "norme": "ISA 220 / ISA 300",
          "styleKind": "document",
          "command": "[Commande no] = 56\n[Logiciel] = E-revision\n[Phase] = Phase de ressources et de calendrier\n[Etape de mission] = Note de briefing de l'équipe\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Matrice d'affectation de l'équipe\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Synthèse des risques, seuils et instructions\n[Modele] : Rubrique, Contenu, Instruction, Responsable, Échéance\n[Document etape sequentiel] = Stratégie générale, Matrice d'affectation\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Stratégie générale, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 220 / ISA 300\n[Documents [Contexte data]] = Stratégie générale d'audit, Matrice de risques significatifs, Seuils de signification, Matrice d'affectation, Calendrier d'intervention"
        },
        {
          "id": "liste-des-documents-a-fournir-par-le-client-pbc",
          "label": "Liste des documents à fournir par le client (PBC)",
          "norme": "ISA 500 / ISA 300",
          "styleKind": "design",
          "command": "[Commande no] = 57\n[Logiciel] = E-revision\n[Phase] = Phase de ressources et de calendrier\n[Etape de mission] = Liste des documents à fournir par le client (PBC)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Note de briefing de l'équipe\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Générée par cycle depuis le plan de mission\n[Modele] : Cycle, Document demandé, Format, Échéance, Interlocuteur, Statut\n[Document etape sequentiel] = Plan de mission, Programmes de travail par cycle\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Plan de mission, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = ISA 500 / ISA 300\n[Documents [Contexte data]] = Plan de mission, Programmes de travail par cycle, PBC N-1, Calendrier d'intervention, Liste des interlocuteurs de l'entité"
        }
      ]
    },
    {
      "id": "phase-de-communication-et-de-validation",
      "label": "Phase de communication et de validation",
      "etapes": [
        {
          "id": "lettre-de-planification-a-la-direction-et-aux-gouvernants",
          "label": "Lettre de planification à la direction et aux gouvernants",
          "norme": "ISA 260",
          "styleKind": "document",
          "command": "[Commande no] = 58\n[Logiciel] = E-revision\n[Phase] = Phase de communication et de validation\n[Etape de mission] = Lettre de planification à la direction et aux gouvernants\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Liste des documents à fournir par le client (PBC)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Approche, calendrier et responsabilités repris du plan\n[Modele] : Rubrique, Contenu, Destinataire, Date, Suite\n[Document etape sequentiel] = Stratégie générale d'audit, Calendrier d'intervention\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Stratégie générale d'audit, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 260\n[Documents [Contexte data]] = Stratégie générale d'audit, Calendrier d'intervention, Lettre de mission actualisée, Risques significatifs, Liste des gouvernants"
        },
        {
          "id": "compte-rendu-de-la-reunion-de-lancement",
          "label": "Compte rendu de la réunion de lancement",
          "norme": "ISA 260",
          "styleKind": "document",
          "command": "[Commande no] = 59\n[Logiciel] = E-revision\n[Phase] = Phase de communication et de validation\n[Etape de mission] = Compte rendu de la réunion de lancement\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Lettre de planification à la direction et aux gouvernants\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Trame pré-remplie, les engagements restent saisis par l'utilisateur\n[Modele] : Point à l'ordre du jour, Discussion, Décision, Responsable, Échéance\n[Document etape sequentiel] = Lettre de planification, PBC\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Lettre de planification, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 260\n[Documents [Contexte data]] = Lettre de planification, Liste PBC, Calendrier d'intervention, Liste des participants, Compte rendu N-1"
        },
        {
          "id": "checklist-de-controle-qualite-de-la-phase-de-planification",
          "label": "Checklist de contrôle qualité de la phase de planification",
          "norme": "ISA 220 / ISQM 1",
          "styleKind": "simple",
          "command": "[Commande no] = 60\n[Logiciel] = E-revision\n[Phase] = Phase de communication et de validation\n[Etape de mission] = Checklist de contrôle qualité de la phase de planification\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Compte rendu de la réunion de lancement\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Planification de la mission de révision des comptes\n[Objectif] = Vérification automatique de la complétude\n[Modele] : Étape de planification, Point de contrôle, Statut, Référence du dossier, Visa\n[Document etape sequentiel] = Ensemble des étapes de la phase de planification\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Extraction des rubriques audit de Ensemble des étapes de la phase de planification, Comparaison automatique N / N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = ISA 220 / ISQM 1\n[Documents [Contexte data]] = Dossier de planification complet, Checklist qualité du cabinet, Politique qualité ISQM 1, Notes de revue manager, Revue de planification N-1"
        }
      ]
    }
  ],
  "e-audit-plan": [
    {
      "id": "phase-de-cadrage",
      "label": "Phase de cadrage",
      "etapes": [
        {
          "id": "note-de-cadrage-du-paa",
          "label": "Note de cadrage du PAA",
          "norme": "9.4 / Norme 9.3",
          "styleKind": "document",
          "command": "[Commande no] = 1\n[Logiciel] = E-audit plan\n[Phase] = Phase de cadrage\n[Etape de mission] = Note de cadrage du PAA\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Aucune (début du plan annuel)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Définir le périmètre, les hypothèses et la méthode d'élaboration du PAA\n[Modele] : Chapitre, Contenu, Hypothèse retenue, Source\n[Document etape sequentiel] = Charte d'audit interne, Plan annuel d'audit N-1\n[Norme cripp] = Norme 9.4 / Norme 9.3\n[Nb de lignes] = 15\n[Nb de colonnes] = 4\n[Documents [Contexte data]] = Charte d'audit interne, Plan annuel d'audit N-1, Plan stratégique, Organigramme, Cartographie des risques N-1"
        },
        {
          "id": "procedure-d-elaboration-validation-et-mise-a-jour-du-paa",
          "label": "Procédure d'élaboration, validation et mise à jour du PAA",
          "norme": "9.3 / Norme 9.4",
          "styleKind": "simple",
          "command": "[Commande no] = 2\n[Logiciel] = E-audit plan\n[Phase] = Phase de cadrage\n[Etape de mission] = Procédure d'élaboration, validation et mise à jour du PAA\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Note de cadrage du PAA\n[Mode] = Normal\n[Command] = Manuel\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Formaliser les étapes, acteurs, délais et documents de la procédure du PAA\n[Modele] : Etape, acteur, traitement, document\n[Document etape sequentiel] = Note de cadrage du PAA, Manuel d'audit interne\n[Norme cripp] = Norme 9.3 / Norme 9.4\n[Nb de lignes] = 20\n[Nb de colonnes] = 4\n[Documents [Contexte data]] = Note de cadrage du PAA, Manuel d'audit interne, Charte d'audit interne, Organigramme, Calendrier du comité d'audit"
        },
        {
          "id": "calendrier-annuel-d-elaboration-du-paa",
          "label": "Calendrier annuel d'élaboration du PAA",
          "norme": "9.4",
          "styleKind": "simple",
          "command": "[Commande no] = 3\n[Logiciel] = E-audit plan\n[Phase] = Phase de cadrage\n[Etape de mission] = Calendrier annuel d'élaboration du PAA\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Procédure d'élaboration, validation et mise à jour du PAA\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Calculer les jalons d'élaboration à rebours de la date de validation cible\n[Modele] : no, Jalon, Responsable, Date début, Date fin\n[Document etape sequentiel] = Procédure d'élaboration du PAA, Calendrier du comité d'audit\n[Norme cripp] = Norme 9.4\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n[Documents [Contexte data]] = Procédure d'élaboration du PAA, Calendrier du comité d'audit, Calendrier du conseil d'administration, Calendrier de clôture comptable, Plan annuel d'audit N-1"
        }
      ]
    },
    {
      "id": "phase-de-collecte-et-d-analyse-du-contexte",
      "label": "Phase de collecte et d'analyse du contexte",
      "etapes": [
        {
          "id": "import-de-la-cartographie-des-risques",
          "label": "Import de la cartographie des risques",
          "norme": "9.1 / Norme 13.2",
          "styleKind": "excel",
          "command": "[Commande no] = 4\n[Logiciel] = E-audit plan\n[Phase] = Phase de collecte et d'analyse du contexte\n[Etape de mission] = Import de la cartographie des risques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele Excel]\n[Etape précédente] = Calendrier annuel d'élaboration du PAA\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Importer et normaliser la cartographie des risques comme base de l'approche par les risques\n[Modele] : Cycle, Processus, Sous processus, Risque, Probabilité, Impact, Criticité, Dispositif de maîtrise des risques\n[Document etape sequentiel] = Cartographie des risques (Excel), Note de cadrage du PAA\n[Norme cripp] = Norme 9.1 / Norme 13.2\n[Nb de lignes] = 40\n[Nb de colonnes] = 8\n[Documents [Contexte data]] = Cartographie des risques (Excel), Échelle de cotation, Organigramme, Rapport CAC, Base des incidents"
        },
        {
          "id": "univers-d-audit",
          "label": "Univers d'audit",
          "norme": "9.4",
          "styleKind": "design",
          "command": "[Commande no] = 5\n[Logiciel] = E-audit plan\n[Phase] = Phase de collecte et d'analyse du contexte\n[Etape de mission] = Univers d'audit\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Import de la cartographie des risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Définir l'univers d'audit par direction, site, cycle, processus et sous-processus\n[Modele] : no, Direction, Site, Cycle, Processus, Dernier audit\n[Document etape sequentiel] = Cartographie des risques importée, Organigramme\n[Norme cripp] = Norme 9.4\n[Nb de lignes] = 40\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Cartographie des risques importée, Organigramme, Plan annuel d'audit N-1, Manuel des procédures, Liste des sites et agences"
        },
        {
          "id": "registre-des-risques-majeurs-et-emergents",
          "label": "Registre des risques majeurs et émergents",
          "norme": "9.1 / Norme 13.2",
          "styleKind": "design",
          "command": "[Commande no] = 6\n[Logiciel] = E-audit plan\n[Phase] = Phase de collecte et d'analyse du contexte\n[Etape de mission] = Registre des risques majeurs et émergents\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Univers d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Extraire les risques critiques et recenser les risques émergents\n[Modele] : no, Risque, Processus, Criticité, Caractère émergent, Source, Horizon\n[Document etape sequentiel] = Cartographie des risques importée, Univers d'audit\n[Norme cripp] = Norme 9.1 / Norme 13.2\n[Nb de lignes] = 30\n[Nb de colonnes] = 7\n[Documents [Contexte data]] = Cartographie des risques importée, Base des incidents, Rapport du régulateur, Rapport CAC, PV du comité d'audit"
        },
        {
          "id": "synthese-des-sources-de-planification",
          "label": "Synthèse des sources de planification",
          "norme": "9.1 / Norme 9.5",
          "styleKind": "simple",
          "command": "[Commande no] = 7\n[Logiciel] = E-audit plan\n[Phase] = Phase de collecte et d'analyse du contexte\n[Etape de mission] = Synthèse des sources de planification\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Registre des risques majeurs et émergents\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Consolider les informations des sources de planification et détecter les recommandations en retard\n[Modele] : no, Source, Date, Information clé, Processus concerné, Impact sur le plan\n[Document etape sequentiel] = Rapports d'audit N-1, Rapport CAC\n[Norme cripp] = Norme 9.1 / Norme 9.5\n[Nb de lignes] = 30\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Rapports d'audit N-1, Rapport CAC, Rapport du régulateur, PV du comité d'audit, Tableau de suivi des recommandations"
        },
        {
          "id": "guide-d-entretien-avec-les-directions",
          "label": "Guide d'entretien avec les directions",
          "norme": "11.1 / Norme 9.1",
          "styleKind": "simple",
          "command": "[Commande no] = 8\n[Logiciel] = E-audit plan\n[Phase] = Phase de collecte et d'analyse du contexte\n[Etape de mission] = Guide d'entretien avec les directions\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Synthèse des sources de planification\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Préparer les entretiens avec les directions pour recueillir leurs risques et attentes\n[Modele] : no, Direction, Question, Objectif de la question, Risque visé\n[Document etape sequentiel] = Univers d'audit, Registre des risques majeurs\n[Norme cripp] = Norme 11.1 / Norme 9.1\n[Nb de lignes] = 30\n[Nb de colonnes] = 5\n[Documents [Contexte data]] = Univers d'audit, Registre des risques majeurs, Organigramme, Plan stratégique, Questionnaire de prise de connaissance"
        },
        {
          "id": "synthese-des-entretiens-enquete-et-demandes-dg-ca",
          "label": "Synthèse des entretiens, enquête et demandes DG/CA",
          "norme": "11.1 / Norme 9.2",
          "styleKind": "simple",
          "command": "[Commande no] = 9\n[Logiciel] = E-audit plan\n[Phase] = Phase de collecte et d'analyse du contexte\n[Etape de mission] = Synthèse des entretiens, enquête et demandes DG/CA\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Guide d'entretien avec les directions\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Consolider les attentes des directions, de la DG et du conseil\n[Modele] : no, Partie prenante, Attente exprimée, Risque associé, Mission suggérée, Priorité\n[Document etape sequentiel] = Guide d'entretien, Comptes rendus d'entretiens\n[Norme cripp] = Norme 11.1 / Norme 9.2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Comptes rendus d'entretiens, Réponses à l'enquête, Demandes de la DG, PV du conseil d'administration, PV du comité d'audit"
        }
      ]
    },
    {
      "id": "phase-de-cotation-et-de-priorisation",
      "label": "Phase de cotation et de priorisation",
      "etapes": [
        {
          "id": "methodologie-d-evaluation-des-risques-d-audit",
          "label": "Méthodologie d'évaluation des risques d'audit",
          "norme": "9.3 / Norme 9.4",
          "styleKind": "document",
          "command": "[Commande no] = 10\n[Logiciel] = E-audit plan\n[Phase] = Phase de cotation et de priorisation\n[Etape de mission] = Méthodologie d'évaluation des risques d'audit\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Synthèse des entretiens, enquête et demandes DG/CA\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Définir les règles de cotation et de priorisation des risques d'audit\n[Modele] : Chapitre, Règle, Critère, Justification\n[Document etape sequentiel] = Note de cadrage du PAA, Synthèse des sources de planification\n[Norme cripp] = Norme 9.3 / Norme 9.4\n[Nb de lignes] = 15\n[Nb de colonnes] = 4\n[Documents [Contexte data]] = Note de cadrage du PAA, Charte d'audit interne, Échelle de cotation des risques, Plan annuel d'audit N-1, Manuel d'audit interne"
        },
        {
          "id": "grille-de-cotation-impact-probabilite-maitrise",
          "label": "Grille de cotation (impact, probabilité, maîtrise)",
          "norme": "13.2 / Norme 9.4",
          "styleKind": "design",
          "command": "[Commande no] = 11\n[Logiciel] = E-audit plan\n[Phase] = Phase de cotation et de priorisation\n[Etape de mission] = Grille de cotation (impact, probabilité, maîtrise)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Méthodologie d'évaluation des risques d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Définir des échelles homogènes d'impact, de probabilité et de maîtrise\n[Modele] : Critère, Niveau, Libellé, Description, Valeur numérique\n[Document etape sequentiel] = Méthodologie d'évaluation des risques d'audit\n[Norme cripp] = Norme 13.2 / Norme 9.4\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n[Documents [Contexte data]] = Méthodologie d'évaluation des risques d'audit, Échelle de cotation de la cartographie, Seuils de matérialité, Appétence au risque, Cartographie des risques importée"
        },
        {
          "id": "fiche-d-evaluation-du-risque-par-entite-auditable",
          "label": "Fiche d'évaluation du risque par entité auditable",
          "norme": "13.2 / Norme 9.4",
          "styleKind": "design",
          "command": "[Commande no] = 12\n[Logiciel] = E-audit plan\n[Phase] = Phase de cotation et de priorisation\n[Etape de mission] = Fiche d'évaluation du risque par entité auditable\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Grille de cotation (impact, probabilité, maîtrise)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Coter chaque entité auditable et justifier son score\n[Modele] : no, Entité auditable, Impact, Probabilité, Maîtrise, Score, Justification, Dernier audit\n[Document etape sequentiel] = Univers d'audit, Grille de cotation\n[Norme cripp] = Norme 13.2 / Norme 9.4\n[Nb de lignes] = 40\n[Nb de colonnes] = 8\n[Documents [Contexte data]] = Univers d'audit, Grille de cotation, Cartographie des risques importée, Base des incidents, Tableau de suivi des recommandations"
        },
        {
          "id": "matrice-de-criticite-de-l-univers-d-audit",
          "label": "Matrice de criticité de l'univers d'audit",
          "norme": "13.2 / Norme 9.4",
          "styleKind": "design",
          "command": "[Commande no] = 13\n[Logiciel] = E-audit plan\n[Phase] = Phase de cotation et de priorisation\n[Etape de mission] = Matrice de criticité de l'univers d'audit\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Fiche d'évaluation du risque par entité auditable\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Calculer la criticité de chaque entité (impact × probabilité × maîtrise)\n[Modele] : no, Entité auditable, Impact, Probabilité, Maîtrise, Criticité, Niveau\n[Matrice de criticite] = Matrice numerique - 5 niveau\n[Document etape sequentiel] = Fiches d'évaluation du risque, Grille de cotation\n[Norme cripp] = Norme 13.2 / Norme 9.4\n[Nb de lignes] = 40\n[Nb de colonnes] = 7\n[Documents [Contexte data]] = Fiches d'évaluation du risque, Grille de cotation, Univers d'audit, Registre des risques majeurs, Cartographie des risques importée"
        },
        {
          "id": "criteres-de-priorisation-et-ponderations",
          "label": "Critères de priorisation et pondérations",
          "norme": "9.4",
          "styleKind": "simple",
          "command": "[Commande no] = 14\n[Logiciel] = E-audit plan\n[Phase] = Phase de cotation et de priorisation\n[Etape de mission] = Critères de priorisation et pondérations\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Matrice de criticité de l'univers d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Rendre transparents les critères et pondérations utilisés pour prioriser\n[Modele] : no, Critère, Pondération, Description, Source\n[Document etape sequentiel] = Matrice de criticité, Méthodologie d'évaluation des risques d'audit\n[Norme cripp] = Norme 9.4\n[Nb de lignes] = 12\n[Nb de colonnes] = 5\n[Documents [Contexte data]] = Matrice de criticité, Méthodologie d'évaluation des risques d'audit, Plan stratégique, Attentes des parties prenantes, Exigences réglementaires"
        },
        {
          "id": "hierarchisation-des-risques-et-des-entites",
          "label": "Hiérarchisation des risques et des entités",
          "norme": "9.4 / Norme 13.2",
          "styleKind": "simple",
          "command": "[Commande no] = 15\n[Logiciel] = E-audit plan\n[Phase] = Phase de cotation et de priorisation\n[Etape de mission] = Hiérarchisation des risques et des entités\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Critères de priorisation et pondérations\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Classer les risques et entités par criticité décroissante\n[Modele] : Rang, Entité auditable, Risque principal, Criticité, Score pondéré, Niveau de priorité\n[Document etape sequentiel] = Matrice de criticité, Critères de priorisation\n[Norme cripp] = Norme 9.4 / Norme 13.2\n[Nb de lignes] = 40\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Matrice de criticité, Critères de priorisation, Registre des risques majeurs, Univers d'audit, Historique de couverture d'audit"
        },
        {
          "id": "tableau-de-rotation-des-cycles-d-audit",
          "label": "Tableau de rotation des cycles d'audit",
          "norme": "9.4",
          "styleKind": "design",
          "command": "[Commande no] = 16\n[Logiciel] = E-audit plan\n[Phase] = Phase de cotation et de priorisation\n[Etape de mission] = Tableau de rotation des cycles d'audit\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Hiérarchisation des risques et des entités\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Définir la fréquence d'audit de chaque cycle selon la criticité et l'historique\n[Modele] : no, Cycle, Criticité, Fréquence d'audit, Dernier passage, Prochaine échéance, Année du plan\n[Document etape sequentiel] = Hiérarchisation des risques, Historique de couverture d'audit\n[Norme cripp] = Norme 9.4\n[Nb de lignes] = 30\n[Nb de colonnes] = 7\n[Documents [Contexte data]] = Hiérarchisation des risques, Historique de couverture d'audit, Plans annuels N-1 à N-3, Rapports d'audit antérieurs, Univers d'audit"
        },
        {
          "id": "carte-d-assurance-des-trois-lignes",
          "label": "Carte d'assurance des trois lignes",
          "norme": "9.5 / Norme 9.1",
          "styleKind": "design",
          "command": "[Commande no] = 17\n[Logiciel] = E-audit plan\n[Phase] = Phase de cotation et de priorisation\n[Etape de mission] = Carte d'assurance des trois lignes\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Tableau de rotation des cycles d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Croiser les risques majeurs avec l'assurance fournie par les trois lignes de maîtrise\n[Modele] : no, Risque, Ligne de défense 1, Ligne de défense 2, Ligne de défense 3, Niveau d'assurance, Lacune\n[Document etape sequentiel] = Registre des risques majeurs, Cartographie des lignes de défense\n[Norme cripp] = Norme 9.5 / Norme 9.1\n[Nb de lignes] = 30\n[Nb de colonnes] = 7\n[Documents [Contexte data]] = Registre des risques majeurs, Cartographie des lignes de défense, Dispositif de maîtrise des risques, Rapports du contrôle permanent, Rapports de conformité"
        }
      ]
    },
    {
      "id": "phase-de-planification-des-missions",
      "label": "Phase de planification des missions",
      "etapes": [
        {
          "id": "liste-longue-des-missions-candidates",
          "label": "Liste longue des missions candidates",
          "norme": "9.4",
          "styleKind": "simple",
          "command": "[Commande no] = 18\n[Logiciel] = E-audit plan\n[Phase] = Phase de planification des missions\n[Etape de mission] = Liste longue des missions candidates\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Carte d'assurance des trois lignes\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Lister toutes les missions candidates issues des risques et entités retenus\n[Modele] : no, Mission candidate, Risque couvert, Entité, Criticité, Origine\n[Document etape sequentiel] = Hiérarchisation des risques, Carte d'assurance\n[Norme cripp] = Norme 9.4\n[Nb de lignes] = 40\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Hiérarchisation des risques, Carte d'assurance, Tableau de rotation des cycles, Synthèse des entretiens, Registre des risques majeurs"
        },
        {
          "id": "liste-courte-des-missions-retenues",
          "label": "Liste courte des missions retenues",
          "norme": "9.4 / Norme 8.2",
          "styleKind": "design",
          "command": "[Commande no] = 19\n[Logiciel] = E-audit plan\n[Phase] = Phase de planification des missions\n[Etape de mission] = Liste courte des missions retenues\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Liste longue des missions candidates\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Sélectionner les missions retenues selon la criticité et la capacité disponible\n[Modele] : no, Mission, Criticité, Charge (j/h), Retenue O/N, Motif, Priorité\n[Document etape sequentiel] = Liste longue des missions, Plan de charge\n[Norme cripp] = Norme 9.4 / Norme 8.2\n[Nb de lignes] = 25\n[Nb de colonnes] = 7\n[Documents [Contexte data]] = Liste longue des missions, Capacité du service d'audit, Hiérarchisation des risques, Budget du service d'audit, Attentes du comité d'audit"
        },
        {
          "id": "missions-de-suivi-de-conseil-et-reserve-de-contingence",
          "label": "Missions de suivi, de conseil et réserve de contingence",
          "norme": "9.4 / Norme 15.2",
          "styleKind": "simple",
          "command": "[Commande no] = 20\n[Logiciel] = E-audit plan\n[Phase] = Phase de planification des missions\n[Etape de mission] = Missions de suivi, de conseil et réserve de contingence\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Liste courte des missions retenues\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Prévoir les missions de suivi, de conseil et la réserve de contingence\n[Modele] : no, Nature, Objet, Déclencheur, Charge (j/h), Part de la capacité\n[Document etape sequentiel] = Liste courte des missions, Tableau de suivi des recommandations\n[Norme cripp] = Norme 9.4 / Norme 15.2\n[Nb de lignes] = 15\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Liste courte des missions, Tableau de suivi des recommandations, Demandes de conseil, Capacité du service d'audit, Historique des missions non planifiées"
        },
        {
          "id": "matrice-de-couverture-risques-missions",
          "label": "Matrice de couverture risques / missions",
          "norme": "9.4 / Norme 13.2",
          "styleKind": "design",
          "command": "[Commande no] = 21\n[Logiciel] = E-audit plan\n[Phase] = Phase de planification des missions\n[Etape de mission] = Matrice de couverture risques / missions\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Missions de suivi, de conseil et réserve de contingence\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Vérifier que chaque risque majeur est couvert par au moins une mission\n[Modele] : no, Risque majeur, Criticité, Mission de couverture, Taux de couverture, Risque non couvert\n[Document etape sequentiel] = Registre des risques majeurs, Liste courte des missions\n[Norme cripp] = Norme 9.4 / Norme 13.2\n[Nb de lignes] = 30\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Registre des risques majeurs, Liste courte des missions, Missions de suivi et de conseil, Carte d'assurance, Cartographie des risques importée"
        },
        {
          "id": "plan-d-audit-pluriannuel",
          "label": "Plan d'audit pluriannuel",
          "norme": "9.4",
          "styleKind": "design",
          "command": "[Commande no] = 22\n[Logiciel] = E-audit plan\n[Phase] = Phase de planification des missions\n[Etape de mission] = Plan d'audit pluriannuel\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Matrice de couverture risques / missions\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Projeter les missions sur trois ans selon la rotation des cycles\n[Modele] : no, Cycle, Mission, Année N, Année N+1, Année N+2\n[Document etape sequentiel] = Tableau de rotation des cycles, Liste courte des missions\n[Norme cripp] = Norme 9.4\n[Nb de lignes] = 30\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Tableau de rotation des cycles, Liste courte des missions, Matrice de couverture, Plan stratégique, Capacité pluriannuelle du service d'audit"
        },
        {
          "id": "fiche-de-mission-du-paa",
          "label": "Fiche de mission du PAA",
          "norme": "13.3 / Norme 9.4",
          "styleKind": "document",
          "command": "[Commande no] = 23\n[Logiciel] = E-audit plan\n[Phase] = Phase de planification des missions\n[Etape de mission] = Fiche de mission du PAA\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Plan d'audit pluriannuel\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Formaliser pour chaque mission retenue ses objectifs, son périmètre, sa durée et sa charge\n[Modele] : Rubrique, Contenu, Source, Norme\n[Document etape sequentiel] = Liste courte des missions, Matrice de couverture\n[Norme cripp] = Norme 13.3 / Norme 9.4\n[Nb de lignes] = 14\n[Nb de colonnes] = 4\n[Documents [Contexte data]] = Liste courte des missions, Matrice de couverture, Registre des risques majeurs, Plan de charge, Cartographie des risques importée"
        },
        {
          "id": "plan-annuel-d-audit-projet",
          "label": "Plan annuel d'audit (projet)",
          "norme": "9.4",
          "styleKind": "design",
          "command": "[Commande no] = 24\n[Logiciel] = E-audit plan\n[Phase] = Phase de planification des missions\n[Etape de mission] = Plan annuel d'audit (projet)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Fiche de mission du PAA\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Élaborer le projet de plan annuel d'audit justifié par la criticité des risques\n[Modele] : no, Mission, Cycle, Processus, Risque critique, Criticité, Trimestre, Charge (j/h), Justification\n[Document etape sequentiel] = Fiches de mission, Matrice de couverture\n[Norme cripp] = Norme 9.4\n[Nb de lignes] = 25\n[Nb de colonnes] = 9\n[Documents [Contexte data]] = Fiches de mission, Matrice de couverture, Hiérarchisation des risques, Plan d'audit pluriannuel, Capacité du service d'audit"
        },
        {
          "id": "plan-d-audit-par-risques-critiques",
          "label": "Plan d'audit par risques critiques",
          "norme": "9.4 / Norme 13.2",
          "styleKind": "design",
          "command": "[Commande no] = 25\n[Logiciel] = E-audit plan\n[Phase] = Phase de planification des missions\n[Etape de mission] = Plan d'audit par risques critiques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Plan annuel d'audit (projet)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Dériver du PAA le plan ciblant uniquement les risques critiques\n[Modele] : no, Risque critique, Processus, Criticité, Mission, Contrôle audit prioritaire, Échéance\n[Document etape sequentiel] = Plan annuel d'audit (projet), Registre des risques majeurs\n[Norme cripp] = Norme 9.4 / Norme 13.2\n[Nb de lignes] = 20\n[Nb de colonnes] = 7\n[Documents [Contexte data]] = Plan annuel d'audit (projet), Registre des risques majeurs, Matrice de criticité, Cartographie des risques importée, Référentiel de contrôle interne"
        },
        {
          "id": "calendrier-previsionnel-gantt",
          "label": "Calendrier prévisionnel (Gantt)",
          "norme": "9.4 / Norme 13.5",
          "styleKind": "excel",
          "command": "[Commande no] = 26\n[Logiciel] = E-audit plan\n[Phase] = Phase de planification des missions\n[Etape de mission] = Calendrier prévisionnel (Gantt)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele Excel]\n[Etape précédente] = Plan d'audit par risques critiques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Séquencer les missions de l'année selon la criticité et les contraintes de calendrier\n[Modele] : Phase, Mission, T1, T2, T3, T4, Jalon, Auditeur\n[Document etape sequentiel] = Plan annuel d'audit (projet), Calendrier de clôture comptable\n[Norme cripp] = Norme 9.4 / Norme 13.5\n[Nb de lignes] = 25\n[Nb de colonnes] = 8\n[Documents [Contexte data]] = Plan annuel d'audit (projet), Calendrier de clôture comptable, Calendrier des congés, Disponibilité des auditeurs, Calendrier du comité d'audit"
        }
      ]
    },
    {
      "id": "phase-de-ressources",
      "label": "Phase de ressources",
      "etapes": [
        {
          "id": "plan-de-charge-en-jours-hommes",
          "label": "Plan de charge en jours-hommes",
          "norme": "8.2 / Norme 10.2",
          "styleKind": "excel",
          "command": "[Commande no] = 27\n[Logiciel] = E-audit plan\n[Phase] = Phase de ressources\n[Etape de mission] = Plan de charge en jours-hommes\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele Excel]\n[Etape précédente] = Calendrier prévisionnel (Gantt)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Comparer la charge totale des missions à la capacité disponible\n[Modele] : no, Mission, Préparation (j/h), Réalisation (j/h), Conclusion (j/h), Total (j/h), Écart capacité\n[Document etape sequentiel] = Fiches de mission, Calendrier prévisionnel\n[Norme cripp] = Norme 8.2 / Norme 10.2\n[Nb de lignes] = 25\n[Nb de colonnes] = 7\n[Documents [Contexte data]] = Fiches de mission, Calendrier prévisionnel, Effectifs du service d'audit, Jours disponibles par auditeur, Écarts budget/réalisé N-1"
        },
        {
          "id": "budget-du-service-d-audit",
          "label": "Budget du service d'audit",
          "norme": "10.1",
          "styleKind": "excel",
          "command": "[Commande no] = 28\n[Logiciel] = E-audit plan\n[Phase] = Phase de ressources\n[Etape de mission] = Budget du service d'audit\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele Excel]\n[Etape précédente] = Plan de charge en jours-hommes\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Chiffrer le budget du service à partir des jours-hommes et des taux\n[Modele] : no, Poste de dépense, Base de calcul, Montant (FCFA), Part du budget, Commentaire\n[Document etape sequentiel] = Plan de charge en jours-hommes, Budget N-1\n[Norme cripp] = Norme 10.1\n[Nb de lignes] = 20\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Plan de charge en jours-hommes, Budget N-1, Taux journaliers, Budget de formation, Frais de déplacement prévisionnels"
        },
        {
          "id": "matrice-d-affectation-des-auditeurs",
          "label": "Matrice d'affectation des auditeurs",
          "norme": "10.2 / Norme 3.1",
          "styleKind": "design",
          "command": "[Commande no] = 29\n[Logiciel] = E-audit plan\n[Phase] = Phase de ressources\n[Etape de mission] = Matrice d'affectation des auditeurs\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Budget du service d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Affecter les auditeurs aux missions selon leurs compétences et leur disponibilité\n[Modele] : no, Mission, Chef de mission, Auditeur, Compétence requise, Niveau, Charge (j/h)\n[Document etape sequentiel] = Plan de charge, Cartographie des compétences\n[Norme cripp] = Norme 10.2 / Norme 3.1\n[Nb de lignes] = 25\n[Nb de colonnes] = 7\n[Documents [Contexte data]] = Plan de charge, Cartographie des compétences, Fiches de poste, Plan de formation, Calendrier prévisionnel"
        },
        {
          "id": "note-d-ecart-ressources-besoins-plan-de-formation-et-de-co-sourcing",
          "label": "Note d'écart ressources/besoins, plan de formation et de co-sourcing",
          "norme": "8.2 / Norme 10.2 / Norme 3.2",
          "styleKind": "document",
          "command": "[Commande no] = 30\n[Logiciel] = E-audit plan\n[Phase] = Phase de ressources\n[Etape de mission] = Note d'écart ressources/besoins, plan de formation et de co-sourcing\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Matrice d'affectation des auditeurs\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Mesurer les écarts de ressources et proposer formation et co-sourcing\n[Modele] : Chapitre, Écart constaté, Action proposée, Coût estimé\n[Document etape sequentiel] = Plan de charge, Matrice d'affectation\n[Norme cripp] = Norme 8.2 / Norme 10.2 / Norme 3.2\n[Nb de lignes] = 15\n[Nb de colonnes] = 4\n[Documents [Contexte data]] = Plan de charge, Matrice d'affectation, Cartographie des compétences, Budget du service d'audit, Offres d'expertise externe"
        }
      ]
    },
    {
      "id": "phase-de-validation",
      "label": "Phase de validation",
      "etapes": [
        {
          "id": "note-de-presentation-au-comite-d-audit",
          "label": "Note de présentation au Comité d'audit",
          "norme": "8.1 / Norme 11.3",
          "styleKind": "document",
          "command": "[Commande no] = 31\n[Logiciel] = E-audit plan\n[Phase] = Phase de validation\n[Etape de mission] = Note de présentation au Comité d'audit\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Note d'écart ressources/besoins\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Présenter et justifier le PAA au comité d'audit pour approbation\n[Modele] : Chapitre, Contenu, Décision attendue, Norme\n[Document etape sequentiel] = Plan annuel d'audit (projet), Note d'écart ressources/besoins\n[Norme cripp] = Norme 8.1 / Norme 11.3\n[Nb de lignes] = 14\n[Nb de colonnes] = 4\n[Documents [Contexte data]] = Plan annuel d'audit (projet), Matrice de couverture, Budget du service d'audit, Note d'écart ressources/besoins, Charte d'audit interne"
        },
        {
          "id": "presentation-au-conseil-et-ordre-du-jour-de-la-seance",
          "label": "Présentation au Conseil et ordre du jour de la séance",
          "norme": "8.1 / Norme 11.2",
          "styleKind": "document",
          "command": "[Commande no] = 32\n[Logiciel] = E-audit plan\n[Phase] = Phase de validation\n[Etape de mission] = Présentation au Conseil et ordre du jour de la séance\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Note de présentation au Comité d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Préparer le diaporama et l'ordre du jour de la séance de présentation du PAA\n[Modele] : no, Point de l'ordre du jour, Durée, Support\n[Document etape sequentiel] = Note de présentation au Comité d'audit, Plan annuel d'audit (projet)\n[Norme cripp] = Norme 8.1 / Norme 11.2\n[Nb de lignes] = 12\n[Nb de colonnes] = 4\n[Documents [Contexte data]] = Note de présentation au Comité d'audit, Plan annuel d'audit (projet), Calendrier du conseil d'administration, PV du comité d'audit, Synthèse exécutive"
        },
        {
          "id": "registre-des-commentaires-arbitrages-et-matrice-d-ecarts",
          "label": "Registre des commentaires, arbitrages et matrice d'écarts",
          "norme": "8.1 / Norme 9.4",
          "styleKind": "design",
          "command": "[Commande no] = 33\n[Logiciel] = E-audit plan\n[Phase] = Phase de validation\n[Etape de mission] = Registre des commentaires, arbitrages et matrice d'écarts\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Présentation au Conseil et ordre du jour de la séance\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Tracer les commentaires et arbitrages et comparer le PAA proposé et approuvé\n[Modele] : no, Mission, Commentaire, Arbitrage, PAA proposé, PAA approuvé, Écart\n[Document etape sequentiel] = Plan annuel d'audit (projet), PV du comité d'audit\n[Norme cripp] = Norme 8.1 / Norme 9.4\n[Nb de lignes] = 25\n[Nb de colonnes] = 7\n[Documents [Contexte data]] = Plan annuel d'audit (projet), PV du comité d'audit, PV du conseil d'administration, Commentaires de la direction générale, Présentation au conseil"
        },
        {
          "id": "paa-final-approuve",
          "label": "PAA final approuvé",
          "norme": "9.4 / Norme 6.3",
          "styleKind": "design",
          "command": "[Commande no] = 34\n[Logiciel] = E-audit plan\n[Phase] = Phase de validation\n[Etape de mission] = PAA final approuvé\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Registre des commentaires, arbitrages et matrice d'écarts\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Consolider la version de référence du PAA après arbitrages et la verrouiller\n[Modele] : no, Mission, Cycle, Risque critique, Criticité, Trimestre, Charge (j/h), Statut, Date d'approbation\n[Document etape sequentiel] = Registre des arbitrages, Plan annuel d'audit (projet)\n[Norme cripp] = Norme 9.4 / Norme 6.3\n[Nb de lignes] = 25\n[Nb de colonnes] = 9\n[Documents [Contexte data]] = Registre des arbitrages, Plan annuel d'audit (projet), PV du comité d'audit, PV du conseil d'administration, Matrice d'écarts"
        }
      ]
    },
    {
      "id": "phase-de-diffusion-et-de-comprehension",
      "label": "Phase de diffusion et de compréhension",
      "etapes": [
        {
          "id": "note-de-diffusion-et-matrice-de-diffusion",
          "label": "Note de diffusion et matrice de diffusion",
          "norme": "11.1 / Norme 11.3",
          "styleKind": "simple",
          "command": "[Commande no] = 35\n[Logiciel] = E-audit plan\n[Phase] = Phase de diffusion et de compréhension\n[Etape de mission] = Note de diffusion et matrice de diffusion\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = PAA final approuvé\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Définir les destinataires et le contenu transmis pour chaque diffusion du PAA\n[Modele] : no, Destinataire, Fonction, Document transmis, Niveau de confidentialité, Date d'envoi\n[Document etape sequentiel] = PAA final approuvé, Organigramme\n[Norme cripp] = Norme 11.1 / Norme 11.3\n[Nb de lignes] = 20\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = PAA final approuvé, Organigramme, Liste des directions, Charte d'audit interne, Règles de confidentialité"
        },
        {
          "id": "synthese-executive-du-paa",
          "label": "Synthèse exécutive du PAA",
          "norme": "11.2 / Norme 11.3",
          "styleKind": "document",
          "command": "[Commande no] = 36\n[Logiciel] = E-audit plan\n[Phase] = Phase de diffusion et de compréhension\n[Etape de mission] = Synthèse exécutive du PAA\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Note de diffusion et matrice de diffusion\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Résumer le PAA en une synthèse courte destinée aux dirigeants\n[Modele] : Rubrique, Message clé, Chiffre clé\n[Document etape sequentiel] = PAA final approuvé, Note de présentation au Comité d'audit\n[Norme cripp] = Norme 11.2 / Norme 11.3\n[Nb de lignes] = 10\n[Nb de colonnes] = 3\n[Documents [Contexte data]] = PAA final approuvé, Note de présentation au Comité d'audit, Matrice de couverture, Budget du service d'audit, Registre des risques majeurs"
        },
        {
          "id": "calendrier-communique-aux-directions-et-fiches-d-identite-de-mission",
          "label": "Calendrier communiqué aux directions et fiches d'identité de mission",
          "norme": "11.1 / Norme 13.1",
          "styleKind": "simple",
          "command": "[Commande no] = 37\n[Logiciel] = E-audit plan\n[Phase] = Phase de diffusion et de compréhension\n[Etape de mission] = Calendrier communiqué aux directions et fiches d'identité de mission\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Synthèse exécutive du PAA\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Communiquer à chaque direction le calendrier et l'identité de ses missions\n[Modele] : no, Direction, Mission, Période, Chef de mission, Objectif\n[Document etape sequentiel] = PAA final approuvé, Calendrier prévisionnel\n[Norme cripp] = Norme 11.1 / Norme 13.1\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = PAA final approuvé, Calendrier prévisionnel, Fiches de mission, Organigramme, Matrice de diffusion"
        },
        {
          "id": "guide-de-lecture-glossaire-faq-et-note-pedagogique-de-priorisation",
          "label": "Guide de lecture, glossaire, FAQ et note pédagogique de priorisation",
          "norme": "11.2",
          "styleKind": "document",
          "command": "[Commande no] = 38\n[Logiciel] = E-audit plan\n[Phase] = Phase de diffusion et de compréhension\n[Etape de mission] = Guide de lecture, glossaire, FAQ et note pédagogique de priorisation\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Calendrier communiqué aux directions et fiches d'identité de mission\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Faciliter la compréhension du PAA et de la priorisation par les directions\n[Modele] : Rubrique, Terme ou question, Explication, Exemple\n[Document etape sequentiel] = PAA final approuvé, Méthodologie d'évaluation des risques d'audit\n[Norme cripp] = Norme 11.2\n[Nb de lignes] = 25\n[Nb de colonnes] = 4\n[Documents [Contexte data]] = PAA final approuvé, Méthodologie d'évaluation des risques d'audit, Critères de priorisation, Charte d'audit interne, Synthèse exécutive"
        },
        {
          "id": "supports-de-lancement-d-atelier-et-communication-interne",
          "label": "Supports de lancement, d'atelier et communication interne",
          "norme": "11.1 / Norme 11.2",
          "styleKind": "simple",
          "command": "[Commande no] = 39\n[Logiciel] = E-audit plan\n[Phase] = Phase de diffusion et de compréhension\n[Etape de mission] = Supports de lancement, d'atelier et communication interne\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Guide de lecture, glossaire, FAQ et note pédagogique de priorisation\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Préparer les supports de lancement, d'atelier et de communication interne\n[Modele] : no, Support, Cible, Message clé, Canal\n[Document etape sequentiel] = Synthèse exécutive du PAA, Guide de lecture\n[Norme cripp] = Norme 11.1 / Norme 11.2\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n[Documents [Contexte data]] = Synthèse exécutive du PAA, Guide de lecture, Matrice de diffusion, Calendrier communiqué, Charte d'audit interne"
        }
      ]
    },
    {
      "id": "phase-de-suivi-d-execution",
      "label": "Phase de suivi d'exécution",
      "etapes": [
        {
          "id": "lettres-de-mission-declinees-du-paa",
          "label": "Lettres de mission (déclinées du PAA)",
          "norme": "13.1 / Norme 13.3 / Norme 13.5",
          "styleKind": "document",
          "command": "[Commande no] = 40\n[Logiciel] = E-audit plan\n[Phase] = Phase de suivi d'exécution\n[Etape de mission] = Lettres de mission (déclinées du PAA)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Supports de lancement, d'atelier et communication interne\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Décliner du PAA les lettres de mission pré-remplies à partir des fiches de mission\n[Modele] : Rubrique, Contenu, Source (fiche de mission), Norme\n[Document etape sequentiel] = Fiches de mission du PAA, PAA final approuvé\n[Norme cripp] = Norme 13.1 / Norme 13.3 / Norme 13.5\n[Nb de lignes] = 12\n[Nb de colonnes] = 4\n[Documents [Contexte data]] = Fiches de mission du PAA, PAA final approuvé, Matrice d'affectation des auditeurs, Calendrier prévisionnel, Modèle de lettre de mission"
        },
        {
          "id": "tableau-de-bord-de-suivi-d-execution-du-paa",
          "label": "Tableau de bord de suivi d'exécution du PAA",
          "norme": "12.2 / Norme 9.4",
          "styleKind": "design",
          "command": "[Commande no] = 41\n[Logiciel] = E-audit plan\n[Phase] = Phase de suivi d'exécution\n[Etape de mission] = Tableau de bord de suivi d'exécution du PAA\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Lettres de mission (déclinées du PAA)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Suivre l'avancement des missions du PAA à partir de leur statut\n[Modele] : no, Mission, Phase en cours, Statut, % d'avancement, Date prévue, Date réelle, Retard (jours)\n[Document etape sequentiel] = PAA final approuvé, Statuts des missions\n[Norme cripp] = Norme 12.2 / Norme 9.4\n[Nb de lignes] = 25\n[Nb de colonnes] = 8\n[Documents [Contexte data]] = PAA final approuvé, Statuts des missions, Calendrier prévisionnel, Feuilles de temps, Plan de charge"
        },
        {
          "id": "rapport-trimestriel-d-avancement-au-ca",
          "label": "Rapport trimestriel d'avancement au CA",
          "norme": "8.1 / Norme 11.3",
          "styleKind": "document",
          "command": "[Commande no] = 42\n[Logiciel] = E-audit plan\n[Phase] = Phase de suivi d'exécution\n[Etape de mission] = Rapport trimestriel d'avancement au CA\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Tableau de bord de suivi d'exécution du PAA\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Rendre compte au conseil de l'avancement trimestriel du PAA\n[Modele] : Chapitre, Contenu, Indicateur, Décision demandée\n[Document etape sequentiel] = Tableau de bord de suivi d'exécution, PAA final approuvé\n[Norme cripp] = Norme 8.1 / Norme 11.3\n[Nb de lignes] = 14\n[Nb de colonnes] = 4\n[Documents [Contexte data]] = Tableau de bord de suivi d'exécution, PAA final approuvé, Rapports de mission du trimestre, Suivi des recommandations, Indicateurs de performance"
        },
        {
          "id": "indicateurs-de-performance-taux-de-realisation-et-consommation-budgetaire",
          "label": "Indicateurs de performance, taux de réalisation et consommation budgétaire",
          "norme": "12.2 / Norme 10.1",
          "styleKind": "design",
          "command": "[Commande no] = 43\n[Logiciel] = E-audit plan\n[Phase] = Phase de suivi d'exécution\n[Etape de mission] = Indicateurs de performance, taux de réalisation et consommation budgétaire\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Rapport trimestriel d'avancement au CA\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Calculer les indicateurs prévu/réalisé de réalisation du plan et de consommation budgétaire\n[Modele] : no, Indicateur, Prévu, Réalisé, Écart, Taux, Commentaire\n[Document etape sequentiel] = Tableau de bord de suivi, Budget du service d'audit\n[Norme cripp] = Norme 12.2 / Norme 10.1\n[Nb de lignes] = 20\n[Nb de colonnes] = 7\n[Documents [Contexte data]] = Tableau de bord de suivi, Budget du service d'audit, Feuilles de temps, Plan de charge, PAA final approuvé"
        },
        {
          "id": "rapport-annuel-d-activite",
          "label": "Rapport annuel d'activité",
          "norme": "8.1 / Norme 11.3 / Norme 12.2",
          "styleKind": "document",
          "command": "[Commande no] = 44\n[Logiciel] = E-audit plan\n[Phase] = Phase de suivi d'exécution\n[Etape de mission] = Rapport annuel d'activité\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Indicateurs de performance, taux de réalisation et consommation budgétaire\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Dresser le bilan annuel du PAA réalisé et des résultats de l'audit interne\n[Modele] : Chapitre, Contenu, Indicateur, Norme\n[Document etape sequentiel] = Rapports trimestriels, Indicateurs de performance\n[Norme cripp] = Norme 8.1 / Norme 11.3 / Norme 12.2\n[Nb de lignes] = 18\n[Nb de colonnes] = 4\n[Documents [Contexte data]] = Rapports trimestriels, Indicateurs de performance, Rapports finaux de mission, Suivi des recommandations, Programme d'assurance qualité"
        },
        {
          "id": "enquete-de-comprehension-et-de-satisfaction",
          "label": "Enquête de compréhension et de satisfaction",
          "norme": "12.1 / Norme 11.1",
          "styleKind": "simple",
          "command": "[Commande no] = 45\n[Logiciel] = E-audit plan\n[Phase] = Phase de suivi d'exécution\n[Etape de mission] = Enquête de compréhension et de satisfaction\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Rapport annuel d'activité\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Mesurer la compréhension du PAA et la satisfaction des parties prenantes\n[Modele] : no, Question, Échelle de réponse, Destinataire, Thème\n[Document etape sequentiel] = Rapport annuel d'activité, Synthèse exécutive du PAA\n[Norme cripp] = Norme 12.1 / Norme 11.1\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Documents [Contexte data]] = Rapport annuel d'activité, Synthèse exécutive du PAA, Liste des parties prenantes, Programme d'assurance qualité, Enquêtes de satisfaction précédentes"
        }
      ]
    },
    {
      "id": "phase-de-mise-a-jour",
      "label": "Phase de mise à jour",
      "etapes": [
        {
          "id": "criteres-de-declenchement-d-une-revision",
          "label": "Critères de déclenchement d'une révision",
          "norme": "9.4",
          "styleKind": "simple",
          "command": "[Commande no] = 46\n[Logiciel] = E-audit plan\n[Phase] = Phase de mise à jour\n[Etape de mission] = Critères de déclenchement d'une révision\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Enquête de compréhension et de satisfaction\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Définir les seuils déclenchant une révision du PAA en cours d'année\n[Modele] : no, Critère, Seuil, Source de détection, Décision associée\n[Document etape sequentiel] = PAA final approuvé, Tableau de bord de suivi\n[Norme cripp] = Norme 9.4\n[Nb de lignes] = 12\n[Nb de colonnes] = 5\n[Documents [Contexte data]] = PAA final approuvé, Tableau de bord de suivi, Registre des risques majeurs, Base des incidents, Plan de charge"
        },
        {
          "id": "demande-de-modification-du-paa",
          "label": "Demande de modification du PAA",
          "norme": "9.4 / Norme 8.1",
          "styleKind": "document",
          "command": "[Commande no] = 47\n[Logiciel] = E-audit plan\n[Phase] = Phase de mise à jour\n[Etape de mission] = Demande de modification du PAA\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Critères de déclenchement d'une révision\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Formaliser la demande de modification du PAA à partir du déclencheur détecté\n[Modele] : Rubrique, Contenu, Déclencheur, Décideur\n[Document etape sequentiel] = Critères de déclenchement, PAA final approuvé\n[Norme cripp] = Norme 9.4 / Norme 8.1\n[Nb de lignes] = 10\n[Nb de colonnes] = 4\n[Documents [Contexte data]] = Critères de déclenchement, PAA final approuvé, Tableau de bord de suivi, Registre des risques majeurs, Demandes de la direction générale"
        },
        {
          "id": "analyse-d-impact-risques-et-ressources",
          "label": "Analyse d'impact (risques et ressources)",
          "norme": "9.4 / Norme 8.2",
          "styleKind": "design",
          "command": "[Commande no] = 48\n[Logiciel] = E-audit plan\n[Phase] = Phase de mise à jour\n[Etape de mission] = Analyse d'impact (risques et ressources)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Demande de modification du PAA\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Mesurer l'impact d'un ajout ou retrait de mission sur la couverture des risques et la charge\n[Modele] : no, Mission, Mouvement, Risque impacté, Couverture avant/après, Charge avant/après, Décision\n[Document etape sequentiel] = Demande de modification du PAA, Matrice de couverture\n[Norme cripp] = Norme 9.4 / Norme 8.2\n[Nb de lignes] = 15\n[Nb de colonnes] = 7\n[Documents [Contexte data]] = Demande de modification du PAA, Matrice de couverture, Plan de charge, Tableau de bord de suivi, Budget du service d'audit"
        },
        {
          "id": "paa-revise-version-n-1",
          "label": "PAA révisé (version N+1)",
          "norme": "9.4 / Norme 11.3",
          "styleKind": "design",
          "command": "[Commande no] = 49\n[Logiciel] = E-audit plan\n[Phase] = Phase de mise à jour\n[Etape de mission] = PAA révisé (version N+1)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Analyse d'impact (risques et ressources)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Régénérer le PAA révisé avec note de validation et de communication\n[Modele] : no, Mission, Cycle, Risque critique, Criticité, Trimestre, Charge (j/h), Statut de la révision, Motif\n[Document etape sequentiel] = Analyse d'impact, PAA final approuvé\n[Norme cripp] = Norme 9.4 / Norme 11.3\n[Nb de lignes] = 25\n[Nb de colonnes] = 9\n[Documents [Contexte data]] = Analyse d'impact, PAA final approuvé, Demande de modification du PAA, PV du comité d'audit, Plan de charge"
        },
        {
          "id": "historique-des-versions-et-journal-des-modifications",
          "label": "Historique des versions et journal des modifications",
          "norme": "9.4 / Norme 14.6",
          "styleKind": "simple",
          "command": "[Commande no] = 50\n[Logiciel] = E-audit plan\n[Phase] = Phase de mise à jour\n[Etape de mission] = Historique des versions et journal des modifications\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = PAA révisé (version N+1)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Plan annuel d'audit interne\n[Objectif] = Tracer chaque version du PAA et le journal de ses modifications\n[Modele] : no, Version, Date, Modification, Auteur, Validateur, Motif\n[Document etape sequentiel] = PAA révisé, PAA final approuvé\n[Norme cripp] = Norme 9.4 / Norme 14.6\n[Nb de lignes] = 20\n[Nb de colonnes] = 7\n[Documents [Contexte data]] = PAA révisé, PAA final approuvé, Demande de modification du PAA, Registre des arbitrages, Analyse d'impact"
        }
      ]
    },
    {
      "id": "revue-du-dossier-n-1",
      "label": "Revue du dossier N-1",
      "etapes": [
        {
          "id": "collecte-du-plan-annuel-d-audit-n-1",
          "label": "Collecte du plan annuel d'audit N-1",
          "norme": "9.4",
          "styleKind": "simple",
          "command": "[Commande no] = 1\n[Logiciel] = E-audit plan\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Collecte du plan annuel d'audit N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Plan annuel d'audit N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Point de départ de l'actualisation du plan\n[Modele] : Document, Phase, Référence N-1, Statut de collecte, Emplacement\n[Document etape sequentiel] = Plan annuel d'audit N-1, Rapport d'activité N-1\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 9.4\n[Documents [Contexte data]] = Plan annuel d'audit N-1, Rapport d'activité N-1, PV du comité d'audit N-1, Charte d'audit interne, Univers d'audit N-1"
        },
        {
          "id": "revue-de-l-univers-d-audit-n-1",
          "label": "Revue de l'univers d'audit N-1",
          "norme": "9.4",
          "styleKind": "design",
          "command": "[Commande no] = 2\n[Logiciel] = E-audit plan\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Revue de l'univers d'audit N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Collecte du plan annuel d'audit N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Identifier les entités et processus déjà couverts\n[Modele] : Direction, Processus, Sous-processus, Dernière mission, Année, Statut\n[Document etape sequentiel] = Univers d'audit N-1, Organigramme\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 9.4\n[Documents [Contexte data]] = Univers d'audit N-1, Organigramme, Cartographie des processus, Plan pluriannuel, Rapports finaux N-1"
        },
        {
          "id": "revue-de-la-cartographie-des-risques-n-1",
          "label": "Revue de la cartographie des risques N-1",
          "norme": "13.2",
          "styleKind": "design",
          "command": "[Commande no] = 3\n[Logiciel] = E-audit plan\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Revue de la cartographie des risques N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Revue de l'univers d'audit N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Repérer les risques déjà cotés et leur évolution\n[Modele] : Processus, Risque, Criticité N-1, Dispositif de maîtrise, Évolution, Priorité de revue\n[Document etape sequentiel] = Cartographie des risques N-1, Échelles de cotation\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 13.2\n[Documents [Contexte data]] = Cartographie des risques N-1, Échelles de cotation, Base des incidents, Rapports CAC, Suivi des recos"
        },
        {
          "id": "revue-du-taux-de-realisation-du-plan-n-1",
          "label": "Revue du taux de réalisation du plan N-1",
          "norme": "12.2",
          "styleKind": "simple",
          "command": "[Commande no] = 4\n[Logiciel] = E-audit plan\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Revue du taux de réalisation du plan N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Revue de la cartographie des risques N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Mesurer la capacité réelle à réaliser le plan\n[Modele] : Mission, Statut, Jours-hommes prévus, Jours-hommes réalisés, Écart, Cause\n[Document etape sequentiel] = Plan annuel N-1, Feuilles de temps N-1\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 12.2\n[Documents [Contexte data]] = Plan annuel N-1, Feuilles de temps N-1, Tableau de bord des missions, Rapport d'activité, Budget N-1"
        },
        {
          "id": "revue-des-missions-reportees-ou-annulees-n-1",
          "label": "Revue des missions reportées ou annulées N-1",
          "norme": "9.4",
          "styleKind": "simple",
          "command": "[Commande no] = 5\n[Logiciel] = E-audit plan\n[Phase] = Revue du dossier N-1\n[Etape de mission] = Revue des missions reportées ou annulées N-1\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Revue du taux de réalisation du plan N-1\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Replanifier les missions non réalisées en priorité\n[Modele] : Mission, Motif de report, Risque couvert, Criticité, Report en N O/N\n[Document etape sequentiel] = Plan annuel N-1, Notes de report\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 9.4\n[Documents [Contexte data]] = Plan annuel N-1, Notes de report, PV du comité d'audit, Cartographie des risques, Demandes de la direction"
        }
      ]
    },
    {
      "id": "actualisation-des-etapes-de-mission-n-1",
      "label": "Actualisation des étapes de mission N-1",
      "etapes": [
        {
          "id": "actualisation-de-l-univers-d-audit",
          "label": "Actualisation de l'univers d'audit",
          "norme": "9.4",
          "styleKind": "design",
          "command": "[Commande no] = 6\n[Logiciel] = E-audit plan\n[Phase] = Actualisation des étapes de mission N-1\n[Etape de mission] = Actualisation de l'univers d'audit\n[Nature de [Etape de mission]] = [Actualisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Plan annuel d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Mettre à jour l'univers plutôt que le reconstruire\n[Modele] : Direction, Processus, Valeur N-1, Valeur N, Changement, Mise à jour effectuée\n[Document etape sequentiel] = Univers d'audit N-1, Organigramme actualisé\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 9.4\n[Documents [Contexte data]] = Univers d'audit N-1, Organigramme actualisé, Nouveaux produits et projets, Notes de réorganisation, Cartographie des processus"
        },
        {
          "id": "actualisation-de-la-cotation-des-risques",
          "label": "Actualisation de la cotation des risques",
          "norme": "13.2",
          "styleKind": "design",
          "command": "[Commande no] = 7\n[Logiciel] = E-audit plan\n[Phase] = Actualisation des étapes de mission N-1\n[Etape de mission] = Actualisation de la cotation des risques\n[Nature de [Etape de mission]] = [Actualisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Actualisation de l'univers d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Réévaluer probabilité et impact à partir de N-1\n[Modele] : Risque, Probabilité N-1, Probabilité N, Impact N-1, Impact N, Criticité N\n[Document etape sequentiel] = Cartographie des risques N-1, Base des incidents\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 13.2\n[Documents [Contexte data]] = Cartographie des risques N-1, Base des incidents, KRI, Résultats de la surveillance permanente, Rapports CAC"
        },
        {
          "id": "actualisation-de-la-hierarchisation-des-risques",
          "label": "Actualisation de la hiérarchisation des risques",
          "norme": "9.4",
          "styleKind": "simple",
          "command": "[Commande no] = 8\n[Logiciel] = E-audit plan\n[Phase] = Actualisation des étapes de mission N-1\n[Etape de mission] = Actualisation de la hiérarchisation des risques\n[Nature de [Etape de mission]] = [Actualisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Actualisation de la cotation des risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Mettre à jour le classement des risques critiques\n[Modele] : Rang N-1, Risque, Criticité N, Rang N, Variation\n[Document etape sequentiel] = Cotation actualisée, Matrice de criticité\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 9.4\n[Documents [Contexte data]] = Cotation actualisée, Matrice de criticité, Appétence au risque, Plan N-1, Incidents significatifs"
        },
        {
          "id": "actualisation-du-calendrier-trimestriel",
          "label": "Actualisation du calendrier trimestriel",
          "norme": "9.4",
          "styleKind": "simple",
          "command": "[Commande no] = 9\n[Logiciel] = E-audit plan\n[Phase] = Actualisation des étapes de mission N-1\n[Etape de mission] = Actualisation du calendrier trimestriel\n[Nature de [Etape de mission]] = [Actualisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Actualisation de la hiérarchisation des risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Ajuster les jalons et périodes de forte activité\n[Modele] : Mission, T1, T2, T3, T4, Motif d'ajustement\n[Document etape sequentiel] = Calendrier N-1, Calendrier de clôture\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 9.4\n[Documents [Contexte data]] = Calendrier N-1, Calendrier de clôture, Disponibilité des auditeurs, Plan actualisé, Contraintes des directions"
        },
        {
          "id": "actualisation-du-plan-de-charge",
          "label": "Actualisation du plan de charge",
          "norme": "8.2",
          "styleKind": "design",
          "command": "[Commande no] = 10\n[Logiciel] = E-audit plan\n[Phase] = Actualisation des étapes de mission N-1\n[Etape de mission] = Actualisation du plan de charge\n[Nature de [Etape de mission]] = [Actualisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Actualisation du calendrier trimestriel\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Recalibrer les jours-hommes selon les écarts N-1\n[Modele] : Mission, Jours-hommes N-1, Jours-hommes N, Écart, Cause, Ajustement\n[Document etape sequentiel] = Écarts budget réalisé N-1, Feuilles de temps\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 8.2\n[Documents [Contexte data]] = Écarts budget réalisé N-1, Feuilles de temps, Effectifs N, Plan actualisé, Compétences disponibles"
        }
      ]
    },
    {
      "id": "collecte-et-consolidation-des-donnees",
      "label": "Collecte et consolidation des données",
      "etapes": [
        {
          "id": "importation-de-la-cartographie-des-risques-excel",
          "label": "Importation de la cartographie des risques Excel",
          "norme": "9.4",
          "styleKind": "excel",
          "command": "[Commande no] = 11\n[Logiciel] = E-audit plan\n[Phase] = Collecte et consolidation des données\n[Etape de mission] = Importation de la cartographie des risques Excel\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele Excel]\n[Etape précédente] = Plan annuel d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Automatiser la reprise de la cartographie existante\n[Modele] : Onglet, Cycle, Processus, Risque, Probabilité, Impact, Criticité\n[Document etape sequentiel] = Cartographie Excel, Modèle d'import\n[Nb de lignes] = 25\n[Nb de colonnes] = 7\n\n[Norme cripp] = Norme 9.4\n[Documents [Contexte data]] = Cartographie Excel, Modèle d'import, Échelles de cotation, Taxonomie des risques, Dictionnaire de données"
        },
        {
          "id": "controle-qualite-des-donnees-importees",
          "label": "Contrôle qualité des données importées",
          "norme": "12.1",
          "styleKind": "simple",
          "command": "[Commande no] = 12\n[Logiciel] = E-audit plan\n[Phase] = Collecte et consolidation des données\n[Etape de mission] = Contrôle qualité des données importées\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Importation de la cartographie des risques Excel\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Détecter doublons, vides et incohérences de cotation\n[Modele] : Ligne, Anomalie, Colonne, Gravité, Correction proposée\n[Document etape sequentiel] = Cartographie importée, Règles de contrôle\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 12.1\n[Documents [Contexte data]] = Cartographie importée, Règles de contrôle, Échelles de cotation, Taxonomie, Journal d'import"
        },
        {
          "id": "consolidation-des-sources-de-risques",
          "label": "Consolidation des sources de risques",
          "norme": "13.2",
          "styleKind": "design",
          "command": "[Commande no] = 13\n[Logiciel] = E-audit plan\n[Phase] = Collecte et consolidation des données\n[Etape de mission] = Consolidation des sources de risques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Contrôle qualité des données importées\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Fusionner cartographies, incidents et constats\n[Modele] : Source, Risque, Processus, Criticité, Doublon O/N, Risque consolidé\n[Document etape sequentiel] = Cartographie des risques, Base des incidents\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 13.2\n[Documents [Contexte data]] = Cartographie des risques, Base des incidents, Rapports d'audit, Lettres du CAC, Suivi des recos"
        },
        {
          "id": "rapprochement-cartographie-et-univers-d-audit",
          "label": "Rapprochement cartographie et univers d'audit",
          "norme": "9.4",
          "styleKind": "simple",
          "command": "[Commande no] = 14\n[Logiciel] = E-audit plan\n[Phase] = Collecte et consolidation des données\n[Etape de mission] = Rapprochement cartographie et univers d'audit\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Consolidation des sources de risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Relier chaque risque à une entité auditable\n[Modele] : Risque, Processus, Entité, Univers d'audit, Écart de couverture\n[Document etape sequentiel] = Univers d'audit, Cartographie consolidée\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 9.4\n[Documents [Contexte data]] = Univers d'audit, Cartographie consolidée, Organigramme, Cartographie des processus, Plan N-1"
        },
        {
          "id": "collecte-des-attentes-des-parties-prenantes",
          "label": "Collecte des attentes des parties prenantes",
          "norme": "11.1",
          "styleKind": "simple",
          "command": "[Commande no] = 15\n[Logiciel] = E-audit plan\n[Phase] = Collecte et consolidation des données\n[Etape de mission] = Collecte des attentes des parties prenantes\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Rapprochement cartographie et univers d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Intégrer les demandes du comité d'audit et de la direction\n[Modele] : Partie prenante, Attente, Processus concerné, Priorité, Prise en compte O/N\n[Document etape sequentiel] = PV du comité d'audit, Demandes de la direction\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 11.1\n[Documents [Contexte data]] = PV du comité d'audit, Demandes de la direction, Plan stratégique, Exigences réglementaires, Courriers au service audit"
        }
      ]
    },
    {
      "id": "cotation-et-priorisation-des-risques",
      "label": "Cotation et priorisation des risques",
      "etapes": [
        {
          "id": "cotation-des-risques-par-criticite",
          "label": "Cotation des risques par criticité",
          "norme": "13.2",
          "styleKind": "design",
          "command": "[Commande no] = 16\n[Logiciel] = E-audit plan\n[Phase] = Cotation et priorisation des risques\n[Etape de mission] = Cotation des risques par criticité\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Plan annuel d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Calculer la criticité de chaque risque\n[Modele] : Risque, Probabilité, Impact, Criticité brute, Dispositif de maîtrise, Criticité nette\n[Document etape sequentiel] = Cartographie consolidée, Échelle de probabilité\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 13.2\n[Documents [Contexte data]] = Cartographie consolidée, Échelle de probabilité, Échelle d'impact, Matrice de criticité, Évaluation de la maîtrise"
        },
        {
          "id": "priorisation-des-risques",
          "label": "Priorisation des risques",
          "norme": "9.4",
          "styleKind": "simple",
          "command": "[Commande no] = 17\n[Logiciel] = E-audit plan\n[Phase] = Cotation et priorisation des risques\n[Etape de mission] = Priorisation des risques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Cotation des risques par criticité\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Déterminer les risques à couvrir en priorité\n[Modele] : Risque, Criticité, Score de priorité, Rang, Justification\n[Document etape sequentiel] = Risques cotés, Appétence au risque\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 9.4\n[Documents [Contexte data]] = Risques cotés, Appétence au risque, Plan stratégique, Incidents récents, Attentes des parties prenantes"
        },
        {
          "id": "hierarchisation-des-risques",
          "label": "Hiérarchisation des risques",
          "norme": "9.4",
          "styleKind": "simple",
          "command": "[Commande no] = 18\n[Logiciel] = E-audit plan\n[Phase] = Cotation et priorisation des risques\n[Etape de mission] = Hiérarchisation des risques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Priorisation des risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Classer les risques par niveau d'enjeu\n[Modele] : Niveau, Risque, Processus, Criticité, Direction concernée\n[Document etape sequentiel] = Risques priorisés, Seuils de criticité\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 9.4\n[Documents [Contexte data]] = Risques priorisés, Seuils de criticité, Matrice de criticité, Univers d'audit, Cartographie consolidée"
        },
        {
          "id": "score-de-priorisation-pondere",
          "label": "Score de priorisation pondéré",
          "norme": "9.4",
          "styleKind": "design",
          "command": "[Commande no] = 19\n[Logiciel] = E-audit plan\n[Phase] = Cotation et priorisation des risques\n[Etape de mission] = Score de priorisation pondéré\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Hiérarchisation des risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Combiner risque, enjeu stratégique et historique de couverture\n[Modele] : Processus, Score de risque, Poids stratégique, Ancienneté du dernier audit, Score global, Rang\n[Document etape sequentiel] = Risques cotés, Poids de pondération\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 9.4\n[Documents [Contexte data]] = Risques cotés, Poids de pondération, Historique de couverture, Plan stratégique, Résultats de contrôle permanent"
        },
        {
          "id": "identification-des-risques-critiques",
          "label": "Identification des risques critiques",
          "norme": "13.2",
          "styleKind": "simple",
          "command": "[Commande no] = 20\n[Logiciel] = E-audit plan\n[Phase] = Cotation et priorisation des risques\n[Etape de mission] = Identification des risques critiques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Score de priorisation pondéré\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Isoler les risques imposant une mission\n[Modele] : Risque critique, Criticité, Processus, Mission proposée, Délai d'intervention\n[Document etape sequentiel] = Risques hiérarchisés, Seuil critique\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 13.2\n[Documents [Contexte data]] = Risques hiérarchisés, Seuil critique, Incidents significatifs, Exigences réglementaires, Rapports CAC"
        }
      ]
    },
    {
      "id": "elaboration-du-plan-annuel-d-audit",
      "label": "Élaboration du plan annuel d'audit",
      "etapes": [
        {
          "id": "formulation-du-plan-annuel-d-audit",
          "label": "Formulation du plan annuel d'audit",
          "norme": "9.4",
          "styleKind": "design",
          "command": "[Commande no] = 21\n[Logiciel] = E-audit plan\n[Phase] = Élaboration du plan annuel d'audit\n[Etape de mission] = Formulation du plan annuel d'audit\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Plan annuel d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Produire le plan annuel fondé sur les risques\n[Modele] : Mission, Processus, Risque couvert, Criticité, Nature, Trimestre, Priorité\n[Document etape sequentiel] = Risques priorisés, Univers d'audit\n[Nb de lignes] = 25\n[Nb de colonnes] = 7\n\n[Norme cripp] = Norme 9.4\n[Documents [Contexte data]] = Risques priorisés, Univers d'audit, Plan N-1, Capacité disponible, Attentes des parties prenantes"
        },
        {
          "id": "plan-d-audit-par-risques-critiques-elaboration-du-plan-annuel-d-audit",
          "label": "Plan d'audit par risques critiques",
          "norme": "9.4",
          "styleKind": "design",
          "command": "[Commande no] = 22\n[Logiciel] = E-audit plan\n[Phase] = Élaboration du plan annuel d'audit\n[Etape de mission] = Plan d'audit par risques critiques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Formulation du plan annuel d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Dédier des missions aux risques critiques\n[Modele] : Risque critique, Mission, Objectif, Périmètre, Période, Responsable\n[Document etape sequentiel] = Risques critiques, Univers d'audit\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 9.4\n[Documents [Contexte data]] = Risques critiques, Univers d'audit, Cartographie consolidée, Capacité disponible, Appétence au risque"
        },
        {
          "id": "fiches-synthetiques-de-mission",
          "label": "Fiches synthétiques de mission",
          "norme": "13.3",
          "styleKind": "document",
          "command": "[Commande no] = 23\n[Logiciel] = E-audit plan\n[Phase] = Élaboration du plan annuel d'audit\n[Etape de mission] = Fiches synthétiques de mission\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Plan d'audit par risques critiques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Préciser objectifs, périmètre et équipe de chaque mission\n[Modele] : Mission, Objectif, Périmètre, Risques clés, Période, Équipe pressentie\n[Document etape sequentiel] = Plan annuel formulé, Cartographie des risques\n[Nb de lignes] = 15\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 13.3\n[Documents [Contexte data]] = Plan annuel formulé, Cartographie des risques, Univers d'audit, Plan de charge, Charte d'audit interne"
        },
        {
          "id": "definition-de-la-nature-des-missions",
          "label": "Définition de la nature des missions",
          "norme": "9.4",
          "styleKind": "simple",
          "command": "[Commande no] = 24\n[Logiciel] = E-audit plan\n[Phase] = Élaboration du plan annuel d'audit\n[Etape de mission] = Définition de la nature des missions\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Fiches synthétiques de mission\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Distinguer assurance, conseil, investigation et suivi\n[Modele] : Mission, Nature, Déclencheur, Justification, Livrable\n[Document etape sequentiel] = Plan annuel formulé, Demandes de la direction\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 9.4\n[Documents [Contexte data]] = Plan annuel formulé, Demandes de la direction, Alertes et incidents, Recos ouvertes, Exigences réglementaires"
        },
        {
          "id": "plan-pluriannuel-d-audit",
          "label": "Plan pluriannuel d'audit",
          "norme": "9.4",
          "styleKind": "design",
          "command": "[Commande no] = 25\n[Logiciel] = E-audit plan\n[Phase] = Élaboration du plan annuel d'audit\n[Etape de mission] = Plan pluriannuel d'audit\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Définition de la nature des missions\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Couvrir l'univers d'audit sur un cycle\n[Modele] : Processus, Fréquence, Dernier passage, Prochaine échéance, N+1, N+2, N+3\n[Document etape sequentiel] = Univers d'audit, Plan annuel N\n[Nb de lignes] = 25\n[Nb de colonnes] = 7\n\n[Norme cripp] = Norme 9.4\n[Documents [Contexte data]] = Univers d'audit, Plan annuel N, Historique de couverture, Criticité des risques, Capacité pluriannuelle"
        }
      ]
    },
    {
      "id": "ressources-et-budget-du-plan",
      "label": "Ressources et budget du plan",
      "etapes": [
        {
          "id": "plan-de-charge-en-jours-hommes-ressources-et-budget-du-plan",
          "label": "Plan de charge en jours-hommes",
          "norme": "8.2",
          "styleKind": "design",
          "command": "[Commande no] = 26\n[Logiciel] = E-audit plan\n[Phase] = Ressources et budget du plan\n[Etape de mission] = Plan de charge en jours-hommes\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Plan annuel d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Dimensionner chaque mission par phase\n[Modele] : Mission, Préparation, Réalisation, Conclusion, Total jours-hommes\n[Document etape sequentiel] = Plan annuel, Fiches de mission\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 8.2\n[Documents [Contexte data]] = Plan annuel, Fiches de mission, Écarts budget réalisé N-1, Effectifs, Jours disponibles"
        },
        {
          "id": "affectation-des-competences",
          "label": "Affectation des compétences",
          "norme": "10.2",
          "styleKind": "simple",
          "command": "[Commande no] = 27\n[Logiciel] = E-audit plan\n[Phase] = Ressources et budget du plan\n[Etape de mission] = Affectation des compétences\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Plan de charge en jours-hommes\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Associer les profils aux missions\n[Modele] : Mission, Compétence requise, Auditeur affecté, Niveau, Superviseur\n[Document etape sequentiel] = Plan de charge, Matrice de compétences\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 10.2\n[Documents [Contexte data]] = Plan de charge, Matrice de compétences, Effectifs, Certifications, Plan de formation"
        },
        {
          "id": "budget-de-la-fonction-audit",
          "label": "Budget de la fonction audit",
          "norme": "10.1",
          "styleKind": "design",
          "command": "[Commande no] = 28\n[Logiciel] = E-audit plan\n[Phase] = Ressources et budget du plan\n[Etape de mission] = Budget de la fonction audit\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Affectation des compétences\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Chiffrer coûts internes, déplacements et expertise externe\n[Modele] : Mission, Coût interne, Déplacements, Expertise externe, Budget total\n[Document etape sequentiel] = Plan de charge, Budget N-1\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 10.1\n[Documents [Contexte data]] = Plan de charge, Budget N-1, Barèmes de coûts, Besoins d'expertise, Outils et licences"
        },
        {
          "id": "reserve-de-capacite-et-missions-non-couvertes",
          "label": "Réserve de capacité et missions non couvertes",
          "norme": "8.2",
          "styleKind": "simple",
          "command": "[Commande no] = 29\n[Logiciel] = E-audit plan\n[Phase] = Ressources et budget du plan\n[Etape de mission] = Réserve de capacité et missions non couvertes\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Budget de la fonction audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Mesurer l'impact des domaines non couverts\n[Modele] : Domaine non couvert, Risque, Criticité, Impact sur l'assurance, Réserve de capacité\n[Document etape sequentiel] = Plan de charge, Risques hiérarchisés\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 8.2\n[Documents [Contexte data]] = Plan de charge, Risques hiérarchisés, Capacité totale, Missions ponctuelles, Demandes non planifiées"
        },
        {
          "id": "coordination-des-assurances",
          "label": "Coordination des assurances",
          "norme": "9.5",
          "styleKind": "design",
          "command": "[Commande no] = 30\n[Logiciel] = E-audit plan\n[Phase] = Ressources et budget du plan\n[Etape de mission] = Coordination des assurances\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Réserve de capacité et missions non couvertes\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Articuler audit, contrôle permanent, conformité et CAC\n[Modele] : Processus, Contrôle permanent, Conformité, Qualité, CAC, Niveau de confiance\n[Document etape sequentiel] = Plan du contrôle permanent, Plan de conformité\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 9.5\n[Documents [Contexte data]] = Plan du contrôle permanent, Plan de conformité, Programme du CAC, Univers d'audit, Matrice des lignes de défense"
        }
      ]
    },
    {
      "id": "validation-et-communication-du-plan",
      "label": "Validation et communication du plan",
      "etapes": [
        {
          "id": "note-de-synthese-decisionnelle-du-plan",
          "label": "Note de synthèse décisionnelle du plan",
          "norme": "11.3",
          "styleKind": "document",
          "command": "[Commande no] = 31\n[Logiciel] = E-audit plan\n[Phase] = Validation et communication du plan\n[Etape de mission] = Note de synthèse décisionnelle du plan\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Plan annuel d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Présenter faits marquants et décisions attendues\n[Modele] : Rubrique, Contenu, Décision attendue, Destinataire\n[Document etape sequentiel] = Plan annuel d'audit, Plan de charge\n[Nb de lignes] = 15\n[Nb de colonnes] = 4\n\n[Norme cripp] = Norme 11.3\n[Documents [Contexte data]] = Plan annuel d'audit, Plan de charge, Budget, Risques critiques, Charte d'audit interne"
        },
        {
          "id": "rapport-du-plan-d-audit",
          "label": "Rapport du plan d'audit",
          "norme": "11.3",
          "styleKind": "document",
          "command": "[Commande no] = 32\n[Logiciel] = E-audit plan\n[Phase] = Validation et communication du plan\n[Etape de mission] = Rapport du plan d'audit\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Note de synthèse décisionnelle du plan\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Formaliser méthodologie, univers, priorisation et calendrier\n[Modele] : Section, Contenu attendu, Norme CRIPP, Source\n[Document etape sequentiel] = Plan annuel d'audit, Cartographie des risques\n[Nb de lignes] = 15\n[Nb de colonnes] = 4\n\n[Norme cripp] = Norme 11.3\n[Documents [Contexte data]] = Plan annuel d'audit, Cartographie des risques, Univers d'audit, Plan de charge, Suivi des recos"
        },
        {
          "id": "presentation-au-comite-d-audit",
          "label": "Présentation au comité d'audit",
          "norme": "8.1",
          "styleKind": "document",
          "command": "[Commande no] = 33\n[Logiciel] = E-audit plan\n[Phase] = Validation et communication du plan\n[Etape de mission] = Présentation au comité d'audit\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Rapport du plan d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Obtenir l'approbation du plan et des ressources\n[Modele] : Diapositive, Message clé, Donnée à présenter, Décision demandée\n[Document etape sequentiel] = Rapport du plan d'audit, Note de synthèse\n[Nb de lignes] = 15\n[Nb de colonnes] = 4\n\n[Norme cripp] = Norme 8.1\n[Documents [Contexte data]] = Rapport du plan d'audit, Note de synthèse, Risques critiques, Budget, Plan de charge"
        },
        {
          "id": "pv-de-validation-du-plan",
          "label": "PV de validation du plan",
          "norme": "6.3",
          "styleKind": "document",
          "command": "[Commande no] = 34\n[Logiciel] = E-audit plan\n[Phase] = Validation et communication du plan\n[Etape de mission] = PV de validation du plan\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Présentation au comité d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Tracer approbation, réserves et limitations de périmètre\n[Modele] : Décision, Instance, Date, Réserve, Responsable de suite\n[Document etape sequentiel] = Plan annuel d'audit, Note de synthèse\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 6.3\n[Documents [Contexte data]] = Plan annuel d'audit, Note de synthèse, Rapport du plan, Charte du comité d'audit, Ordre du jour du comité"
        },
        {
          "id": "communication-du-plan-aux-directions",
          "label": "Communication du plan aux directions",
          "norme": "11.1",
          "styleKind": "document",
          "command": "[Commande no] = 35\n[Logiciel] = E-audit plan\n[Phase] = Validation et communication du plan\n[Etape de mission] = Communication du plan aux directions\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = PV de validation du plan\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Informer les directions des missions et périodes prévues\n[Modele] : Direction, Mission, Période, Interlocuteur, Accusé de réception\n[Document etape sequentiel] = Plan validé, Calendrier trimestriel\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 11.1\n[Documents [Contexte data]] = Plan validé, Calendrier trimestriel, Organigramme, Liste de diffusion, Politique de confidentialité"
        }
      ]
    },
    {
      "id": "analyse-de-donnees-du-plan",
      "label": "Analyse de données du plan",
      "etapes": [
        {
          "id": "analyse-statistique-du-plan",
          "label": "Analyse statistique du plan",
          "norme": "14.1",
          "styleKind": "design",
          "command": "[Commande no] = 36\n[Logiciel] = E-audit plan\n[Phase] = Analyse de données du plan\n[Etape de mission] = Analyse statistique du plan\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Plan annuel d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Décrire répartition des missions par risque et direction\n[Modele] : Direction, Nb de missions, Nb de risques critiques, Criticité moyenne, Jours-hommes\n[Document etape sequentiel] = Plan annuel d'audit, Cartographie des risques\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 14.1\n[Documents [Contexte data]] = Plan annuel d'audit, Cartographie des risques, Plan de charge, Univers d'audit, Historique N-1"
        },
        {
          "id": "analyse-de-couverture-des-risques",
          "label": "Analyse de couverture des risques",
          "norme": "9.4",
          "styleKind": "simple",
          "command": "[Commande no] = 37\n[Logiciel] = E-audit plan\n[Phase] = Analyse de données du plan\n[Etape de mission] = Analyse de couverture des risques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Analyse statistique du plan\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Vérifier que les risques majeurs sont couverts\n[Modele] : Risque, Criticité, Mission couvrante, Couvert O/N, Écart de couverture\n[Document etape sequentiel] = Plan annuel d'audit, Risques hiérarchisés\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 9.4\n[Documents [Contexte data]] = Plan annuel d'audit, Risques hiérarchisés, Univers d'audit, Plan pluriannuel, Programme du CAC"
        },
        {
          "id": "analyse-des-ecarts-criticite-et-effort-d-audit",
          "label": "Analyse des écarts criticité et effort d'audit",
          "norme": "9.4",
          "styleKind": "design",
          "command": "[Commande no] = 38\n[Logiciel] = E-audit plan\n[Phase] = Analyse de données du plan\n[Etape de mission] = Analyse des écarts criticité et effort d'audit\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Analyse de couverture des risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Aligner l'effort sur la criticité\n[Modele] : Processus, Criticité, Jours-hommes alloués, Effort attendu, Écart\n[Document etape sequentiel] = Plan de charge, Risques cotés\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 9.4\n[Documents [Contexte data]] = Plan de charge, Risques cotés, Plan annuel d'audit, Budget, Historique de couverture"
        },
        {
          "id": "analyse-des-tendances-de-criticite",
          "label": "Analyse des tendances de criticité",
          "norme": "13.2",
          "styleKind": "design",
          "command": "[Commande no] = 39\n[Logiciel] = E-audit plan\n[Phase] = Analyse de données du plan\n[Etape de mission] = Analyse des tendances de criticité\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Analyse des écarts criticité et effort d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Détecter les risques en hausse ou émergents\n[Modele] : Risque, Criticité N-1, Criticité N, Variation, Tendance, Action de veille\n[Document etape sequentiel] = Cartographie N-1 et N, Base des incidents\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 13.2\n[Documents [Contexte data]] = Cartographie N-1 et N, Base des incidents, KRI, Veille réglementaire, Rapports d'activité"
        },
        {
          "id": "tableau-de-bord-des-indicateurs-du-plan",
          "label": "Tableau de bord des indicateurs du plan",
          "norme": "12.2",
          "styleKind": "design",
          "command": "[Commande no] = 40\n[Logiciel] = E-audit plan\n[Phase] = Analyse de données du plan\n[Etape de mission] = Tableau de bord des indicateurs du plan\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Analyse des tendances de criticité\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Piloter le plan par des indicateurs clés\n[Modele] : Indicateur, Valeur, Seuil, Tendance, Commentaire\n[Document etape sequentiel] = Plan annuel d'audit, Taux de réalisation\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 12.2\n[Documents [Contexte data]] = Plan annuel d'audit, Taux de réalisation, Suivi des missions, Suivi des recos, Feuilles de temps"
        }
      ]
    },
    {
      "id": "suivi-post-mission-du-plan",
      "label": "Suivi post mission du plan",
      "etapes": [
        {
          "id": "suivi-de-realisation-du-plan",
          "label": "Suivi de réalisation du plan",
          "norme": "12.2",
          "styleKind": "simple",
          "command": "[Commande no] = 41\n[Logiciel] = E-audit plan\n[Phase] = Suivi post mission du plan\n[Etape de mission] = Suivi de réalisation du plan\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Plan annuel d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Suivre l'avancement des missions planifiées\n[Modele] : Mission, Statut, Date prévue, Date réelle, Jours de retard, Motif\n[Document etape sequentiel] = Plan annuel d'audit, Tableau de bord des missions\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 12.2\n[Documents [Contexte data]] = Plan annuel d'audit, Tableau de bord des missions, Feuilles de temps, Calendrier, Rapports de mission"
        },
        {
          "id": "suivi-des-modifications-du-plan",
          "label": "Suivi des modifications du plan",
          "norme": "9.4",
          "styleKind": "design",
          "command": "[Commande no] = 42\n[Logiciel] = E-audit plan\n[Phase] = Suivi post mission du plan\n[Etape de mission] = Suivi des modifications du plan\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Suivi de réalisation du plan\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Tracer ajouts, reports et annulations en cours d'année\n[Modele] : Mission, Modification, Motif, Décision, Date, Validé par\n[Document etape sequentiel] = Plan annuel d'audit, Demandes de la direction\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 9.4\n[Documents [Contexte data]] = Plan annuel d'audit, Demandes de la direction, Alertes et incidents, PV du comité d'audit, Capacité disponible"
        },
        {
          "id": "suivi-des-recommandations-issues-des-missions",
          "label": "Suivi des recommandations issues des missions",
          "norme": "15.2",
          "styleKind": "design",
          "command": "[Commande no] = 43\n[Logiciel] = E-audit plan\n[Phase] = Suivi post mission du plan\n[Etape de mission] = Suivi des recommandations issues des missions\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Suivi des modifications du plan\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Intégrer l'état des recos dans le pilotage du plan\n[Modele] : Mission, Recommandation, Statut, Échéance, Retard, Mission de suivi prévue\n[Document etape sequentiel] = Suivi des recos, Rapports finaux\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 15.2\n[Documents [Contexte data]] = Suivi des recos, Rapports finaux, Plan d'actions, Preuves de mise en œuvre, Plan annuel d'audit"
        },
        {
          "id": "mise-a-jour-de-la-cartographie-apres-mission",
          "label": "Mise à jour de la cartographie après mission",
          "norme": "13.2",
          "styleKind": "design",
          "command": "[Commande no] = 44\n[Logiciel] = E-audit plan\n[Phase] = Suivi post mission du plan\n[Etape de mission] = Mise à jour de la cartographie après mission\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Suivi des recommandations issues des missions\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Réajuster la cotation selon les constats\n[Modele] : Risque, Criticité avant, Constat, Criticité après, Justification\n[Document etape sequentiel] = Rapports finaux, FRAP\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 13.2\n[Documents [Contexte data]] = Rapports finaux, FRAP, Cartographie des risques, Suivi des recos, Résultats des tests"
        },
        {
          "id": "bilan-annuel-du-plan-d-audit",
          "label": "Bilan annuel du plan d'audit",
          "norme": "11.3",
          "styleKind": "document",
          "command": "[Commande no] = 45\n[Logiciel] = E-audit plan\n[Phase] = Suivi post mission du plan\n[Etape de mission] = Bilan annuel du plan d'audit\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Mise à jour de la cartographie après mission\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Rendre compte du plan réalisé au comité d'audit\n[Modele] : Rubrique, Prévu, Réalisé, Écart, Enseignement pour N+1\n[Document etape sequentiel] = Plan annuel d'audit, Taux de réalisation\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n\n[Norme cripp] = Norme 11.3\n[Documents [Contexte data]] = Plan annuel d'audit, Taux de réalisation, Rapports finaux, Suivi des recos, Tableau de bord du plan"
        }
      ]
    },
    {
      "id": "modelisation-des-templates-du-plan",
      "label": "Modélisation des templates du plan",
      "etapes": [
        {
          "id": "template-de-l-univers-d-audit",
          "label": "Template de l'univers d'audit",
          "norme": "9.3",
          "styleKind": "design",
          "command": "[Commande no] = 46\n[Logiciel] = E-audit plan\n[Phase] = Modélisation des templates du plan\n[Etape de mission] = Template de l'univers d'audit\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Plan annuel d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Standardiser la structure de l'univers d'audit\n[Modele] : Direction, Processus, Sous-processus, Site, Responsable, Dernier passage\n[Document etape sequentiel] = Univers d'audit existant, Organigramme\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 9.3\n[Documents [Contexte data]] = Univers d'audit existant, Organigramme, Cartographie des processus, Plan N-1, Taxonomie des risques"
        },
        {
          "id": "template-de-la-fiche-de-mission",
          "label": "Template de la fiche de mission",
          "norme": "9.3",
          "styleKind": "document",
          "command": "[Commande no] = 47\n[Logiciel] = E-audit plan\n[Phase] = Modélisation des templates du plan\n[Etape de mission] = Template de la fiche de mission\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Template de l'univers d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Standardiser les fiches synthétiques de mission\n[Modele] : Rubrique, Description, Source, Obligatoire O/N\n[Document etape sequentiel] = Fiches de mission N-1, Lettre de mission\n[Nb de lignes] = 15\n[Nb de colonnes] = 4\n\n[Norme cripp] = Norme 9.3\n[Documents [Contexte data]] = Fiches de mission N-1, Lettre de mission, Plan annuel d'audit, Charte d'audit interne, Manuel d'audit interne"
        },
        {
          "id": "template-du-rapport-du-plan-d-audit",
          "label": "Template du rapport du plan d'audit",
          "norme": "9.3",
          "styleKind": "document",
          "command": "[Commande no] = 48\n[Logiciel] = E-audit plan\n[Phase] = Modélisation des templates du plan\n[Etape de mission] = Template du rapport du plan d'audit\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Template de la fiche de mission\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Standardiser le rapport de présentation du plan\n[Modele] : Section, Contenu attendu, Norme CRIPP, Longueur\n[Document etape sequentiel] = Rapport du plan N-1, Rapport d'activité\n[Nb de lignes] = 15\n[Nb de colonnes] = 4\n\n[Norme cripp] = Norme 9.3\n[Documents [Contexte data]] = Rapport du plan N-1, Rapport d'activité, Normes CRIPP, Charte d'audit interne, Manuel d'audit interne"
        },
        {
          "id": "template-du-calendrier-et-plan-de-charge",
          "label": "Template du calendrier et plan de charge",
          "norme": "9.3",
          "styleKind": "excel",
          "command": "[Commande no] = 49\n[Logiciel] = E-audit plan\n[Phase] = Modélisation des templates du plan\n[Etape de mission] = Template du calendrier et plan de charge\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele Excel]\n[Etape précédente] = Template du rapport du plan d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Standardiser calendrier trimestriel et jours-hommes\n[Modele] : Onglet, Mission, T1, T2, T3, T4, Jours-hommes\n[Document etape sequentiel] = Calendrier N-1, Plan de charge N-1\n[Nb de lignes] = 25\n[Nb de colonnes] = 7\n\n[Norme cripp] = Norme 9.3\n[Documents [Contexte data]] = Calendrier N-1, Plan de charge N-1, Feuilles de temps, Effectifs, Modèle de planning"
        },
        {
          "id": "template-de-la-matrice-de-priorisation",
          "label": "Template de la matrice de priorisation",
          "norme": "9.3",
          "styleKind": "excel",
          "command": "[Commande no] = 50\n[Logiciel] = E-audit plan\n[Phase] = Modélisation des templates du plan\n[Etape de mission] = Template de la matrice de priorisation\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele Excel]\n[Etape précédente] = Template du calendrier et plan de charge\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = plan annuel d'audit interne\n[Objectif] = Standardiser cotation, pondération et classement\n[Modele] : Onglet, Risque, Critère, Pondération, Score, Rang\n[Document etape sequentiel] = Cartographie des risques, Échelles de cotation\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n\n[Norme cripp] = Norme 9.3\n[Documents [Contexte data]] = Cartographie des risques, Échelles de cotation, Poids de pondération, Plan N-1, Méthodologie d'élaboration du plan"
        }
      ]
    }
  ],
  "e-cartographie": [
    {
      "id": "phase-de-cadrage",
      "label": "Phase de cadrage",
      "etapes": [
        {
          "id": "note-de-cadrage-et-de-lancement",
          "label": "Note de cadrage et de lancement",
          "norme": "9.4 / Norme 13.3",
          "styleKind": "document",
          "command": "[Commande no] = 1\n[Logiciel] = E-cartographie\n[Phase] = Phase de cadrage\n[Etape de mission] = Note de cadrage et de lancement\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Aucune (début de la cartographie)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Périmètre, objectifs et gouvernance générés depuis les paramètres de l'entité\n[Modele] : Rubrique, Contenu, Responsable, Source\n[Document etape sequentiel] = Charte d'audit interne, Plan stratégique\n[Norme cripp] = Norme 9.4 / Norme 13.3\n[Nb de lignes] = 14\n[Nb de colonnes] = 4\n[Documents [Contexte data]] = Plan stratégique, Organigramme, Charte d'audit interne, Politique de gestion des risques, Cartographie N-1"
        },
        {
          "id": "methodologie-d-elaboration-et-cadre-de-reference",
          "label": "Méthodologie d'élaboration et cadre de référence",
          "norme": "9.3 / Norme 13.2",
          "styleKind": "document",
          "command": "[Commande no] = 2\n[Logiciel] = E-cartographie\n[Phase] = Phase de cadrage\n[Etape de mission] = Méthodologie d'élaboration et cadre de référence\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Note de cadrage et de lancement\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Démarche type COSO ERM / ISO 31000 adaptée à l'entité\n[Modele] : Chapitre, Étape de la démarche, Référentiel, Livrable\n[Document etape sequentiel] = Note de cadrage et de lancement\n[Norme cripp] = Norme 9.3 / Norme 13.2\n[Nb de lignes] = 14\n[Nb de colonnes] = 4\n[Documents [Contexte data]] = Note de cadrage et de lancement, COSO ERM, ISO 31000, Politique de gestion des risques, Manuel d'audit interne"
        },
        {
          "id": "taxonomie-des-risques",
          "label": "Taxonomie des risques",
          "norme": "9.1 / Norme 13.2",
          "styleKind": "design",
          "command": "[Commande no] = 3\n[Logiciel] = E-cartographie\n[Phase] = Phase de cadrage\n[Etape de mission] = Taxonomie des risques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Méthodologie d'élaboration et cadre de référence\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Nomenclature par cycle et processus (base des 1000 risques)\n[Modele] : no, Cycle, Processus, Famille de risque, Nature du risque\n[Document etape sequentiel] = Méthodologie d'élaboration\n[Norme cripp] = Norme 9.1 / Norme 13.2\n[Nb de lignes] = 40\n[Nb de colonnes] = 5\n[Documents [Contexte data]] = Méthodologie d'élaboration, Manuel des procédures, Cartographie N-1, Base des incidents, Plan comptable SYSCOHADA"
        },
        {
          "id": "echelles-de-cotation-probabilite-impact-maitrise",
          "label": "Échelles de cotation (probabilité, impact, maîtrise)",
          "norme": "13.2 / Norme 13.4",
          "styleKind": "design",
          "command": "[Commande no] = 4\n[Logiciel] = E-cartographie\n[Phase] = Phase de cadrage\n[Etape de mission] = Échelles de cotation (probabilité, impact, maîtrise)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Taxonomie des risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Échelles standard pré-paramétrées, base de la criticité\n[Modele] : Critère, Niveau, Libellé, Description, Valeur numérique\n[Document etape sequentiel] = Méthodologie d'élaboration, Taxonomie des risques\n[Norme cripp] = Norme 13.2 / Norme 13.4\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n[Documents [Contexte data]] = Méthodologie d'élaboration, Taxonomie des risques, Seuils de matérialité, Appétence au risque, Échelles N-1"
        },
        {
          "id": "plan-de-travail-calendrier-et-proprietaires-de-risques",
          "label": "Plan de travail, calendrier et propriétaires de risques",
          "norme": "9.4 / Norme 13.5",
          "styleKind": "simple",
          "command": "[Commande no] = 5\n[Logiciel] = E-cartographie\n[Phase] = Phase de cadrage\n[Etape de mission] = Plan de travail, calendrier et propriétaires de risques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Échelles de cotation (probabilité, impact, maîtrise)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Planning et liste des responsables déduits de l'organigramme et des processus\n[Modele] : no, Tâche, Propriétaire du risque, Date début, Date fin\n[Document etape sequentiel] = Taxonomie des risques, Organigramme\n[Norme cripp] = Norme 9.4 / Norme 13.5\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n[Documents [Contexte data]] = Taxonomie des risques, Organigramme, Fiches de poste, Calendrier de clôture, Note de cadrage"
        }
      ]
    },
    {
      "id": "phase-d-identification-des-risques",
      "label": "Phase d'identification des risques",
      "etapes": [
        {
          "id": "cartographie-des-processus",
          "label": "Cartographie des processus",
          "norme": "9.1 / Norme 13.2",
          "styleKind": "design",
          "command": "[Commande no] = 6\n[Logiciel] = E-cartographie\n[Phase] = Phase d'identification des risques\n[Etape de mission] = Cartographie des processus\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Plan de travail, calendrier et propriétaires de risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Socle de l'identification, générée par cycle opérationnel\n[Modele] : Cycle, Processus, Sous processus, Opérations, Acteur\n[Document etape sequentiel] = Taxonomie des risques, Manuel des procédures\n[Norme cripp] = Norme 9.1 / Norme 13.2\n[Nb de lignes] = 40\n[Nb de colonnes] = 5\n[Documents [Contexte data]] = Manuel des procédures, Organigramme, Fiches de poste, Taxonomie des risques, Flowcharts"
        },
        {
          "id": "synthese-des-sources-documentaires",
          "label": "Synthèse des sources documentaires",
          "norme": "9.1 / Norme 14.1",
          "styleKind": "simple",
          "command": "[Commande no] = 7\n[Logiciel] = E-cartographie\n[Phase] = Phase d'identification des risques\n[Etape de mission] = Synthèse des sources documentaires\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Cartographie des processus\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Analyse des incidents, manuels, plan stratégique et rapports du CAC importés\n[Modele] : no, Source, Date, Information clé, Processus concerné, Risque évoqué\n[Document etape sequentiel] = Cartographie des processus\n[Norme cripp] = Norme 9.1 / Norme 14.1\n[Nb de lignes] = 30\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Base des incidents, Manuels des procédures, Plan stratégique, Rapports du CAC, Rapports d'audit antérieurs"
        },
        {
          "id": "guide-d-entretien",
          "label": "Guide d'entretien",
          "norme": "11.1 / Norme 14.1",
          "styleKind": "simple",
          "command": "[Commande no] = 8\n[Logiciel] = E-cartographie\n[Phase] = Phase d'identification des risques\n[Etape de mission] = Guide d'entretien\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Synthèse des sources documentaires\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Questionnaire généré par processus\n[Modele] : no, Processus, Question, Objectif de la question, Risque visé\n[Document etape sequentiel] = Cartographie des processus, Synthèse des sources documentaires\n[Norme cripp] = Norme 11.1 / Norme 14.1\n[Nb de lignes] = 30\n[Nb de colonnes] = 5\n[Documents [Contexte data]] = Cartographie des processus, Synthèse des sources documentaires, Organigramme, Taxonomie des risques, Fiches de poste"
        },
        {
          "id": "questionnaire-d-auto-evaluation-rcsa",
          "label": "Questionnaire d'auto-évaluation (RCSA)",
          "norme": "13.2 / Norme 14.1",
          "styleKind": "design",
          "command": "[Commande no] = 9\n[Logiciel] = E-cartographie\n[Phase] = Phase d'identification des risques\n[Etape de mission] = Questionnaire d'auto-évaluation (RCSA)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Guide d'entretien\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Questionnaire généré par processus, réponses exploitables en cotation\n[Modele] : no, Processus, Risque, Question d'auto-évaluation, Probabilité, Impact, Maîtrise\n[Document etape sequentiel] = Guide d'entretien, Taxonomie des risques\n[Norme cripp] = Norme 13.2 / Norme 14.1\n[Nb de lignes] = 30\n[Nb de colonnes] = 7\n[Documents [Contexte data]] = Guide d'entretien, Taxonomie des risques, Échelles de cotation, Cartographie des processus, Liste des propriétaires de risques"
        },
        {
          "id": "synthese-des-ateliers-et-entretiens",
          "label": "Synthèse des ateliers et entretiens",
          "norme": "11.1 / Norme 14.2",
          "styleKind": "simple",
          "command": "[Commande no] = 10\n[Logiciel] = E-cartographie\n[Phase] = Phase d'identification des risques\n[Etape de mission] = Synthèse des ateliers et entretiens\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Questionnaire d'auto-évaluation (RCSA)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Consolidation des comptes rendus importés\n[Modele] : no, Participant, Fonction, Risque évoqué, Cause, Action suggérée\n[Document etape sequentiel] = Guide d'entretien, Questionnaire RCSA\n[Norme cripp] = Norme 11.1 / Norme 14.2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Comptes rendus d'ateliers, Comptes rendus d'entretiens, Guide d'entretien, Questionnaire RCSA, Liste des participants"
        },
        {
          "id": "identification-des-risques-par-cycle-et-processus",
          "label": "Identification des risques par cycle et processus",
          "norme": "13.2 / Norme 9.1",
          "styleKind": "design",
          "command": "[Commande no] = 11\n[Logiciel] = E-cartographie\n[Phase] = Phase d'identification des risques\n[Etape de mission] = Identification des risques par cycle et processus\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Synthèse des ateliers et entretiens\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Jusqu'à 1000 risques identifiés par cycle et processus\n[Modele] : no, Cycle, Processus, Sous processus, Tâche clé, Risque identifié, Cause racine\n[Document etape sequentiel] = Taxonomie des risques, Synthèse des ateliers et entretiens\n[Norme cripp] = Norme 13.2 / Norme 9.1\n[Nb de lignes] = 50\n[Nb de colonnes] = 7\n[Documents [Contexte data]] = Taxonomie des risques, Cartographie des processus, Synthèse des sources documentaires, Synthèse des ateliers, Base des incidents"
        },
        {
          "id": "fiches-de-risque",
          "label": "Fiches de risque",
          "norme": "13.2 / Norme 14.2",
          "styleKind": "design",
          "command": "[Commande no] = 12\n[Logiciel] = E-cartographie\n[Phase] = Phase d'identification des risques\n[Etape de mission] = Fiches de risque\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Identification des risques par cycle et processus\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Cause, événement, conséquence et contrôles rédigés pour chaque risque\n[Modele] : Référence, Risque, Cause, Événement redouté, Conséquence, Contrôles existants\n[Document etape sequentiel] = Identification des risques\n[Norme cripp] = Norme 13.2 / Norme 14.2\n[Nb de lignes] = 40\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Identification des risques, Base des incidents, Manuel des procédures, Synthèse des ateliers, Taxonomie des risques"
        }
      ]
    },
    {
      "id": "phase-d-evaluation",
      "label": "Phase d'évaluation",
      "etapes": [
        {
          "id": "evaluation-du-dispositif-de-maitrise-des-risques",
          "label": "Évaluation du dispositif de maîtrise des risques",
          "norme": "13.2 / Norme 13.4",
          "styleKind": "design",
          "command": "[Commande no] = 13\n[Logiciel] = E-cartographie\n[Phase] = Phase d'évaluation\n[Etape de mission] = Évaluation du dispositif de maîtrise des risques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Fiches de risque\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Niveau de maîtrise évalué par risque\n[Modele] : no, Risque, Contrôle existant, Nature du contrôle, Conception, Application, Niveau de maîtrise\n[Document etape sequentiel] = Fiches de risque\n[Norme cripp] = Norme 13.2 / Norme 13.4\n[Nb de lignes] = 40\n[Nb de colonnes] = 7\n[Documents [Contexte data]] = Fiches de risque, Manuel des procédures, Référentiel de contrôle interne, Résultats des tests de contrôle, Rapports d'audit antérieurs"
        },
        {
          "id": "cotation-du-risque-brut-probabilite-impact",
          "label": "Cotation du risque brut (probabilité × impact)",
          "norme": "13.2 / Norme 13.4",
          "styleKind": "design",
          "command": "[Commande no] = 14\n[Logiciel] = E-cartographie\n[Phase] = Phase d'évaluation\n[Etape de mission] = Cotation du risque brut (probabilité × impact)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Évaluation du dispositif de maîtrise des risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Calcul de la criticité\n[Modele] : no, Risque, Probabilité, Impact, Criticité brute, Niveau\n[Document etape sequentiel] = Fiches de risque, Échelles de cotation\n[Norme cripp] = Norme 13.2 / Norme 13.4\n[Nb de lignes] = 40\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Fiches de risque, Échelles de cotation, Base des incidents, Seuils de matérialité, Synthèse des ateliers"
        },
        {
          "id": "cotation-du-risque-residuel",
          "label": "Cotation du risque résiduel",
          "norme": "13.2 / Norme 13.4",
          "styleKind": "design",
          "command": "[Commande no] = 15\n[Logiciel] = E-cartographie\n[Phase] = Phase d'évaluation\n[Etape de mission] = Cotation du risque résiduel\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Cotation du risque brut (probabilité × impact)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Risque brut croisé avec le niveau de maîtrise\n[Modele] : no, Risque, Criticité brute, Niveau de maîtrise, Criticité nette, Niveau\n[Document etape sequentiel] = Cotation du risque brut, Évaluation du dispositif de maîtrise\n[Norme cripp] = Norme 13.2 / Norme 13.4\n[Nb de lignes] = 40\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Cotation du risque brut, Évaluation du dispositif de maîtrise, Échelles de cotation, Résultats des tests de contrôle, Appétence au risque"
        },
        {
          "id": "matrice-de-criticite",
          "label": "Matrice de criticité",
          "norme": "13.2 / Norme 9.4",
          "styleKind": "design",
          "command": "[Commande no] = 16\n[Logiciel] = E-cartographie\n[Phase] = Phase d'évaluation\n[Etape de mission] = Matrice de criticité\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Cotation du risque résiduel\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Hiérarchisation des risques bruts et résiduels, par calcul direct\n[Modele] : no, Risque, Criticité brute, Criticité nette, Rang, Niveau\n[Document etape sequentiel] = Cotation du risque résiduel\n[Norme cripp] = Norme 13.2 / Norme 9.4\n[Nb de lignes] = 40\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Cotation du risque brut, Cotation du risque résiduel, Échelles de cotation, Appétence au risque, Fiches de risque"
        },
        {
          "id": "cartographie-des-risques",
          "label": "Cartographie des risques",
          "norme": "13.2 / Norme 9.1",
          "styleKind": "design",
          "command": "[Commande no] = 17\n[Logiciel] = E-cartographie\n[Phase] = Phase d'évaluation\n[Etape de mission] = Cartographie des risques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Matrice de criticité\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Fonction cœur : génération automatique en 1 minute\n[Modele] : no, Cycle, Processus, Risque, Probabilité, Impact, Criticité, Dispositif de maîtrise\n[Document etape sequentiel] = Matrice de criticité, Fiches de risque\n[Norme cripp] = Norme 13.2 / Norme 9.1\n[Nb de lignes] = 50\n[Nb de colonnes] = 8\n[Documents [Contexte data]] = Matrice de criticité, Fiches de risque, Évaluation du dispositif de maîtrise, Échelles de cotation, Cartographie des processus"
        },
        {
          "id": "plan-de-traitement-des-risques-plan-d-action",
          "label": "Plan de traitement des risques (plan d'action)",
          "norme": "14.4 / Norme 13.2",
          "styleKind": "design",
          "command": "[Commande no] = 18\n[Logiciel] = E-cartographie\n[Phase] = Phase d'évaluation\n[Etape de mission] = Plan de traitement des risques (plan d'action)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Cartographie des risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Actions proposées selon la criticité, fonction existante\n[Modele] : no, Risque, Criticité, Option de traitement, Action, Responsable, Échéance\n[Document etape sequentiel] = Cartographie des risques\n[Norme cripp] = Norme 14.4 / Norme 13.2\n[Nb de lignes] = 30\n[Nb de colonnes] = 7\n[Documents [Contexte data]] = Cartographie des risques, Matrice de criticité, Appétence au risque, Budget de traitement, Propriétaires de risques"
        }
      ]
    },
    {
      "id": "phase-de-validation",
      "label": "Phase de validation",
      "etapes": [
        {
          "id": "checklist-de-revue-qualite",
          "label": "Checklist de revue qualité",
          "norme": "12.1 / Norme 12.3",
          "styleKind": "simple",
          "command": "[Commande no] = 19\n[Logiciel] = E-cartographie\n[Phase] = Phase de validation\n[Etape de mission] = Checklist de revue qualité\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Plan de traitement des risques (plan d'action)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Contrôle automatique de la complétude et de la cohérence\n[Modele] : no, Point de revue, Critère, Résultat, Anomalie, Action corrective\n[Document etape sequentiel] = Cartographie des risques, Plan de traitement des risques\n[Norme cripp] = Norme 12.1 / Norme 12.3\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Cartographie des risques, Plan de traitement des risques, Fiches de risque, Échelles de cotation, Programme d'assurance qualité"
        },
        {
          "id": "rapport-de-challenge-des-cotations",
          "label": "Rapport de challenge des cotations",
          "norme": "12.3 / Norme 13.2",
          "styleKind": "document",
          "command": "[Commande no] = 20\n[Logiciel] = E-cartographie\n[Phase] = Phase de validation\n[Etape de mission] = Rapport de challenge des cotations\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Checklist de revue qualité\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Détection des écarts et incohérences de cotation\n[Modele] : Chapitre, Constat, Risque concerné, Écart de cotation, Recommandation\n[Document etape sequentiel] = Checklist de revue qualité, Matrice de criticité\n[Norme cripp] = Norme 12.3 / Norme 13.2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Documents [Contexte data]] = Checklist de revue qualité, Matrice de criticité, Résultats RCSA, Base des incidents, Rapports d'audit antérieurs"
        },
        {
          "id": "tableau-d-arbitrage-des-divergences",
          "label": "Tableau d'arbitrage des divergences",
          "norme": "12.3 / Norme 13.2",
          "styleKind": "design",
          "command": "[Commande no] = 21\n[Logiciel] = E-cartographie\n[Phase] = Phase de validation\n[Etape de mission] = Tableau d'arbitrage des divergences\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Rapport de challenge des cotations\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Écarts entre cotations (RCSA vs évaluation) listés automatiquement\n[Modele] : no, Risque, Cotation RCSA, Cotation évaluation, Écart, Arbitrage, Décideur\n[Document etape sequentiel] = Rapport de challenge des cotations\n[Norme cripp] = Norme 12.3 / Norme 13.2\n[Nb de lignes] = 30\n[Nb de colonnes] = 7\n[Documents [Contexte data]] = Rapport de challenge des cotations, Questionnaire RCSA, Cotation du risque brut, Synthèse des ateliers, Propriétaires de risques"
        },
        {
          "id": "matrice-raci-de-validation",
          "label": "Matrice RACI de validation",
          "norme": "9.4 / Norme 13.5",
          "styleKind": "simple",
          "command": "[Commande no] = 22\n[Logiciel] = E-cartographie\n[Phase] = Phase de validation\n[Etape de mission] = Matrice RACI de validation\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Tableau d'arbitrage des divergences\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Rôles déduits des propriétaires de risques\n[Modele] : no, Activité de validation, Responsable, Autorisateur, Consulté, Informé\n[Document etape sequentiel] = Plan de travail et propriétaires de risques\n[Norme cripp] = Norme 9.4 / Norme 13.5\n[Nb de lignes] = 20\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Plan de travail et propriétaires de risques, Organigramme, Fiches de poste, Charte d'audit interne, Politique de gestion des risques"
        },
        {
          "id": "fiches-de-validation-proprietaires-de-risques-plans-de-traitement",
          "label": "Fiches de validation (propriétaires de risques, plans de traitement)",
          "norme": "12.3 / Norme 14.4",
          "styleKind": "document",
          "command": "[Commande no] = 23\n[Logiciel] = E-cartographie\n[Phase] = Phase de validation\n[Etape de mission] = Fiches de validation (propriétaires de risques, plans de traitement)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Matrice RACI de validation\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Fiches pré-remplies, la signature reste hors automatisation\n[Modele] : Rubrique, Contenu, Propriétaire, Statut de validation\n[Document etape sequentiel] = Matrice RACI de validation, Plan de traitement des risques\n[Norme cripp] = Norme 12.3 / Norme 14.4\n[Nb de lignes] = 14\n[Nb de colonnes] = 4\n[Documents [Contexte data]] = Matrice RACI de validation, Plan de traitement des risques, Cartographie des risques, Tableau d'arbitrage, Propriétaires de risques"
        }
      ]
    },
    {
      "id": "phase-d-exploitation",
      "label": "Phase d'exploitation",
      "etapes": [
        {
          "id": "univers-d-audit",
          "label": "Univers d'audit",
          "norme": "9.4",
          "styleKind": "design",
          "command": "[Commande no] = 24\n[Logiciel] = E-cartographie\n[Phase] = Phase d'exploitation\n[Etape de mission] = Univers d'audit\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Fiches de validation (propriétaires de risques, plans de traitement)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Lien entités, processus et risques déduit de la cartographie\n[Modele] : no, Direction, Processus, Risque, Criticité, Dernier audit\n[Document etape sequentiel] = Cartographie des risques\n[Norme cripp] = Norme 9.4\n[Nb de lignes] = 40\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Cartographie des risques, Organigramme, Plan annuel d'audit N-1, Cartographie des processus, Liste des sites"
        },
        {
          "id": "referentiel-de-controle-interne",
          "label": "Référentiel de contrôle interne",
          "norme": "13.4 / Norme 9.1",
          "styleKind": "design",
          "command": "[Commande no] = 25\n[Logiciel] = E-cartographie\n[Phase] = Phase d'exploitation\n[Etape de mission] = Référentiel de contrôle interne\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Univers d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Rapprochement risques / contrôles à partir de la base de contrôles\n[Modele] : Processus, Tâche clé, Objectif de contrôle, Risque, Contrôle clé\n[Document etape sequentiel] = Cartographie des risques\n[Norme cripp] = Norme 13.4 / Norme 9.1\n[Nb de lignes] = 40\n[Nb de colonnes] = 5\n[Documents [Contexte data]] = Cartographie des risques, Base de contrôles, Manuel des procédures, Cartographie des processus, Résultats des tests"
        },
        {
          "id": "matrice-risques-controles-rcm",
          "label": "Matrice risques-contrôles (RCM)",
          "norme": "13.4 / Norme 14.1",
          "styleKind": "design",
          "command": "[Commande no] = 26\n[Logiciel] = E-cartographie\n[Phase] = Phase d'exploitation\n[Etape de mission] = Matrice risques-contrôles (RCM)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Référentiel de contrôle interne\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Croisement direct risques, contrôles et assertions\n[Modele] : no, Risque, Assertion, Contrôle clé, Type de contrôle, Niveau de maîtrise\n[Document etape sequentiel] = Référentiel de contrôle interne\n[Norme cripp] = Norme 13.4 / Norme 14.1\n[Nb de lignes] = 40\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Référentiel de contrôle interne, Cartographie des risques, Évaluation du dispositif de maîtrise, Manuel des procédures, Résultats des tests"
        },
        {
          "id": "evaluation-des-risques-de-la-mission-et-programme-de-travail",
          "label": "Évaluation des risques de la mission et programme de travail",
          "norme": "13.2 / Norme 13.6",
          "styleKind": "design",
          "command": "[Commande no] = 27\n[Logiciel] = E-cartographie\n[Phase] = Phase d'exploitation\n[Etape de mission] = Évaluation des risques de la mission et programme de travail\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Matrice risques-contrôles (RCM)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Contrôles ciblés sur les risques\n[Modele] : Point de contrôle, Risque, Assertion, Anomalie courante, Contrôle audit, Document\n[Document etape sequentiel] = Matrice risques-contrôles, Univers d'audit\n[Norme cripp] = Norme 13.2 / Norme 13.6\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Matrice risques-contrôles, Cartographie des risques, Référentiel de contrôle interne, Univers d'audit, Rapport d'orientation"
        },
        {
          "id": "plan-de-controle-permanent",
          "label": "Plan de contrôle permanent",
          "norme": "9.5 / Norme 13.4",
          "styleKind": "design",
          "command": "[Commande no] = 28\n[Logiciel] = E-cartographie\n[Phase] = Phase d'exploitation\n[Etape de mission] = Plan de contrôle permanent\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Évaluation des risques de la mission et programme de travail\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Surveillance ciblée sur les risques majeurs\n[Modele] : no, Risque majeur, Contrôle 1er niveau, Contrôle 2nd niveau, Périodicité, Preuve\n[Document etape sequentiel] = Matrice risques-contrôles\n[Norme cripp] = Norme 9.5 / Norme 13.4\n[Nb de lignes] = 30\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Matrice risques-contrôles, Cartographie des risques, Référentiel de contrôle interne, Organigramme, Manuel des procédures"
        },
        {
          "id": "allocation-des-ressources-fondee-sur-les-risques",
          "label": "Allocation des ressources fondée sur les risques",
          "norme": "8.2 / Norme 9.4",
          "styleKind": "excel",
          "command": "[Commande no] = 29\n[Logiciel] = E-cartographie\n[Phase] = Phase d'exploitation\n[Etape de mission] = Allocation des ressources fondée sur les risques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele Excel]\n[Etape précédente] = Plan de contrôle permanent\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Répartition proportionnelle à la criticité\n[Modele] : no, Processus, Criticité, Charge (j/h), Part des ressources, Responsable\n[Document etape sequentiel] = Cartographie des risques, Univers d'audit\n[Norme cripp] = Norme 8.2 / Norme 9.4\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Cartographie des risques, Univers d'audit, Budget du service, Effectifs, Plan annuel d'audit N-1"
        },
        {
          "id": "tableau-de-bord-des-risques",
          "label": "Tableau de bord des risques",
          "norme": "12.2 / Norme 11.3",
          "styleKind": "design",
          "command": "[Commande no] = 30\n[Logiciel] = E-cartographie\n[Phase] = Phase d'exploitation\n[Etape de mission] = Tableau de bord des risques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Allocation des ressources fondée sur les risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Indicateurs d'exposition calculés depuis la cartographie\n[Modele] : no, Indicateur, Valeur, Seuil, Tendance, Commentaire\n[Document etape sequentiel] = Cartographie des risques, Matrice de criticité\n[Norme cripp] = Norme 12.2 / Norme 11.3\n[Nb de lignes] = 20\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Cartographie des risques, Matrice de criticité, Plan de traitement, Base des incidents, Indicateurs clés de risque"
        },
        {
          "id": "rapport-annuel-des-risques",
          "label": "Rapport annuel des risques",
          "norme": "11.3 / Norme 8.1",
          "styleKind": "document",
          "command": "[Commande no] = 31\n[Logiciel] = E-cartographie\n[Phase] = Phase d'exploitation\n[Etape de mission] = Rapport annuel des risques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Tableau de bord des risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Rédaction automatique depuis les données de la cartographie\n[Modele] : Chapitre, Contenu, Indicateur, Décision attendue\n[Document etape sequentiel] = Tableau de bord des risques, Cartographie des risques\n[Norme cripp] = Norme 11.3 / Norme 8.1\n[Nb de lignes] = 18\n[Nb de colonnes] = 4\n[Documents [Contexte data]] = Tableau de bord des risques, Cartographie des risques, Plan de traitement, Base des incidents, Rapport CAC"
        },
        {
          "id": "synthese-au-comite-d-audit",
          "label": "Synthèse au comité d'audit",
          "norme": "8.1 / Norme 11.3",
          "styleKind": "document",
          "command": "[Commande no] = 32\n[Logiciel] = E-cartographie\n[Phase] = Phase d'exploitation\n[Etape de mission] = Synthèse au comité d'audit\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Rapport annuel des risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Synthèse des risques critiques générée\n[Modele] : Rubrique, Risque critique, Criticité, Plan d'action, Décision demandée\n[Document etape sequentiel] = Rapport annuel des risques\n[Norme cripp] = Norme 8.1 / Norme 11.3\n[Nb de lignes] = 12\n[Nb de colonnes] = 5\n[Documents [Contexte data]] = Rapport annuel des risques, Matrice de criticité, Plan de traitement, PV du comité d'audit, Tableau de bord des risques"
        }
      ]
    },
    {
      "id": "phase-de-diffusion",
      "label": "Phase de diffusion",
      "etapes": [
        {
          "id": "plan-de-communication-et-matrice-de-diffusion",
          "label": "Plan de communication et matrice de diffusion",
          "norme": "11.1 / Norme 11.3",
          "styleKind": "simple",
          "command": "[Commande no] = 33\n[Logiciel] = E-cartographie\n[Phase] = Phase de diffusion\n[Etape de mission] = Plan de communication et matrice de diffusion\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Synthèse au comité d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Qui reçoit quoi, déduit des propriétaires de risques\n[Modele] : no, Destinataire, Fonction, Document transmis, Canal, Date d'envoi\n[Document etape sequentiel] = Cartographie des risques, Propriétaires de risques\n[Norme cripp] = Norme 11.1 / Norme 11.3\n[Nb de lignes] = 20\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Propriétaires de risques, Organigramme, Cartographie des risques, Liste des directions, Règles de confidentialité"
        },
        {
          "id": "note-de-service-de-publication-et-lettre-de-transmission",
          "label": "Note de service de publication et lettre de transmission",
          "norme": "11.2 / Norme 11.3",
          "styleKind": "document",
          "command": "[Commande no] = 34\n[Logiciel] = E-cartographie\n[Phase] = Phase de diffusion\n[Etape de mission] = Note de service de publication et lettre de transmission\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Plan de communication et matrice de diffusion\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Modèles générés, adaptables par filiale ou agence\n[Modele] : Rubrique, Contenu, Destinataire, Entité\n[Document etape sequentiel] = Plan de communication\n[Norme cripp] = Norme 11.2 / Norme 11.3\n[Nb de lignes] = 10\n[Nb de colonnes] = 4\n[Documents [Contexte data]] = Plan de communication, Cartographie des risques, Organigramme, Liste des filiales et agences, Modèle de note de service"
        },
        {
          "id": "synthese-executive",
          "label": "Synthèse exécutive",
          "norme": "11.2 / Norme 11.3",
          "styleKind": "document",
          "command": "[Commande no] = 35\n[Logiciel] = E-cartographie\n[Phase] = Phase de diffusion\n[Etape de mission] = Synthèse exécutive\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Note de service de publication et lettre de transmission\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Version courte pour la direction\n[Modele] : Rubrique, Message clé, Chiffre clé\n[Document etape sequentiel] = Rapport annuel des risques\n[Norme cripp] = Norme 11.2 / Norme 11.3\n[Nb de lignes] = 10\n[Nb de colonnes] = 3\n[Documents [Contexte data]] = Rapport annuel des risques, Cartographie des risques, Matrice de criticité, Plan de traitement, Tableau de bord des risques"
        },
        {
          "id": "presentation-au-conseil-et-aux-comites",
          "label": "Présentation au conseil et aux comités",
          "norme": "8.1 / Norme 11.2",
          "styleKind": "simple",
          "command": "[Commande no] = 36\n[Logiciel] = E-cartographie\n[Phase] = Phase de diffusion\n[Etape de mission] = Présentation au conseil et aux comités\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Synthèse exécutive\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Diaporama généré depuis la synthèse\n[Modele] : no, Diapositive, Message clé, Donnée, Décision demandée\n[Document etape sequentiel] = Synthèse exécutive\n[Norme cripp] = Norme 8.1 / Norme 11.2\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n[Documents [Contexte data]] = Synthèse exécutive, Synthèse au comité d'audit, Matrice de criticité, Calendrier du conseil, PV du comité d'audit"
        },
        {
          "id": "flash-risques-newsletter",
          "label": "Flash risques (newsletter)",
          "norme": "11.2",
          "styleKind": "document",
          "command": "[Commande no] = 37\n[Logiciel] = E-cartographie\n[Phase] = Phase de diffusion\n[Etape de mission] = Flash risques (newsletter)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Présentation au conseil et aux comités\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Focus sur les risques clés, généré\n[Modele] : Rubrique, Risque clé, Message, Action attendue\n[Document etape sequentiel] = Synthèse exécutive\n[Norme cripp] = Norme 11.2\n[Nb de lignes] = 8\n[Nb de colonnes] = 4\n[Documents [Contexte data]] = Synthèse exécutive, Matrice de criticité, Base des incidents, Plan de traitement, Plan de communication"
        },
        {
          "id": "tableau-de-bord-trimestriel-et-reporting-aux-regulateurs",
          "label": "Tableau de bord trimestriel et reporting aux régulateurs",
          "norme": "11.3 / Norme 12.2",
          "styleKind": "design",
          "command": "[Commande no] = 38\n[Logiciel] = E-cartographie\n[Phase] = Phase de diffusion\n[Etape de mission] = Tableau de bord trimestriel et reporting aux régulateurs\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Flash risques (newsletter)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Trames alimentées par les données de la cartographie\n[Modele] : no, Indicateur, Valeur T-1, Valeur T, Seuil, Exigence réglementaire\n[Document etape sequentiel] = Tableau de bord des risques\n[Norme cripp] = Norme 11.3 / Norme 12.2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Tableau de bord des risques, Cartographie des risques, Exigences du régulateur, Base des incidents, Plan de traitement"
        }
      ]
    },
    {
      "id": "phase-de-comprehension",
      "label": "Phase de compréhension",
      "etapes": [
        {
          "id": "guide-utilisateur-et-glossaire-du-risque",
          "label": "Guide utilisateur et glossaire du risque",
          "norme": "11.2",
          "styleKind": "document",
          "command": "[Commande no] = 39\n[Logiciel] = E-cartographie\n[Phase] = Phase de compréhension\n[Etape de mission] = Guide utilisateur et glossaire du risque\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Tableau de bord trimestriel et reporting aux régulateurs\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Contenus dérivés de la méthodologie et de la taxonomie\n[Modele] : Rubrique, Terme ou section, Explication, Exemple\n[Document etape sequentiel] = Méthodologie d'élaboration, Taxonomie des risques\n[Norme cripp] = Norme 11.2\n[Nb de lignes] = 25\n[Nb de colonnes] = 4\n[Documents [Contexte data]] = Méthodologie d'élaboration, Taxonomie des risques, Échelles de cotation, Cartographie des risques, Charte d'audit interne"
        },
        {
          "id": "fiches-pedagogiques-et-fiches-de-risques-illustrees",
          "label": "Fiches pédagogiques et fiches de risques illustrées",
          "norme": "11.2",
          "styleKind": "document",
          "command": "[Commande no] = 40\n[Logiciel] = E-cartographie\n[Phase] = Phase de compréhension\n[Etape de mission] = Fiches pédagogiques et fiches de risques illustrées\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Guide utilisateur et glossaire du risque\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = One-pager par risque clé\n[Modele] : Risque clé, Description, Exemple, Contrôle clé, Bonne pratique\n[Document etape sequentiel] = Fiches de risque, Matrice de criticité\n[Norme cripp] = Norme 11.2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Documents [Contexte data]] = Fiches de risque, Matrice de criticité, Base des incidents, Référentiel de contrôle interne, Cartographie des risques"
        },
        {
          "id": "supports-de-formation",
          "label": "Supports de formation",
          "norme": "3.2 / Norme 11.2",
          "styleKind": "simple",
          "command": "[Commande no] = 41\n[Logiciel] = E-cartographie\n[Phase] = Phase de compréhension\n[Etape de mission] = Supports de formation\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Fiches pédagogiques et fiches de risques illustrées\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Modules générés depuis la cartographie\n[Modele] : no, Module, Objectif pédagogique, Contenu, Durée, Public cible\n[Document etape sequentiel] = Guide utilisateur, Fiches pédagogiques\n[Norme cripp] = Norme 3.2 / Norme 11.2\n[Nb de lignes] = 15\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Guide utilisateur, Fiches pédagogiques, Cartographie des risques, Taxonomie des risques, Plan de formation"
        },
        {
          "id": "quiz-et-tests-de-connaissances",
          "label": "Quiz et tests de connaissances",
          "norme": "3.2",
          "styleKind": "simple",
          "command": "[Commande no] = 42\n[Logiciel] = E-cartographie\n[Phase] = Phase de compréhension\n[Etape de mission] = Quiz et tests de connaissances\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Supports de formation\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Questions générées, correction automatique\n[Modele] : no, Question, Réponse correcte, Explication, Thème\n[Document etape sequentiel] = Supports de formation\n[Norme cripp] = Norme 3.2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Documents [Contexte data]] = Supports de formation, Guide utilisateur, Glossaire du risque, Fiches pédagogiques, Cartographie des risques"
        },
        {
          "id": "programme-de-sensibilisation",
          "label": "Programme de sensibilisation",
          "norme": "3.2 / Norme 11.1",
          "styleKind": "simple",
          "command": "[Commande no] = 43\n[Logiciel] = E-cartographie\n[Phase] = Phase de compréhension\n[Etape de mission] = Programme de sensibilisation\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Quiz et tests de connaissances\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Plan construit à partir des risques critiques\n[Modele] : no, Action de sensibilisation, Public, Risque critique visé, Date, Responsable\n[Document etape sequentiel] = Matrice de criticité, Supports de formation\n[Norme cripp] = Norme 3.2 / Norme 11.1\n[Nb de lignes] = 15\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Matrice de criticité, Supports de formation, Plan de communication, Organigramme, Plan de formation"
        },
        {
          "id": "faq-et-cas-pratiques",
          "label": "FAQ et cas pratiques",
          "norme": "11.2",
          "styleKind": "document",
          "command": "[Commande no] = 44\n[Logiciel] = E-cartographie\n[Phase] = Phase de compréhension\n[Etape de mission] = FAQ et cas pratiques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Programme de sensibilisation\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Cas dérivés des risques de l'entité\n[Modele] : no, Question ou cas, Réponse, Risque associé\n[Document etape sequentiel] = Fiches pédagogiques, Base des incidents\n[Norme cripp] = Norme 11.2\n[Nb de lignes] = 20\n[Nb de colonnes] = 4\n[Documents [Contexte data]] = Fiches pédagogiques, Base des incidents, Cartographie des risques, Guide utilisateur, Rapports d'audit antérieurs"
        },
        {
          "id": "enquete-de-culture-du-risque-et-evaluations-de-formation",
          "label": "Enquête de culture du risque et évaluations de formation",
          "norme": "12.1 / Norme 3.2",
          "styleKind": "simple",
          "command": "[Commande no] = 45\n[Logiciel] = E-cartographie\n[Phase] = Phase de compréhension\n[Etape de mission] = Enquête de culture du risque et évaluations de formation\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = FAQ et cas pratiques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Questionnaires générés, résultats analysés\n[Modele] : no, Question, Échelle de réponse, Thème, Public\n[Document etape sequentiel] = Programme de sensibilisation, Quiz\n[Norme cripp] = Norme 12.1 / Norme 3.2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Documents [Contexte data]] = Programme de sensibilisation, Quiz et tests, Supports de formation, Résultats d'enquêtes N-1, Liste des participants"
        },
        {
          "id": "matrice-de-competences-risques",
          "label": "Matrice de compétences risques",
          "norme": "3.1 / Norme 10.2",
          "styleKind": "design",
          "command": "[Commande no] = 46\n[Logiciel] = E-cartographie\n[Phase] = Phase de compréhension\n[Etape de mission] = Matrice de compétences risques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Enquête de culture du risque et évaluations de formation\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Écarts de compétences croisés avec les risques\n[Modele] : no, Fonction, Risque lié, Compétence requise, Niveau actuel, Écart, Formation proposée\n[Document etape sequentiel] = Cartographie des risques, Enquête de culture du risque\n[Norme cripp] = Norme 3.1 / Norme 10.2\n[Nb de lignes] = 25\n[Nb de colonnes] = 7\n[Documents [Contexte data]] = Cartographie des risques, Enquête de culture du risque, Fiches de poste, Plan de formation, Résultats des quiz"
        },
        {
          "id": "rapport-de-maturite-du-dispositif-de-gestion-des-risques",
          "label": "Rapport de maturité du dispositif de gestion des risques",
          "norme": "9.1 / Norme 12.2",
          "styleKind": "design",
          "command": "[Commande no] = 47\n[Logiciel] = E-cartographie\n[Phase] = Phase de compréhension\n[Etape de mission] = Rapport de maturité du dispositif de gestion des risques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Matrice de compétences risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Score calculé depuis la maîtrise, la culture du risque et la mise à jour\n[Modele] : no, Dimension, Niveau actuel, Niveau cible, Écart, Action d'amélioration\n[Document etape sequentiel] = Évaluation du dispositif de maîtrise, Enquête de culture du risque\n[Norme cripp] = Norme 9.1 / Norme 12.2\n[Nb de lignes] = 15\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Évaluation du dispositif de maîtrise, Enquête de culture du risque, Registre des modifications, Indicateurs clés de risque, Matrice de compétences"
        }
      ]
    },
    {
      "id": "phase-de-mise-a-jour",
      "label": "Phase de mise à jour",
      "etapes": [
        {
          "id": "calendrier-de-revue-et-procedure-de-mise-a-jour",
          "label": "Calendrier de revue et procédure de mise à jour",
          "norme": "9.4 / Norme 12.1",
          "styleKind": "simple",
          "command": "[Commande no] = 48\n[Logiciel] = E-cartographie\n[Phase] = Phase de mise à jour\n[Etape de mission] = Calendrier de revue et procédure de mise à jour\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Rapport de maturité du dispositif de gestion des risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Périodicité et déclencheurs standard\n[Modele] : no, Revue, Périodicité, Déclencheur, Responsable, Prochaine échéance\n[Document etape sequentiel] = Méthodologie d'élaboration\n[Norme cripp] = Norme 9.4 / Norme 12.1\n[Nb de lignes] = 15\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Méthodologie d'élaboration, Plan de travail, Calendrier du comité d'audit, Politique de gestion des risques, Cartographie des risques"
        },
        {
          "id": "registre-des-modifications-versions-et-journal-des-versions-diffusees",
          "label": "Registre des modifications, versions et journal des versions diffusées",
          "norme": "14.6",
          "styleKind": "simple",
          "command": "[Commande no] = 49\n[Logiciel] = E-cartographie\n[Phase] = Phase de mise à jour\n[Etape de mission] = Registre des modifications, versions et journal des versions diffusées\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Calendrier de revue et procédure de mise à jour\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Traçabilité générée à chaque version\n[Modele] : no, Version, Date, Modification, Auteur, Validateur, Diffusion\n[Document etape sequentiel] = Cartographie des risques, Calendrier de revue\n[Norme cripp] = Norme 14.6\n[Nb de lignes] = 20\n[Nb de colonnes] = 7\n[Documents [Contexte data]] = Cartographie des risques, Calendrier de revue, Fiches de validation, Plan de communication, Historique des versions N-1"
        },
        {
          "id": "suivi-des-incidents-risques-emergents-et-retour-d-experience",
          "label": "Suivi des incidents, risques émergents et retour d'expérience",
          "norme": "13.2 / Norme 9.1",
          "styleKind": "design",
          "command": "[Commande no] = 50\n[Logiciel] = E-cartographie\n[Phase] = Phase de mise à jour\n[Etape de mission] = Suivi des incidents, risques émergents et retour d'expérience\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Registre des modifications, versions et journal des versions diffusées\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Nouveaux risques détectés depuis les incidents importés\n[Modele] : no, Incident ou signal, Date, Processus impacté, Risque nouveau, Impact sur la cartographie\n[Document etape sequentiel] = Cartographie des risques, Base des incidents\n[Norme cripp] = Norme 13.2 / Norme 9.1\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n[Documents [Contexte data]] = Base des incidents, Cartographie des risques, Rapports d'audit, Veille réglementaire, Alertes éthiques"
        },
        {
          "id": "indicateurs-cles-de-risque-kri",
          "label": "Indicateurs clés de risque (KRI)",
          "norme": "12.2 / Norme 13.2",
          "styleKind": "design",
          "command": "[Commande no] = 51\n[Logiciel] = E-cartographie\n[Phase] = Phase de mise à jour\n[Etape de mission] = Indicateurs clés de risque (KRI)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Suivi des incidents, risques émergents et retour d'expérience\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Seuils et alertes calculés\n[Modele] : no, Risque, Indicateur, Seuil d'alerte, Seuil critique, Valeur constatée, Tendance\n[Document etape sequentiel] = Cartographie des risques, Matrice de criticité\n[Norme cripp] = Norme 12.2 / Norme 13.2\n[Nb de lignes] = 25\n[Nb de colonnes] = 7\n[Documents [Contexte data]] = Cartographie des risques, Matrice de criticité, Base des incidents, Tableau de bord des risques, Données opérationnelles"
        },
        {
          "id": "reevaluation-selon-surveillance-permanente-et-tests-de-controles",
          "label": "Réévaluation selon surveillance permanente et tests de contrôles",
          "norme": "13.2 / Norme 14.3",
          "styleKind": "design",
          "command": "[Commande no] = 52\n[Logiciel] = E-cartographie\n[Phase] = Phase de mise à jour\n[Etape de mission] = Réévaluation selon surveillance permanente et tests de contrôles\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Indicateurs clés de risque (KRI)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Recalcul du niveau de maîtrise depuis les résultats importés\n[Modele] : no, Risque, Contrôle testé, Résultat du test, Niveau de maîtrise N-1, Niveau de maîtrise N, Criticité nette révisée\n[Document etape sequentiel] = Évaluation du dispositif de maîtrise, Indicateurs clés de risque\n[Norme cripp] = Norme 13.2 / Norme 14.3\n[Nb de lignes] = 30\n[Nb de colonnes] = 7\n[Documents [Contexte data]] = Évaluation du dispositif de maîtrise, Résultats de surveillance permanente, Résultats des tests de contrôle, Indicateurs clés de risque, Rapports d'audit"
        },
        {
          "id": "suivi-des-plans-d-action-et-recommandations-d-audit",
          "label": "Suivi des plans d'action et recommandations d'audit",
          "norme": "15.2 / Norme 13.2",
          "styleKind": "design",
          "command": "[Commande no] = 53\n[Logiciel] = E-cartographie\n[Phase] = Phase de mise à jour\n[Etape de mission] = Suivi des plans d'action et recommandations d'audit\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Réévaluation selon surveillance permanente et tests de contrôles\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Avancement et impact sur la cotation\n[Modele] : no, Recommandation, Risque lié, Action, Responsable, Statut, % d'avancement, Impact sur la cotation\n[Document etape sequentiel] = Plan de traitement des risques\n[Norme cripp] = Norme 15.2 / Norme 13.2\n[Nb de lignes] = 30\n[Nb de colonnes] = 8\n[Documents [Contexte data]] = Plan de traitement des risques, Tableau de suivi des recommandations, Rapports d'audit, Cartographie des risques, PV du comité d'audit"
        },
        {
          "id": "impact-de-la-veille-reglementaire-des-changements-et-des-nouveaux-projets",
          "label": "Impact de la veille réglementaire, des changements et des nouveaux projets",
          "norme": "9.1 / Norme 13.2",
          "styleKind": "simple",
          "command": "[Commande no] = 54\n[Logiciel] = E-cartographie\n[Phase] = Phase de mise à jour\n[Etape de mission] = Impact de la veille réglementaire, des changements et des nouveaux projets\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele simple]\n[Etape précédente] = Suivi des plans d'action et recommandations d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Analyse d'impact sur les risques existants\n[Modele] : no, Changement, Source, Processus impacté, Risque impacté, Impact, Action\n[Document etape sequentiel] = Cartographie des risques\n[Norme cripp] = Norme 9.1 / Norme 13.2\n[Nb de lignes] = 25\n[Nb de colonnes] = 7\n[Documents [Contexte data]] = Cartographie des risques, Veille réglementaire, Notes de réorganisation, Projets en cours, Circulaires du régulateur"
        },
        {
          "id": "echelles-de-cotation-revisees",
          "label": "Échelles de cotation révisées",
          "norme": "13.4 / Norme 12.1",
          "styleKind": "design",
          "command": "[Commande no] = 55\n[Logiciel] = E-cartographie\n[Phase] = Phase de mise à jour\n[Etape de mission] = Échelles de cotation révisées\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Impact de la veille réglementaire, des changements et des nouveaux projets\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Proposition d'ajustement des seuils\n[Modele] : Critère, Niveau, Seuil N-1, Seuil proposé N, Justification\n[Document etape sequentiel] = Échelles de cotation, Réévaluation\n[Norme cripp] = Norme 13.4 / Norme 12.1\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n[Documents [Contexte data]] = Échelles de cotation, Réévaluation, Base des incidents, Seuils de matérialité, Appétence au risque"
        },
        {
          "id": "fiche-de-revalidation-par-proprietaire-de-risque",
          "label": "Fiche de revalidation par propriétaire de risque",
          "norme": "12.3",
          "styleKind": "document",
          "command": "[Commande no] = 56\n[Logiciel] = E-cartographie\n[Phase] = Phase de mise à jour\n[Etape de mission] = Fiche de revalidation par propriétaire de risque\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modele document]\n[Etape précédente] = Échelles de cotation révisées\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Fiche pré-remplie avec la cotation à confirmer\n[Modele] : Rubrique, Cotation N-1, Cotation proposée N, Confirmation du propriétaire\n[Document etape sequentiel] = Réévaluation, Échelles de cotation révisées\n[Norme cripp] = Norme 12.3\n[Nb de lignes] = 14\n[Nb de colonnes] = 4\n[Documents [Contexte data]] = Réévaluation, Échelles de cotation révisées, Cartographie des risques, Propriétaires de risques, Plan de traitement"
        },
        {
          "id": "cartographie-revisee-version-n-1",
          "label": "Cartographie révisée (version N+1)",
          "norme": "13.2 / Norme 9.1",
          "styleKind": "design",
          "command": "[Commande no] = 57\n[Logiciel] = E-cartographie\n[Phase] = Phase de mise à jour\n[Etape de mission] = Cartographie révisée (version N+1)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = [Modélisation désign]\n[Etape précédente] = Fiche de revalidation par propriétaire de risque\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = Cartographie des risques de l'entité\n[Objectif] = Régénération de la cartographie après réévaluation\n[Modele] : no, Cycle, Processus, Risque, Probabilité, Impact, Criticité, Statut de la révision\n[Document etape sequentiel] = Réévaluation, Fiche de revalidation\n[Norme cripp] = Norme 13.2 / Norme 9.1\n[Nb de lignes] = 50\n[Nb de colonnes] = 8\n[Documents [Contexte data]] = Réévaluation, Fiches de revalidation, Échelles de cotation révisées, Suivi des incidents, Registre des modifications"
        }
      ]
    }
  ],
  "e-risk-manager": [
    {
      "id": "1-cartographie-et-identification",
      "label": "1. Cartographie et identification",
      "etapes": [
        {
          "id": "collecte-documentaire-et-univers-des-risques",
          "label": "Collecte documentaire et univers des risques",
          "norme": "9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle",
          "styleKind": "design",
          "command": "[Commande no] = 1\n[Logiciel] = E-risk management\n[Phase] = 1. Cartographie et identification\n[Etape de mission] = Collecte documentaire et univers des risques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Paramétrage du dispositif de gestion des risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Première étape de la cartographie annuelle : découpage cycle, processus, sous-processus (n° 58)\n[Modele] : Cycle, Processus, Sous processus, Opération, Acteur, Document\n[Document etape sequentiel] = Manuels de procédures, Organigramme\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Plan stratégique\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle\n[Documents [Contexte data]] = Plan stratégique, Rapports d'incidents N-1, Manuels de procédures, Organigramme, Cartographie des risques N-1, Organigramme et fiches de poste"
        },
        {
          "id": "identification-des-risques-par-tache-cle",
          "label": "Identification des risques par tâche clé",
          "norme": "13.2 Évaluation des risques dans le cadre de la mission",
          "styleKind": "design",
          "command": "[Commande no] = 2\n[Logiciel] = E-risk management\n[Phase] = 1. Cartographie et identification\n[Etape de mission] = Identification des risques par tâche clé\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Collecte documentaire et univers des risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Atelier avec les métiers, risques bruts par processus (n° 58)\n[Modele] : Sous processus, Tâche clé, Risque identifié, Cause racine, Conséquence, Assertion\n[Document etape sequentiel] = Univers des risques, Manuels de procédures\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Univers des risques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 40\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 13.2 Évaluation des risques dans le cadre de la mission\n[Documents [Contexte data]] = Univers des risques, Comptes rendus d'ateliers métiers, Fiches de poste, Base des incidents, Cartographie des risques N-1, Manuels de procédures, Organigramme et fiches de poste"
        },
        {
          "id": "evaluation-de-la-probabilite-de-l-impact-et-de-la-criticite",
          "label": "Évaluation de la probabilité, de l'impact et de la criticité",
          "norme": "13.2 Évaluation des risques dans le cadre de la mission",
          "styleKind": "design",
          "command": "[Commande no] = 3\n[Logiciel] = E-risk management\n[Phase] = 1. Cartographie et identification\n[Etape de mission] = Évaluation de la probabilité, de l'impact et de la criticité\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Identification des risques par tâche clé\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Cotation fréquence × impact, avec matrice 4 ou 5 niveaux (n° 58)\n[Modele] : Risque, Probabilité, Impact, Criticité brute, Niveau de criticité\n[Document etape sequentiel] = Identification des risques par tâche clé\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Échelle de cotation\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 40\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 13.2 Évaluation des risques dans le cadre de la mission\n[Documents [Contexte data]] = Échelle de cotation, Matrice de criticité, Registre des risques bruts, Base des incidents, Cartographie des risques N-1, Manuels de procédures, Organigramme et fiches de poste"
        },
        {
          "id": "evaluation-du-dispositif-de-maitrise-et-risque-residuel",
          "label": "Évaluation du dispositif de maîtrise et risque résiduel",
          "norme": "13.2 Évaluation des risques dans le cadre de la mission",
          "styleKind": "design",
          "command": "[Commande no] = 4\n[Logiciel] = E-risk management\n[Phase] = 1. Cartographie et identification\n[Etape de mission] = Évaluation du dispositif de maîtrise et risque résiduel\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Évaluation de la probabilité, de l'impact et de la criticité\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Distinction brut, maîtrise, résiduel, clé de lecture du document (n° 58)\n[Modele] : Risque, Criticité brute, Dispositif de maîtrise, Efficacité, Criticité nette\n[Document etape sequentiel] = Évaluation de la criticité, Référentiel de contrôle interne\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Référentiel de contrôle interne\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 40\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 13.2 Évaluation des risques dans le cadre de la mission\n[Documents [Contexte data]] = Référentiel de contrôle interne, Résultats des contrôles permanents, Rapports d'audit, Registre des risques cotés, Cartographie des risques N-1, Manuels de procédures, Organigramme et fiches de poste"
        },
        {
          "id": "mise-a-jour-trimestrielle-de-la-cartographie",
          "label": "Mise à jour trimestrielle de la cartographie",
          "norme": "9.4 Plan d'audit interne",
          "styleKind": "design",
          "command": "[Commande no] = 5\n[Logiciel] = E-risk management\n[Phase] = 1. Cartographie et identification\n[Etape de mission] = Mise à jour trimestrielle de la cartographie\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Évaluation du dispositif de maîtrise et risque résiduel\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Réévaluation des cotations, chaque variation justifiée par un fait ou un incident (n° 38)\n[Modele] : Risque, Criticité N-1, Criticité N, Variation, Fait générateur\n[Document etape sequentiel] = Cartographie des risques N-1, Base des incidents\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cartographie validée N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 40\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 9.4 Plan d'audit interne\n[Documents [Contexte data]] = Cartographie validée N-1, Incidents du trimestre, KRI du trimestre, Constats d'audit récents, Cartographie des risques N-1, Manuels de procédures, Organigramme et fiches de poste"
        },
        {
          "id": "auto-evaluation-des-risques-et-controles-rcsa",
          "label": "Auto-évaluation des risques et contrôles (RCSA)",
          "norme": "13.2 Évaluation des risques dans le cadre de la mission",
          "styleKind": "design",
          "command": "[Commande no] = 6\n[Logiciel] = E-risk management\n[Phase] = 1. Cartographie et identification\n[Etape de mission] = Auto-évaluation des risques et contrôles (RCSA)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Mise à jour trimestrielle de la cartographie\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Questionnaires aux métiers, consolidation et challenge par la DRM (n° 43)\n[Modele] : Direction, Risque, Contrôle clé, Auto-évaluation, Preuve, Challenge DRM\n[Document etape sequentiel] = Cartographie des risques, Guide d'auto-évaluation\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Questionnaires RCSA retournés\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 35\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 13.2 Évaluation des risques dans le cadre de la mission\n[Documents [Contexte data]] = Questionnaires RCSA retournés, Cartographie des risques, Catalogue des contrôles clés, Guide d'utilisation, Cartographie des risques N-1, Manuels de procédures, Organigramme et fiches de poste"
        },
        {
          "id": "note-sur-les-risques-emergents",
          "label": "Note sur les risques émergents",
          "norme": "9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle",
          "styleKind": "document",
          "command": "[Commande no] = 7\n[Logiciel] = E-risk management\n[Phase] = 1. Cartographie et identification\n[Etape de mission] = Note sur les risques émergents\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Auto-évaluation des risques et contrôles (RCSA)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Rédigée à partir des sources internes et externes (n° 54)\n[Modele] : Chapitre, Signal faible, Horizon, Impact potentiel, Action de veille\n[Document etape sequentiel] = Veille réglementaire, Cartographie des risques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Veille sectorielle\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle\n[Documents [Contexte data]] = Veille sectorielle, Publications des régulateurs, Rapports de risque externes, Incidents du secteur, Cartographie des risques N-1, Manuels de procédures, Organigramme et fiches de poste"
        }
      ]
    },
    {
      "id": "2-risques-des-nouvelles-activites-et-des-tiers",
      "label": "2. Risques des nouvelles activités et des tiers",
      "etapes": [
        {
          "id": "fiche-d-analyse-de-risque-d-un-nouveau-produit",
          "label": "Fiche d'analyse de risque d'un nouveau produit",
          "norme": "13.2 Évaluation des risques dans le cadre de la mission",
          "styleKind": "document",
          "command": "[Commande no] = 8\n[Logiciel] = E-risk management\n[Phase] = 2. Risques des nouvelles activités et des tiers\n[Etape de mission] = Fiche d'analyse de risque d'un nouveau produit\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Note sur les risques émergents\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Trame pré-remplie par produit, avant le comité nouveaux produits (n° 91)\n[Modele] : Rubrique, Description produit, Risques identifiés, Criticité, Mesures de maîtrise\n[Document etape sequentiel] = Dossier du nouveau produit, Cartographie des risques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Dossier produit\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 13.2 Évaluation des risques dans le cadre de la mission\n[Documents [Contexte data]] = Dossier produit, Étude de marché, Textes réglementaires applicables, Procédures concernées, Politique de gestion des risques, PV du comité des risques, Registre des projets et prestataires"
        },
        {
          "id": "analyse-de-risques-d-un-projet",
          "label": "Analyse de risques d'un projet",
          "norme": "13.2 Évaluation des risques dans le cadre de la mission",
          "styleKind": "design",
          "command": "[Commande no] = 9\n[Logiciel] = E-risk management\n[Phase] = 2. Risques des nouvelles activités et des tiers\n[Etape de mission] = Analyse de risques d'un projet\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Fiche d'analyse de risque d'un nouveau produit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Registre des risques actualisé à chaque jalon (n° 92)\n[Modele] : Jalon, Risque, Probabilité, Impact, Criticité, Plan de réponse, Responsable\n[Document etape sequentiel] = Charte du projet, Planning du projet\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Charte du projet\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 7\n[Norme cripp] = Norme 13.2 Évaluation des risques dans le cadre de la mission\n[Documents [Contexte data]] = Charte du projet, Planning et budget du projet, Registre des risques du projet, Comptes rendus de jalons, Politique de gestion des risques, PV du comité des risques, Registre des projets et prestataires"
        },
        {
          "id": "revue-trimestrielle-des-risques-des-projets-majeurs",
          "label": "Revue trimestrielle des risques des projets majeurs",
          "norme": "11.3 Communication des résultats",
          "styleKind": "design",
          "command": "[Commande no] = 10\n[Logiciel] = E-risk management\n[Phase] = 2. Risques des nouvelles activités et des tiers\n[Etape de mission] = Revue trimestrielle des risques des projets majeurs\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Analyse de risques d'un projet\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Synthèse des registres de projet : délai, coût, qualité, conformité (n° 45)\n[Modele] : Projet, Risque délai, Risque coût, Risque qualité, Risque conformité, Statut\n[Document etape sequentiel] = Analyse de risques d'un projet\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Registres de risques des projets\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 11.3 Communication des résultats\n[Documents [Contexte data]] = Registres de risques des projets, Tableaux de bord projets, Budgets réalisés, PV des comités projets, Politique de gestion des risques, PV du comité des risques, Registre des projets et prestataires"
        },
        {
          "id": "evaluation-de-risque-d-une-externalisation-ou-d-un-prestataire-critique",
          "label": "Évaluation de risque d'une externalisation ou d'un prestataire critique",
          "norme": "13.2 Évaluation des risques dans le cadre de la mission",
          "styleKind": "design",
          "command": "[Commande no] = 11\n[Logiciel] = E-risk management\n[Phase] = 2. Risques des nouvelles activités et des tiers\n[Etape de mission] = Évaluation de risque d'une externalisation ou d'un prestataire critique\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Revue trimestrielle des risques des projets majeurs\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Dépendance, confidentialité, continuité, droit d'audit, plan de sortie (n° 96)\n[Modele] : Prestataire, Dépendance, Confidentialité, Continuité, Droit d'audit, Plan de sortie, Criticité\n[Document etape sequentiel] = Contrat du prestataire, Cartographie des tiers\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Contrat et SLA\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 7\n[Norme cripp] = Norme 13.2 Évaluation des risques dans le cadre de la mission\n[Documents [Contexte data]] = Contrat et SLA, Cartographie des tiers, Rapports d'audit du prestataire, Plan de continuité du prestataire, Politique de gestion des risques, PV du comité des risques, Registre des projets et prestataires"
        },
        {
          "id": "rapport-trimestriel-des-risques-lies-aux-tiers",
          "label": "Rapport trimestriel des risques liés aux tiers",
          "norme": "11.3 Communication des résultats",
          "styleKind": "document",
          "command": "[Commande no] = 12\n[Logiciel] = E-risk management\n[Phase] = 2. Risques des nouvelles activités et des tiers\n[Etape de mission] = Rapport trimestriel des risques liés aux tiers\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Évaluation de risque d'une externalisation ou d'un prestataire critique\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Réévaluation de la criticité et des solutions de repli (n° 46)\n[Modele] : Chapitre, Tiers concerné, Criticité N-1, Criticité N, Solution de repli\n[Document etape sequentiel] = Évaluation des prestataires critiques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Évaluations des prestataires\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 11.3 Communication des résultats\n[Documents [Contexte data]] = Évaluations des prestataires, Incidents liés aux tiers, SLA et indicateurs de service, Plans de repli, Politique de gestion des risques, PV du comité des risques, Registre des projets et prestataires"
        }
      ]
    },
    {
      "id": "3-pilotage-des-risques",
      "label": "3. Pilotage des risques",
      "etapes": [
        {
          "id": "reporting-mensuel-des-indicateurs-cles-de-risque-kri",
          "label": "Reporting mensuel des indicateurs clés de risque (KRI)",
          "norme": "12.2 Mesure de la performance",
          "styleKind": "design",
          "command": "[Commande no] = 13\n[Logiciel] = E-risk management\n[Phase] = 3. Pilotage des risques\n[Etape de mission] = Reporting mensuel des indicateurs clés de risque (KRI)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Rapport trimestriel des risques liés aux tiers\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Collecte, contrôle de cohérence, lecture par seuil (n° 20)\n[Modele] : KRI, Valeur du mois, Seuil d'alerte, Seuil critique, Tendance, Commentaire\n[Document etape sequentiel] = Base des KRI\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Base des KRI\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 12.2 Mesure de la performance\n[Documents [Contexte data]] = Base des KRI, Données sources des indicateurs, Seuils validés, Reporting mois précédent, Cadre d'appétence au risque, Base des KRI et seuils, Reporting du comité des risques"
        },
        {
          "id": "revue-semestrielle-des-kri-et-de-leurs-seuils",
          "label": "Revue semestrielle des KRI et de leurs seuils",
          "norme": "12.2 Mesure de la performance",
          "styleKind": "simple",
          "command": "[Commande no] = 14\n[Logiciel] = E-risk management\n[Phase] = 3. Pilotage des risques\n[Etape de mission] = Revue semestrielle des KRI et de leurs seuils\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modele simple\n[Etape précédente] = Reporting mensuel des indicateurs clés de risque (KRI)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Propose d'ajuster les seuils ou de supprimer les indicateurs qui ne déclenchent jamais d'alerte (n° 53)\n[Modele] : KRI, Seuil actuel, Nb d'alertes sur 6 mois, Pertinence, Seuil proposé, Décision\n[Document etape sequentiel] = Reporting mensuel des KRI\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Historique des KRI sur 6 mois\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 12.2 Mesure de la performance\n[Documents [Contexte data]] = Historique des KRI sur 6 mois, Incidents survenus, Seuils en vigueur, Cadre d'appétence, Cadre d'appétence au risque, Base des KRI et seuils, Reporting du comité des risques"
        },
        {
          "id": "suivi-trimestriel-de-l-appetence-au-risque",
          "label": "Suivi trimestriel de l'appétence au risque",
          "norme": "8.1 Relation avec le Conseil",
          "styleKind": "design",
          "command": "[Commande no] = 15\n[Logiciel] = E-risk management\n[Phase] = 3. Pilotage des risques\n[Etape de mission] = Suivi trimestriel de l'appétence au risque\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Revue semestrielle des KRI et de leurs seuils\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Rapprochement des indicateurs avec les limites déjà fixées par le conseil (n° 42)\n[Modele] : Risque, Limite du conseil, Niveau constaté, Écart, Décision\n[Document etape sequentiel] = Cadre d'appétence au risque, KRI\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Déclaration d'appétence\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 8.1 Relation avec le Conseil\n[Documents [Contexte data]] = Déclaration d'appétence, Limites fixées par le conseil, KRI du trimestre, PV du conseil d'administration, Cadre d'appétence au risque, Base des KRI et seuils, Reporting du comité des risques"
        },
        {
          "id": "rapport-mensuel-de-suivi-des-limites-de-credit-et-de-concentration",
          "label": "Rapport mensuel de suivi des limites de crédit et de concentration",
          "norme": "11.3 Communication des résultats",
          "styleKind": "design",
          "command": "[Commande no] = 16\n[Logiciel] = E-risk management\n[Phase] = 3. Pilotage des risques\n[Etape de mission] = Rapport mensuel de suivi des limites de crédit et de concentration\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Suivi trimestriel de l'appétence au risque\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Production DRM à partir du portefeuille (n° 24)\n[Modele] : Contrepartie, Limite autorisée, Encours, Taux d'utilisation, Dépassement, Action\n[Document etape sequentiel] = État du portefeuille de crédit\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de État des engagements\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 11.3 Communication des résultats\n[Documents [Contexte data]] = État des engagements, Limites internes et réglementaires, Fonds propres effectifs, Registre des dépassements, Cadre d'appétence au risque, Base des KRI et seuils, Reporting du comité des risques"
        },
        {
          "id": "rapport-trimestriel-du-portefeuille-de-credit-migrations-concentration",
          "label": "Rapport trimestriel du portefeuille de crédit (migrations, concentration)",
          "norme": "11.3 Communication des résultats",
          "styleKind": "document",
          "command": "[Commande no] = 17\n[Logiciel] = E-risk management\n[Phase] = 3. Pilotage des risques\n[Etape de mission] = Rapport trimestriel du portefeuille de crédit (migrations, concentration)\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Rapport mensuel de suivi des limites de crédit et de concentration\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Analyse de la qualité du portefeuille et des notations (n° 40)\n[Modele] : Chapitre, Qualité du portefeuille, Migrations de notation, Concentration, Commentaire\n[Document etape sequentiel] = Portefeuille de crédit, Notations\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de État des engagements\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 11.3 Communication des résultats\n[Documents [Contexte data]] = État des engagements, Notations internes, Balance âgée des impayés, Rapport trimestriel précédent, Cadre d'appétence au risque, Base des KRI et seuils, Reporting du comité des risques"
        },
        {
          "id": "programme-annuel-de-stress-tests",
          "label": "Programme annuel de stress tests",
          "norme": "9.4 Plan d'audit interne",
          "styleKind": "design",
          "command": "[Commande no] = 18\n[Logiciel] = E-risk management\n[Phase] = 3. Pilotage des risques\n[Etape de mission] = Programme annuel de stress tests\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Rapport trimestriel du portefeuille de crédit (migrations, concentration)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Définit scénarios et calendrier (n° 67)\n[Modele] : Scénario, Facteur de risque, Hypothèse de choc, Périmètre, Fréquence, Responsable\n[Document etape sequentiel] = Cartographie des risques, Cadre d'appétence\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Scénarios réglementaires\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 9.4 Plan d'audit interne\n[Documents [Contexte data]] = Scénarios réglementaires, Hypothèses macroéconomiques, Résultats des stress tests N-1, Exigences du régulateur, Cadre d'appétence au risque, Base des KRI et seuils, Reporting du comité des risques"
        },
        {
          "id": "rapport-trimestriel-de-sensibilite-et-de-stress-tests-simplifies",
          "label": "Rapport trimestriel de sensibilité et de stress tests simplifiés",
          "norme": "11.3 Communication des résultats",
          "styleKind": "document",
          "command": "[Commande no] = 19\n[Logiciel] = E-risk management\n[Phase] = 3. Pilotage des risques\n[Etape de mission] = Rapport trimestriel de sensibilité et de stress tests simplifiés\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Programme annuel de stress tests\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Application des scénarios validés (n° 39)\n[Modele] : Scénario, Variable choquée, Impact estimé, Seuil d'appétence, Conclusion\n[Document etape sequentiel] = Programme annuel de stress tests\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Scénarios validés\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 11.3 Communication des résultats\n[Documents [Contexte data]] = Scénarios validés, Données du portefeuille, Fonds propres et liquidité, Résultats du trimestre précédent, Cadre d'appétence au risque, Base des KRI et seuils, Reporting du comité des risques"
        }
      ]
    },
    {
      "id": "4-incidents-fraude-et-crise",
      "label": "4. Incidents, fraude et crise",
      "etapes": [
        {
          "id": "rapport-mensuel-des-incidents-et-pertes-operationnelles",
          "label": "Rapport mensuel des incidents et pertes opérationnelles",
          "norme": "11.3 Communication des résultats",
          "styleKind": "design",
          "command": "[Commande no] = 20\n[Logiciel] = E-risk management\n[Phase] = 4. Incidents, fraude et crise\n[Etape de mission] = Rapport mensuel des incidents et pertes opérationnelles\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Rapport trimestriel de sensibilité et de stress tests simplifiés\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Analyse par catégorie Bâle et causes racines, à partir de la base d'incidents (n° 22)\n[Modele] : Catégorie Bâle, Nb d'incidents, Montant de perte, Cause racine, Action corrective\n[Document etape sequentiel] = Base des incidents\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Base des incidents du mois\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 11.3 Communication des résultats\n[Documents [Contexte data]] = Base des incidents du mois, Déclarations d'incidents, Pertes comptabilisées, Rapport du mois précédent, Base des incidents et pertes, Cartographie des risques, Registre des fraudes déclarées"
        },
        {
          "id": "rapport-d-analyse-d-un-incident-majeur-post-mortem",
          "label": "Rapport d'analyse d'un incident majeur (post-mortem)",
          "norme": "14.2 Analyses et constats potentiels de la mission",
          "styleKind": "document",
          "command": "[Commande no] = 21\n[Logiciel] = E-risk management\n[Phase] = 4. Incidents, fraude et crise\n[Etape de mission] = Rapport d'analyse d'un incident majeur (post-mortem)\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Rapport mensuel des incidents et pertes opérationnelles\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Cause racine centrée sur le processus, actions correctives (n° 94)\n[Modele] : Chapitre, Chronologie, Cause racine, Conséquence, Action corrective\n[Document etape sequentiel] = Fiche d'incident, Chronologie\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Fiche de déclaration\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.2 Analyses et constats potentiels de la mission\n[Documents [Contexte data]] = Fiche de déclaration, Chronologie des faits, Journaux système, Comptes rendus de crise, Base des incidents et pertes, Cartographie des risques, Registre des fraudes déclarées"
        },
        {
          "id": "bilan-annuel-de-la-collecte-des-pertes",
          "label": "Bilan annuel de la collecte des pertes",
          "norme": "12.2 Mesure de la performance",
          "styleKind": "design",
          "command": "[Commande no] = 22\n[Logiciel] = E-risk management\n[Phase] = 4. Incidents, fraude et crise\n[Etape de mission] = Bilan annuel de la collecte des pertes\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Rapport d'analyse d'un incident majeur (post-mortem)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Confronte les pertes réelles à la cartographie pour la recalibrer (n° 75)\n[Modele] : Catégorie, Perte réelle, Perte cartographiée, Écart, Action de recalibrage\n[Document etape sequentiel] = Base des pertes, Cartographie des risques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Base des pertes N\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 12.2 Mesure de la performance\n[Documents [Contexte data]] = Base des pertes N, Cartographie des risques, Pertes comptabilisées au Grand-Livre, Bilan N-1, Base des incidents et pertes, Registre des fraudes déclarées"
        },
        {
          "id": "flash-hebdomadaire-sur-la-fraude",
          "label": "Flash hebdomadaire sur la fraude",
          "norme": "11.2 Communication efficace",
          "styleKind": "document",
          "command": "[Commande no] = 23\n[Logiciel] = E-risk management\n[Phase] = 4. Incidents, fraude et crise\n[Etape de mission] = Flash hebdomadaire sur la fraude\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Bilan annuel de la collecte des pertes\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Nouveaux modes opératoires, sans données personnelles (n° 18)\n[Modele] : Rubrique, Mode opératoire, Signaux d'alerte, Contrôle de détection, Consigne\n[Document etape sequentiel] = Registre des fraudes\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Alertes de la semaine\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 10\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 11.2 Communication efficace\n[Documents [Contexte data]] = Alertes de la semaine, Registre des fraudes, Veille sur les modes opératoires, Consignes de sécurité, Base des incidents et pertes, Cartographie des risques, Registre des fraudes déclarées"
        },
        {
          "id": "rapport-mensuel-de-suivi-de-la-fraude",
          "label": "Rapport mensuel de suivi de la fraude",
          "norme": "11.3 Communication des résultats",
          "styleKind": "design",
          "command": "[Commande no] = 24\n[Logiciel] = E-risk management\n[Phase] = 4. Incidents, fraude et crise\n[Etape de mission] = Rapport mensuel de suivi de la fraude\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Flash hebdomadaire sur la fraude\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Cas, pertes, recouvrements et ajustement des contrôles (n° 35)\n[Modele] : Cas, Type de fraude, Montant, Recouvrement, Contrôle ajusté, Statut\n[Document etape sequentiel] = Registre des fraudes\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Registre des fraudes\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 11.3 Communication des résultats\n[Documents [Contexte data]] = Registre des fraudes, Enquêtes en cours, Recouvrements, Contrôles de détection, Base des incidents et pertes, Cartographie des risques, Registre des fraudes déclarées"
        },
        {
          "id": "fiche-d-alerte-et-d-escalade-de-risque-majeur",
          "label": "Fiche d'alerte et d'escalade de risque majeur",
          "norme": "11.5 Communication relative à l'acceptation des risques",
          "styleKind": "document",
          "command": "[Commande no] = 25\n[Logiciel] = E-risk management\n[Phase] = 4. Incidents, fraude et crise\n[Etape de mission] = Fiche d'alerte et d'escalade de risque majeur\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Rapport mensuel de suivi de la fraude\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Gabarit d'alerte rouge rempli à partir des faits détectés (n° 11)\n[Modele] : Rubrique, Faits détectés, Niveau d'alerte, Destinataire, Action immédiate\n[Document etape sequentiel] = Faits détectés, Seuils de gravité\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Faits détectés\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 11.5 Communication relative à l'acceptation des risques\n[Documents [Contexte data]] = Faits détectés, Seuils de gravité, Procédure d'escalade, Annuaire de crise, Base des incidents et pertes, Cartographie des risques, Registre des fraudes déclarées"
        },
        {
          "id": "rapport-de-gestion-de-crise-et-retour-d-experience",
          "label": "Rapport de gestion de crise et retour d'expérience",
          "norme": "14.2 Analyses et constats potentiels de la mission",
          "styleKind": "document",
          "command": "[Commande no] = 26\n[Logiciel] = E-risk management\n[Phase] = 4. Incidents, fraude et crise\n[Etape de mission] = Rapport de gestion de crise et retour d'expérience\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Fiche d'alerte et d'escalade de risque majeur\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Rédigé après l'événement, centré sur les causes (n° 93)\n[Modele] : Chapitre, Déroulé de la crise, Décisions prises, Causes, Enseignements\n[Document etape sequentiel] = Journal de crise, Plan de crise\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Journal de la cellule de crise\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.2 Analyses et constats potentiels de la mission\n[Documents [Contexte data]] = Journal de la cellule de crise, Plan de gestion de crise, Communications émises, Incidents associés, Base des incidents et pertes, Cartographie des risques, Registre des fraudes déclarées"
        }
      ]
    },
    {
      "id": "5-controle-permanent-et-controle-interne",
      "label": "5. Contrôle permanent et contrôle interne",
      "etapes": [
        {
          "id": "fiches-de-controle-de-premier-niveau-et-check-lists-de-cloture",
          "label": "Fiches de contrôle de premier niveau et check-lists de clôture",
          "norme": "9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle",
          "styleKind": "simple",
          "command": "[Commande no] = 27\n[Logiciel] = E-risk management\n[Phase] = 5. Contrôle permanent et contrôle interne\n[Etape de mission] = Fiches de contrôle de premier niveau et check-lists de clôture\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modele simple\n[Etape précédente] = Rapport de gestion de crise et retour d'expérience\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Générées à partir du référentiel de contrôle interne, prêtes à être renseignées par les opérationnels (n° 6, 12)\n[Modele] : Processus, Contrôle, Fréquence, Exécutant, Preuve attendue, Statut\n[Document etape sequentiel] = Référentiel de contrôle interne\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Référentiel de contrôle interne\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 35\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle\n[Documents [Contexte data]] = Référentiel de contrôle interne, Procédures de clôture, Calendrier de clôture, Fiches de poste, Matrice de surveillance permanente, Résultats des contrôles de 1er et 2e niveaux"
        },
        {
          "id": "rapport-mensuel-du-controle-permanent",
          "label": "Rapport mensuel du contrôle permanent",
          "norme": "11.3 Communication des résultats",
          "styleKind": "design",
          "command": "[Commande no] = 28\n[Logiciel] = E-risk management\n[Phase] = 5. Contrôle permanent et contrôle interne\n[Etape de mission] = Rapport mensuel du contrôle permanent\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Fiches de contrôle de premier niveau et check-lists de clôture\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Taux de réalisation et de conformité des contrôles de 1er et 2e niveaux (n° 21)\n[Modele] : Contrôle, Niveau, Taux de réalisation, Taux de conformité, Anomalies, Action\n[Document etape sequentiel] = Résultats des contrôles\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Résultats des contrôles du mois\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 11.3 Communication des résultats\n[Documents [Contexte data]] = Résultats des contrôles du mois, Matrice de surveillance permanente, Anomalies ouvertes, Rapport du mois précédent, Référentiel de contrôle interne, Résultats des contrôles de 1er et 2e niveaux"
        },
        {
          "id": "auto-evaluation-semestrielle-du-dispositif-de-controle-interne",
          "label": "Auto-évaluation semestrielle du dispositif de contrôle interne",
          "norme": "9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle",
          "styleKind": "design",
          "command": "[Commande no] = 29\n[Logiciel] = E-risk management\n[Phase] = 5. Contrôle permanent et contrôle interne\n[Etape de mission] = Auto-évaluation semestrielle du dispositif de contrôle interne\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Rapport mensuel du contrôle permanent\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Questionnaire par unité, consolidation et mesure de maturité (n° 55)\n[Modele] : Unité, Domaine de contrôle, Auto-évaluation, Maturité, Écart à la cible\n[Document etape sequentiel] = Référentiel de contrôle interne\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Questionnaires retournés\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle\n[Documents [Contexte data]] = Questionnaires retournés, Référentiel de contrôle interne, Échelle de maturité, Résultats N-1, Matrice de surveillance permanente, Résultats des contrôles de 1er et 2e niveaux"
        },
        {
          "id": "rapport-trimestriel-du-controle-interne-au-comite-d-audit",
          "label": "Rapport trimestriel du contrôle interne au comité d'audit",
          "norme": "11.3 Communication des résultats",
          "styleKind": "document",
          "command": "[Commande no] = 30\n[Logiciel] = E-risk management\n[Phase] = 5. Contrôle permanent et contrôle interne\n[Etape de mission] = Rapport trimestriel du contrôle interne au comité d'audit\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Auto-évaluation semestrielle du dispositif de contrôle interne\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Faiblesses significatives et efficacité du dispositif (n° 44)\n[Modele] : Chapitre, Faiblesse significative, Efficacité du dispositif, Plan d'action, Décision attendue\n[Document etape sequentiel] = Rapport du contrôle permanent\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Rapports mensuels du trimestre\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 11.3 Communication des résultats\n[Documents [Contexte data]] = Rapports mensuels du trimestre, Rapports d'audit, Suivi des recommandations, PV du comité d'audit, Référentiel de contrôle interne, Matrice de surveillance permanente, Résultats des contrôles de 1er et 2e niveaux"
        },
        {
          "id": "rapport-annuel-sur-le-controle-interne",
          "label": "Rapport annuel sur le contrôle interne",
          "norme": "11.3 Communication des résultats",
          "styleKind": "document",
          "command": "[Commande no] = 31\n[Logiciel] = E-risk management\n[Phase] = 5. Contrôle permanent et contrôle interne\n[Etape de mission] = Rapport annuel sur le contrôle interne\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Rapport trimestriel du contrôle interne au comité d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Reprend les travaux de contrôle permanent et d'audit (n° 61)\n[Modele] : Chapitre, Environnement de contrôle, Travaux réalisés, Faiblesses, Perspectives\n[Document etape sequentiel] = Rapports trimestriels de contrôle interne\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Rapports trimestriels\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 11.3 Communication des résultats\n[Documents [Contexte data]] = Rapports trimestriels, Rapports d'audit annuels, Auto-évaluations, Exigences du régulateur, Référentiel de contrôle interne, Matrice de surveillance permanente, Résultats des contrôles de 1er et 2e niveaux"
        }
      ]
    },
    {
      "id": "6-plans-d-action-et-recommandations",
      "label": "6. Plans d'action et recommandations",
      "etapes": [
        {
          "id": "fiche-de-recommandation-et-plan-d-action-correctif",
          "label": "Fiche de recommandation et plan d'action correctif",
          "norme": "14.4 Recommandations et plans d'action",
          "styleKind": "simple",
          "command": "[Commande no] = 32\n[Logiciel] = E-risk management\n[Phase] = 6. Plans d'action et recommandations\n[Etape de mission] = Fiche de recommandation et plan d'action correctif\n[Nature de [Etape de mission]] = [Recos]\n[Style de [Etape de mission]] = Recos\n[Etape précédente] = Rapport annuel sur le contrôle interne\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Responsable, échéance et preuve attendue pour chaque action (n° 99)\n[Modele] : Recommandation, Action, Responsable, Échéance, Preuve attendue, Statut\n[Document etape sequentiel] = Constats, FRAP\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Constats d'audit\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.4 Recommandations et plans d'action\n[Documents [Contexte data]] = Constats d'audit, FRAP, Cartographie des risques, Organigramme, Rapports d'audit et d'inspection, Fichier de suivi des recommandations"
        },
        {
          "id": "suivi-hebdomadaire-des-plans-d-action-critiques",
          "label": "Suivi hebdomadaire des plans d'action critiques",
          "norme": "15.2 Confirmation de la mise en œuvre des recommandations ou plans d'action",
          "styleKind": "simple",
          "command": "[Commande no] = 33\n[Logiciel] = E-risk management\n[Phase] = 6. Plans d'action et recommandations\n[Etape de mission] = Suivi hebdomadaire des plans d'action critiques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modele simple\n[Etape précédente] = Fiche de recommandation et plan d'action correctif\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Relance des actions à échéance proche ou dépassée (n° 14)\n[Modele] : Action, Responsable, Échéance, Jours de retard, Relance, Statut\n[Document etape sequentiel] = Plans d'action critiques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Plans d'action critiques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 15.2 Confirmation de la mise en œuvre des recommandations ou plans d'action\n[Documents [Contexte data]] = Plans d'action critiques, Historique des relances, Preuves reçues, Calendrier des comités, Rapports d'audit et d'inspection, Fichier de suivi des recommandations, Cartographie des risques"
        },
        {
          "id": "suivi-mensuel-des-recommandations-d-audit-et-d-inspection",
          "label": "Suivi mensuel des recommandations d'audit et d'inspection",
          "norme": "15.2 Confirmation de la mise en œuvre des recommandations ou plans d'action",
          "styleKind": "simple",
          "command": "[Commande no] = 34\n[Logiciel] = E-risk management\n[Phase] = 6. Plans d'action et recommandations\n[Etape de mission] = Suivi mensuel des recommandations d'audit et d'inspection\n[Nature de [Etape de mission]] = [Recos]\n[Style de [Etape de mission]] = Recos\n[Etape précédente] = Suivi hebdomadaire des plans d'action critiques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Tableau consolidé avec clôture sur preuve (n° 30)\n[Modele] : Recommandation, Source, Action, Responsable, Preuve, Statut de clôture\n[Document etape sequentiel] = Rapports d'audit et d'inspection\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Rapports d'audit\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 35\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 15.2 Confirmation de la mise en œuvre des recommandations ou plans d'action\n[Documents [Contexte data]] = Rapports d'audit, Rapports d'inspection, Fichier de suivi, Preuves de mise en œuvre, Rapports d'audit et d'inspection, Fichier de suivi des recommandations, Cartographie des risques"
        },
        {
          "id": "rapport-trimestriel-d-avancement-du-plan-de-remediation",
          "label": "Rapport trimestriel d'avancement du plan de remédiation",
          "norme": "11.3 Communication des résultats",
          "styleKind": "document",
          "command": "[Commande no] = 35\n[Logiciel] = E-risk management\n[Phase] = 6. Plans d'action et recommandations\n[Etape de mission] = Rapport trimestriel d'avancement du plan de remédiation\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Suivi mensuel des recommandations d'audit et d'inspection\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Actions retardées, reportées avec justification et clôturées (n° 50)\n[Modele] : Chapitre, Actions clôturées, Actions retardées, Reports justifiés, Risque résiduel\n[Document etape sequentiel] = Suivi des recommandations\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Fichier de suivi\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 11.3 Communication des résultats\n[Documents [Contexte data]] = Fichier de suivi, Justificatifs de reports, Preuves de clôture, Rapport du trimestre précédent, Rapports d'audit et d'inspection, Fichier de suivi des recommandations, Cartographie des risques"
        },
        {
          "id": "plan-annuel-de-gestion-des-risques-feuille-de-route",
          "label": "Plan annuel de gestion des risques (feuille de route)",
          "norme": "9.4 Plan d'audit interne",
          "styleKind": "design",
          "command": "[Commande no] = 36\n[Logiciel] = E-risk management\n[Phase] = 6. Plans d'action et recommandations\n[Etape de mission] = Plan annuel de gestion des risques (feuille de route)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Rapport trimestriel d'avancement du plan de remédiation\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Chaque action reliée à un risque cartographié (n° 59)\n[Modele] : Risque cartographié, Action, Responsable, Échéance, Budget, Indicateur de suivi\n[Document etape sequentiel] = Cartographie des risques, Plan d'action\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cartographie des risques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 9.4 Plan d'audit interne\n[Documents [Contexte data]] = Cartographie des risques, Plan stratégique, Budget de la fonction risque, Actions N-1 non clôturées, Rapports d'audit et d'inspection, Fichier de suivi des recommandations"
        }
      ]
    },
    {
      "id": "7-continuite-d-activite",
      "label": "7. Continuité d'activité",
      "etapes": [
        {
          "id": "analyse-d-impact-sur-l-activite-bia",
          "label": "Analyse d'impact sur l'activité (BIA)",
          "norme": "13.2 Évaluation des risques dans le cadre de la mission",
          "styleKind": "design",
          "command": "[Commande no] = 37\n[Logiciel] = E-risk management\n[Phase] = 7. Continuité d'activité\n[Etape de mission] = Analyse d'impact sur l'activité (BIA)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Plan annuel de gestion des risques (feuille de route)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Synthèse des ateliers : durée maximale d'interruption, perte de données admissible (n° 64)\n[Modele] : Activité critique, Durée maximale d'interruption, Perte de données admissible, Dépendances, Impact\n[Document etape sequentiel] = Cartographie des processus\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cartographie des processus\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 13.2 Évaluation des risques dans le cadre de la mission\n[Documents [Contexte data]] = Cartographie des processus, Comptes rendus d'ateliers BIA, Inventaire des applications, Contrats critiques, Plan de continuité d'activité, Analyse d'impact sur l'activité, Registre des incidents majeurs"
        },
        {
          "id": "rapport-mensuel-du-plan-de-continuite",
          "label": "Rapport mensuel du plan de continuité",
          "norme": "11.3 Communication des résultats",
          "styleKind": "design",
          "command": "[Commande no] = 38\n[Logiciel] = E-risk management\n[Phase] = 7. Continuité d'activité\n[Etape de mission] = Rapport mensuel du plan de continuité\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Analyse d'impact sur l'activité (BIA)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Tests, incidents et indisponibilités ; plan correctif daté si test non concluant (n° 33)\n[Modele] : Test, Date, Résultat, Indisponibilité, Plan correctif, Échéance\n[Document etape sequentiel] = Plan de continuité d'activité\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Résultats des tests du mois\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 11.3 Communication des résultats\n[Documents [Contexte data]] = Résultats des tests du mois, Incidents d'indisponibilité, Plan de continuité, Plans correctifs ouverts, Plan de continuité d'activité, Analyse d'impact sur l'activité, Registre des incidents majeurs"
        },
        {
          "id": "rapport-trimestriel-des-tests-du-pca-et-du-plan-de-reprise-informatique",
          "label": "Rapport trimestriel des tests du PCA et du plan de reprise informatique",
          "norme": "11.3 Communication des résultats",
          "styleKind": "design",
          "command": "[Commande no] = 39\n[Logiciel] = E-risk management\n[Phase] = 7. Continuité d'activité\n[Etape de mission] = Rapport trimestriel des tests du PCA et du plan de reprise informatique\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Rapport mensuel du plan de continuité\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Compare le temps de reprise réel au temps cible (n° 48)\n[Modele] : Scénario testé, Temps de reprise cible, Temps de reprise réel, Écart, Conclusion\n[Document etape sequentiel] = Rapports de tests PCA\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Rapports de tests PCA\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 11.3 Communication des résultats\n[Documents [Contexte data]] = Rapports de tests PCA, Plan de reprise informatique, Objectifs RTO et RPO, Journaux de bascule, Plan de continuité d'activité, Analyse d'impact sur l'activité, Registre des incidents majeurs"
        }
      ]
    },
    {
      "id": "8-reporting-et-gouvernance",
      "label": "8. Reporting et gouvernance",
      "etapes": [
        {
          "id": "compte-rendu-du-point-hebdomadaire-sur-les-risques-operationnels",
          "label": "Compte rendu du point hebdomadaire sur les risques opérationnels",
          "norme": "11.2 Communication efficace",
          "styleKind": "simple",
          "command": "[Commande no] = 40\n[Logiciel] = E-risk management\n[Phase] = 8. Reporting et gouvernance\n[Etape de mission] = Compte rendu du point hebdomadaire sur les risques opérationnels\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modele simple\n[Etape précédente] = Rapport trimestriel des tests du PCA et du plan de reprise informatique\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Court et factuel : décisions, responsables, échéances (n° 13)\n[Modele] : Point, Décision, Responsable, Échéance\n[Document etape sequentiel] = Ordre du jour du point\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Ordre du jour\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 4\n[Norme cripp] = Norme 11.2 Communication efficace\n[Documents [Contexte data]] = Ordre du jour, Alertes de la semaine, Actions en cours, Compte rendu précédent, Tableau de bord des risques, PV des comités, Cartographie des risques"
        },
        {
          "id": "tableau-de-bord-mensuel-des-risques",
          "label": "Tableau de bord mensuel des risques",
          "norme": "11.3 Communication des résultats",
          "styleKind": "design",
          "command": "[Commande no] = 41\n[Logiciel] = E-risk management\n[Phase] = 8. Reporting et gouvernance\n[Etape de mission] = Tableau de bord mensuel des risques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Compte rendu du point hebdomadaire sur les risques opérationnels\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Alertes rouges d'abord, puis tendances (n° 19)\n[Modele] : Domaine, Indicateur, Valeur, Seuil, Statut d'alerte, Tendance\n[Document etape sequentiel] = KRI, Incidents\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de KRI du mois\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 11.3 Communication des résultats\n[Documents [Contexte data]] = KRI du mois, Incidents du mois, Plans d'action critiques, Tableau de bord précédent, Tableau de bord des risques, PV des comités, Cartographie des risques"
        },
        {
          "id": "compte-rendu-du-comite-operationnel-mensuel-des-risques",
          "label": "Compte rendu du comité opérationnel mensuel des risques",
          "norme": "11.3 Communication des résultats",
          "styleKind": "document",
          "command": "[Commande no] = 42\n[Logiciel] = E-risk management\n[Phase] = 8. Reporting et gouvernance\n[Etape de mission] = Compte rendu du comité opérationnel mensuel des risques\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Tableau de bord mensuel des risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Liste décisions, responsables et échéances (n° 27)\n[Modele] : Chapitre, Sujet traité, Décision, Responsable, Échéance\n[Document etape sequentiel] = Ordre du jour, Tableau de bord\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Ordre du jour du comité\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 11.3 Communication des résultats\n[Documents [Contexte data]] = Ordre du jour du comité, Tableau de bord mensuel, Présentations des directions, Compte rendu précédent, Tableau de bord des risques, PV des comités, Cartographie des risques"
        },
        {
          "id": "rapport-trimestriel-au-comite-des-risques",
          "label": "Rapport trimestriel au comité des risques",
          "norme": "11.3 Communication des résultats",
          "styleKind": "document",
          "command": "[Commande no] = 43\n[Logiciel] = E-risk management\n[Phase] = 8. Reporting et gouvernance\n[Etape de mission] = Rapport trimestriel au comité des risques\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Compte rendu du comité opérationnel mensuel des risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Écarts, causes et recommandations, à envoyer 5 jours avant le comité (n° 37)\n[Modele] : Chapitre, Écart à l'appétence, Cause, Recommandation, Décision attendue\n[Document etape sequentiel] = Tableaux de bord mensuels\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Tableaux de bord du trimestre\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 11.3 Communication des résultats\n[Documents [Contexte data]] = Tableaux de bord du trimestre, Rapports d'incidents, Suivi des plans d'action, Cadre d'appétence, Tableau de bord des risques, PV des comités, Cartographie des risques"
        },
        {
          "id": "rapport-semestriel-de-synthese-des-risques-au-conseil",
          "label": "Rapport semestriel de synthèse des risques au conseil",
          "norme": "8.1 Relation avec le Conseil",
          "styleKind": "document",
          "command": "[Commande no] = 44\n[Logiciel] = E-risk management\n[Phase] = 8. Reporting et gouvernance\n[Etape de mission] = Rapport semestriel de synthèse des risques au conseil\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Rapport trimestriel au comité des risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Écarts à l'appétence et décisions attendues (n° 51)\n[Modele] : Chapitre, Profil de risque, Écart à l'appétence, Faits marquants, Décision attendue\n[Document etape sequentiel] = Rapports trimestriels au comité des risques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Rapports trimestriels\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 8.1 Relation avec le Conseil\n[Documents [Contexte data]] = Rapports trimestriels, Déclaration d'appétence, PV du conseil précédent, Exigences réglementaires, Tableau de bord des risques, PV des comités, Cartographie des risques"
        },
        {
          "id": "rapport-annuel-de-gestion-des-risques",
          "label": "Rapport annuel de gestion des risques",
          "norme": "11.3 Communication des résultats",
          "styleKind": "document",
          "command": "[Commande no] = 45\n[Logiciel] = E-risk management\n[Phase] = 8. Reporting et gouvernance\n[Etape de mission] = Rapport annuel de gestion des risques\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Rapport semestriel de synthèse des risques au conseil\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Bilan de l'année : profil de risque, incidents, actions, perspectives (n° 60)\n[Modele] : Chapitre, Profil de risque, Incidents de l'année, Actions menées, Perspectives\n[Document etape sequentiel] = Rapports semestriels, Bilan des pertes\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Rapports semestriels\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 11.3 Communication des résultats\n[Documents [Contexte data]] = Rapports semestriels, Bilan des pertes, Plan de gestion des risques, Cartographie N, Tableau de bord des risques, PV des comités, Cartographie des risques"
        },
        {
          "id": "plan-annuel-de-formation-et-de-sensibilisation-aux-risques",
          "label": "Plan annuel de formation et de sensibilisation aux risques",
          "norme": "3.2 Formation professionnelle continue",
          "styleKind": "design",
          "command": "[Commande no] = 46\n[Logiciel] = E-risk management\n[Phase] = 8. Reporting et gouvernance\n[Etape de mission] = Plan annuel de formation et de sensibilisation aux risques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Rapport annuel de gestion des risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Cible les nouveaux arrivants et les fonctions sensibles (n° 69)\n[Modele] : Public cible, Thème, Format, Fréquence, Responsable, Indicateur de réussite\n[Document etape sequentiel] = Cartographie des risques, Plan de formation\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cartographie des risques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 3.2 Formation professionnelle continue\n[Documents [Contexte data]] = Cartographie des risques, Incidents de l'année, Plan de formation de l'entité, Liste des fonctions sensibles, Tableau de bord des risques, PV des comités"
        }
      ]
    },
    {
      "id": "9-cadre-et-parametrage-du-dispositif",
      "label": "9. Cadre et paramétrage du dispositif",
      "etapes": [
        {
          "id": "echelle-de-cotation-et-matrice-de-criticite",
          "label": "Échelle de cotation et matrice de criticité",
          "norme": "13.4 Critères d'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 47\n[Logiciel] = E-risk management\n[Phase] = 9. Cadre et paramétrage du dispositif\n[Etape de mission] = Échelle de cotation et matrice de criticité\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Plan annuel de formation et de sensibilisation aux risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Prérequis de toutes les cotations : niveaux de probabilité, d'impact et de criticité (n° 58)\n[Modele] : Niveau, Libellé, Critère de probabilité, Critère d'impact, Seuil de criticité\n[Document etape sequentiel] = Politique de gestion des risques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Politique de gestion des risques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 13.4 Critères d'évaluation\n[Documents [Contexte data]] = Politique de gestion des risques, Cadre d'appétence, Échelles existantes, Référentiels de risque, Charte de la fonction risque, Manuels de procédures"
        },
        {
          "id": "taxonomie-et-dictionnaire-des-risques",
          "label": "Taxonomie et dictionnaire des risques",
          "norme": "9.3 Méthodologies",
          "styleKind": "design",
          "command": "[Commande no] = 48\n[Logiciel] = E-risk management\n[Phase] = 9. Cadre et paramétrage du dispositif\n[Etape de mission] = Taxonomie et dictionnaire des risques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Échelle de cotation et matrice de criticité\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Familles, natures et sources communes à la cartographie et à la base d'incidents (n° 22)\n[Modele] : Famille de risque, Nature, Source, Définition, Catégorie Bâle\n[Document etape sequentiel] = Cartographie des risques, Base des incidents\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cartographie des risques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 40\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 9.3 Méthodologies\n[Documents [Contexte data]] = Cartographie des risques, Base des incidents, Catégories Bâle, Référentiels sectoriels, Politique de gestion des risques, Charte de la fonction risque, Manuels de procédures"
        },
        {
          "id": "matrice-des-proprietaires-de-risque-raci",
          "label": "Matrice des propriétaires de risque (RACI)",
          "norme": "9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle",
          "styleKind": "design",
          "command": "[Commande no] = 49\n[Logiciel] = E-risk management\n[Phase] = 9. Cadre et paramétrage du dispositif\n[Etape de mission] = Matrice des propriétaires de risque (RACI)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Taxonomie et dictionnaire des risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Désigne qui est propriétaire de chaque risque, point clé de lecture de la charte (n° 56)\n[Modele] : Risque, Propriétaire, Responsable du contrôle, Consulté, Informé\n[Document etape sequentiel] = Cartographie des risques, Organigramme\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cartographie des risques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 35\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle\n[Documents [Contexte data]] = Cartographie des risques, Organigramme, Charte de la fonction risque, Fiches de poste, Politique de gestion des risques, Manuels de procédures"
        },
        {
          "id": "cartographie-des-lignes-de-defense",
          "label": "Cartographie des lignes de défense",
          "norme": "9.5 Coordination et utilisation d'autres travaux",
          "styleKind": "design",
          "command": "[Commande no] = 50\n[Logiciel] = E-risk management\n[Phase] = 9. Cadre et paramétrage du dispositif\n[Etape de mission] = Cartographie des lignes de défense\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Matrice des propriétaires de risque (RACI)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Répartit chaque risque et contrôle entre 1re, 2e et 3e lignes\n[Modele] : Risque, Contrôle, 1re ligne, 2e ligne, 3e ligne\n[Document etape sequentiel] = Cartographie des risques, Référentiel de contrôle interne\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cartographie des risques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 35\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 9.5 Coordination et utilisation d'autres travaux\n[Documents [Contexte data]] = Cartographie des risques, Référentiel de contrôle interne, Organigramme, Charte d'audit interne, Politique de gestion des risques, Charte de la fonction risque, Manuels de procédures"
        },
        {
          "id": "cartographie-des-processus-et-des-acteurs",
          "label": "Cartographie des processus et des acteurs",
          "norme": "9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle",
          "styleKind": "design",
          "command": "[Commande no] = 51\n[Logiciel] = E-risk management\n[Phase] = 9. Cadre et paramétrage du dispositif\n[Etape de mission] = Cartographie des processus et des acteurs\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Cartographie des lignes de défense\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Cycle, processus, sous-processus et opérations, extraits des manuels de procédures (n° 70)\n[Modele] : Cycle, Processus, Sous processus, Opération, Acteur, Document\n[Document etape sequentiel] = Manuels de procédures\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Manuels de procédures\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 40\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle\n[Documents [Contexte data]] = Manuels de procédures, Organigramme, Fiches de poste, Flowcharts existants, Politique de gestion des risques, Charte de la fonction risque"
        },
        {
          "id": "guide-d-utilisation-de-la-cartographie-pour-les-metiers",
          "label": "Guide d'utilisation de la cartographie pour les métiers",
          "norme": "11.2 Communication efficace",
          "styleKind": "document",
          "command": "[Commande no] = 52\n[Logiciel] = E-risk management\n[Phase] = 9. Cadre et paramétrage du dispositif\n[Etape de mission] = Guide d'utilisation de la cartographie pour les métiers\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Cartographie des processus et des acteurs\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Mode d'emploi de la cotation et de l'auto-évaluation (n° 43)\n[Modele] : Chapitre, Principe, Mode d'emploi, Exemple, Contact\n[Document etape sequentiel] = Échelle de cotation, Cartographie des risques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Échelle de cotation\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 11.2 Communication efficace\n[Documents [Contexte data]] = Échelle de cotation, Cartographie des risques, Questionnaire RCSA, Politique de gestion des risques, Charte de la fonction risque, Manuels de procédures"
        }
      ]
    },
    {
      "id": "10-cartographies-thematiques",
      "label": "10. Cartographies thématiques",
      "etapes": [
        {
          "id": "cartographie-des-risques-de-fraude",
          "label": "Cartographie des risques de fraude",
          "norme": "13.2 Évaluation des risques dans le cadre de la mission",
          "styleKind": "design",
          "command": "[Commande no] = 53\n[Logiciel] = E-risk management\n[Phase] = 10. Cartographies thématiques\n[Etape de mission] = Cartographie des risques de fraude\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Guide d'utilisation de la cartographie pour les métiers\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Schémas, triangle de la fraude et signaux d'alerte (n° 18, 35)\n[Modele] : Processus, Schéma de fraude, Pression, Opportunité, Rationalisation, Signal d'alerte, Criticité\n[Document etape sequentiel] = Registre des fraudes, Cartographie des risques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Registre des fraudes\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 35\n[Nb de colonnes] = 7\n[Norme cripp] = Norme 13.2 Évaluation des risques dans le cadre de la mission\n[Documents [Contexte data]] = Registre des fraudes, Cartographie des risques, Rapports d'audit, Matrice de séparation des fonctions, Cartographie des risques globale, Base des incidents et pertes, Textes réglementaires applicables"
        },
        {
          "id": "cartographie-des-risques-si-et-cyber",
          "label": "Cartographie des risques SI et cyber",
          "norme": "13.2 Évaluation des risques dans le cadre de la mission",
          "styleKind": "design",
          "command": "[Commande no] = 54\n[Logiciel] = E-risk management\n[Phase] = 10. Cartographies thématiques\n[Etape de mission] = Cartographie des risques SI et cyber\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Cartographie des risques de fraude\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Applications, données sensibles et habilitations vues sous l'angle risque (n° 9, 36, 49)\n[Modele] : Application, Donnée sensible, Menace, Habilitation, Risque, Criticité\n[Document etape sequentiel] = Inventaire des applications\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Inventaire des applications\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 35\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 13.2 Évaluation des risques dans le cadre de la mission\n[Documents [Contexte data]] = Inventaire des applications, Matrice des habilitations, Rapports de tests d'intrusion, Incidents SI, Cartographie des risques globale, Base des incidents et pertes, Textes réglementaires applicables"
        },
        {
          "id": "cartographie-des-risques-de-non-conformite-et-lcb-ft",
          "label": "Cartographie des risques de non-conformité et LCB-FT",
          "norme": "13.2 Évaluation des risques dans le cadre de la mission",
          "styleKind": "design",
          "command": "[Commande no] = 55\n[Logiciel] = E-risk management\n[Phase] = 10. Cartographies thématiques\n[Etape de mission] = Cartographie des risques de non-conformité et LCB-FT\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Cartographie des risques SI et cyber\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Textes applicables, exigences et sanctions encourues (n° 16, 47)\n[Modele] : Texte applicable, Exigence, Processus concerné, Risque, Sanction encourue, Criticité\n[Document etape sequentiel] = Registre réglementaire\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Registre réglementaire\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 35\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 13.2 Évaluation des risques dans le cadre de la mission\n[Documents [Contexte data]] = Registre réglementaire, Circulaires et instructions, Procédures LCB-FT, Rapports de conformité, Cartographie des risques globale, Base des incidents et pertes, Textes réglementaires applicables"
        },
        {
          "id": "cartographie-des-risques-comptables-et-de-tresorerie",
          "label": "Cartographie des risques comptables et de trésorerie",
          "norme": "13.2 Évaluation des risques dans le cadre de la mission",
          "styleKind": "design",
          "command": "[Commande no] = 56\n[Logiciel] = E-risk management\n[Phase] = 10. Cartographies thématiques\n[Etape de mission] = Cartographie des risques comptables et de trésorerie\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Cartographie des risques de non-conformité et LCB-FT\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Suspens, caisse et rapprochements (n° 5, 7, 31)\n[Modele] : Processus, Tâche clé, Risque, Assertion, Criticité brute, Contrôle clé\n[Document etape sequentiel] = Manuel de procédures comptables\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Manuel de procédures comptables\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 35\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 13.2 Évaluation des risques dans le cadre de la mission\n[Documents [Contexte data]] = Manuel de procédures comptables, Rapprochements bancaires, PV d'inventaire de caisse, Balance générale, Cartographie des risques globale, Base des incidents et pertes, Textes réglementaires applicables"
        },
        {
          "id": "cartographie-des-risques-de-credit-et-de-contrepartie",
          "label": "Cartographie des risques de crédit et de contrepartie",
          "norme": "13.2 Évaluation des risques dans le cadre de la mission",
          "styleKind": "design",
          "command": "[Commande no] = 57\n[Logiciel] = E-risk management\n[Phase] = 10. Cartographies thématiques\n[Etape de mission] = Cartographie des risques de crédit et de contrepartie\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Cartographie des risques comptables et de trésorerie\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Concentration, migrations et impayés (n° 15, 24, 40)\n[Modele] : Sous processus, Risque, Concentration, Migration, Impayé, Criticité brute\n[Document etape sequentiel] = Portefeuille de crédit\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Portefeuille de crédit\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 35\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 13.2 Évaluation des risques dans le cadre de la mission\n[Documents [Contexte data]] = Portefeuille de crédit, Limites internes et réglementaires, Balance âgée des impayés, Politique de crédit, Cartographie des risques globale, Base des incidents et pertes, Textes réglementaires applicables"
        },
        {
          "id": "cartographie-des-risques-de-liquidite-de-taux-et-de-marche",
          "label": "Cartographie des risques de liquidité, de taux et de marché",
          "norme": "13.2 Évaluation des risques dans le cadre de la mission",
          "styleKind": "design",
          "command": "[Commande no] = 58\n[Logiciel] = E-risk management\n[Phase] = 10. Cartographies thématiques\n[Etape de mission] = Cartographie des risques de liquidité, de taux et de marché\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Cartographie des risques de crédit et de contrepartie\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Gap d'échéances et sensibilité (n° 25, 41)\n[Modele] : Risque, Facteur, Gap d'échéances, Sensibilité, Limite, Criticité\n[Document etape sequentiel] = Bilan, Échéanciers\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Échéanciers actif et passif\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 13.2 Évaluation des risques dans le cadre de la mission\n[Documents [Contexte data]] = Échéanciers actif et passif, Position de trésorerie, Limites de marché, Rapports ALM, Cartographie des risques globale, Base des incidents et pertes, Textes réglementaires applicables"
        },
        {
          "id": "cartographie-des-risques-esg-et-climatiques",
          "label": "Cartographie des risques ESG et climatiques",
          "norme": "13.2 Évaluation des risques dans le cadre de la mission",
          "styleKind": "design",
          "command": "[Commande no] = 59\n[Logiciel] = E-risk management\n[Phase] = 10. Cartographies thématiques\n[Etape de mission] = Cartographie des risques ESG et climatiques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Cartographie des risques de liquidité, de taux et de marché\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Risques émergents à matérialité croissante (n° 54)\n[Modele] : Risque ESG, Source, Horizon, Matérialité, Impact, Action\n[Document etape sequentiel] = Veille ESG\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Veille ESG\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 13.2 Évaluation des risques dans le cadre de la mission\n[Documents [Contexte data]] = Veille ESG, Exigences réglementaires, Cartographie des risques, Politique RSE, Cartographie des risques globale, Base des incidents et pertes, Textes réglementaires applicables"
        },
        {
          "id": "cartographie-des-risques-par-site-ou-agence",
          "label": "Cartographie des risques par site ou agence",
          "norme": "13.2 Évaluation des risques dans le cadre de la mission",
          "styleKind": "design",
          "command": "[Commande no] = 60\n[Logiciel] = E-risk management\n[Phase] = 10. Cartographies thématiques\n[Etape de mission] = Cartographie des risques par site ou agence\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Cartographie des risques ESG et climatiques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Compare les pratiques entre siège, agences et sites pour repérer les écarts de maîtrise\n[Modele] : Site, Processus, Risque, Criticité, Écart de pratique, Action\n[Document etape sequentiel] = Liste des sites, Cartographie des risques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Liste des sites\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 40\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 13.2 Évaluation des risques dans le cadre de la mission\n[Documents [Contexte data]] = Liste des sites, Résultats des contrôles par site, Incidents par site, Rapports de visite, Cartographie des risques globale, Base des incidents et pertes, Textes réglementaires applicables"
        }
      ]
    },
    {
      "id": "11-analyse-approfondie-et-quantification",
      "label": "11. Analyse approfondie et quantification",
      "etapes": [
        {
          "id": "analyse-de-scenarios-de-perte",
          "label": "Analyse de scénarios de perte",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 61\n[Logiciel] = E-risk management\n[Phase] = 11. Analyse approfondie et quantification\n[Etape de mission] = Analyse de scénarios de perte\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Cartographie des risques par site ou agence\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Perte maximale estimée et fréquence par scénario sévère (n° 39, 67)\n[Modele] : Scénario, Fréquence, Perte maximale estimée, Perte annuelle attendue, Plan de continuité\n[Document etape sequentiel] = Base des pertes, Programme de stress tests\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Base des pertes\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Base des pertes, Programme de stress tests, Cartographie des risques, Hypothèses d'experts, Cartographie des risques globale, Base des incidents et pertes, Référentiel de contrôle interne"
        },
        {
          "id": "analyse-causes-consequences-n-ud-papillon",
          "label": "Analyse causes-conséquences (nœud papillon)",
          "norme": "14.2 Analyses et constats potentiels de la mission",
          "styleKind": "design",
          "command": "[Commande no] = 62\n[Logiciel] = E-risk management\n[Phase] = 11. Analyse approfondie et quantification\n[Etape de mission] = Analyse causes-conséquences (nœud papillon)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Analyse de scénarios de perte\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Barrières préventives et correctives autour de l'événement redouté (n° 94)\n[Modele] : Événement redouté, Cause, Barrière préventive, Barrière corrective, Conséquence\n[Document etape sequentiel] = Cartographie des risques, Incidents\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cartographie des risques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.2 Analyses et constats potentiels de la mission\n[Documents [Contexte data]] = Cartographie des risques, Rapports d'incidents, Référentiel de contrôle interne, Ateliers d'experts, Cartographie des risques globale, Base des incidents et pertes"
        },
        {
          "id": "analyse-des-modes-de-defaillance-amdec",
          "label": "Analyse des modes de défaillance (AMDEC)",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 63\n[Logiciel] = E-risk management\n[Phase] = 11. Analyse approfondie et quantification\n[Etape de mission] = Analyse des modes de défaillance (AMDEC)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Analyse causes-conséquences (nœud papillon)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Gravité, occurrence et détectabilité par processus\n[Modele] : Processus, Mode de défaillance, Gravité, Occurrence, Détectabilité, Criticité\n[Document etape sequentiel] = Cartographie des processus\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cartographie des processus\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Cartographie des processus, Incidents passés, Contrôles existants, Ateliers métiers, Cartographie des risques globale, Base des incidents et pertes, Référentiel de contrôle interne"
        },
        {
          "id": "interdependance-et-effet-cascade-des-risques",
          "label": "Interdépendance et effet cascade des risques",
          "norme": "14.2 Analyses et constats potentiels de la mission",
          "styleKind": "design",
          "command": "[Commande no] = 64\n[Logiciel] = E-risk management\n[Phase] = 11. Analyse approfondie et quantification\n[Etape de mission] = Interdépendance et effet cascade des risques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Analyse des modes de défaillance (AMDEC)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Risque déclencheur, risques induits et criticité cumulée\n[Modele] : Risque déclencheur, Risques induits, Effet cascade, Criticité cumulée\n[Document etape sequentiel] = Cartographie des risques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cartographie des risques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 4\n[Norme cripp] = Norme 14.2 Analyses et constats potentiels de la mission\n[Documents [Contexte data]] = Cartographie des risques, Incidents multiples, Cartographie des processus, Plan de continuité, Cartographie des risques globale, Base des incidents et pertes, Référentiel de contrôle interne"
        },
        {
          "id": "analyse-de-la-separation-des-fonctions",
          "label": "Analyse de la séparation des fonctions",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 65\n[Logiciel] = E-risk management\n[Phase] = 11. Analyse approfondie et quantification\n[Etape de mission] = Analyse de la séparation des fonctions\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Interdépendance et effet cascade des risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Matrice initier, autoriser, enregistrer, garder, avec détection des conflits (n° 4, 9, 36)\n[Modele] : Opération, Initie, Autorise, Enregistre, Garde les actifs, Conflit\n[Document etape sequentiel] = Matrice des habilitations, Fiches de poste\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Matrice des habilitations\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Matrice des habilitations, Fiches de poste, Organigramme, Profils applicatifs, Cartographie des risques globale, Base des incidents et pertes, Référentiel de contrôle interne"
        },
        {
          "id": "analyse-de-tendance-de-la-criticite-n-1-n",
          "label": "Analyse de tendance de la criticité (N-1 / N)",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 66\n[Logiciel] = E-risk management\n[Phase] = 11. Analyse approfondie et quantification\n[Etape de mission] = Analyse de tendance de la criticité (N-1 / N)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Analyse de la séparation des fonctions\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Variation, tendance et risques en dégradation (n° 38)\n[Modele] : Risque, Criticité N-1, Criticité N, Variation, Tendance\n[Document etape sequentiel] = Cartographies N-1 et N\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cartographie N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 35\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Cartographie N-1, Cartographie N, Incidents de la période, KRI de la période, Cartographie des risques globale, Base des incidents et pertes, Référentiel de contrôle interne"
        },
        {
          "id": "statistiques-descriptives-du-risque",
          "label": "Statistiques descriptives du risque",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 67\n[Logiciel] = E-risk management\n[Phase] = 11. Analyse approfondie et quantification\n[Etape de mission] = Statistiques descriptives du risque\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Analyse de tendance de la criticité (N-1 / N)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Nombre de risques critiques, criticité moyenne par direction, par famille et par site\n[Modele] : Direction, Nb de risques, Nb de risques critiques, Criticité moyenne, Famille dominante\n[Document etape sequentiel] = Cartographie des risques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cartographie des risques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Cartographie des risques, Taxonomie des risques, Liste des directions, Base des incidents, Cartographie des risques globale, Base des incidents et pertes, Référentiel de contrôle interne"
        }
      ]
    },
    {
      "id": "12-dispositif-de-maitrise-et-controle",
      "label": "12. Dispositif de maîtrise et contrôle",
      "etapes": [
        {
          "id": "catalogue-des-controles-cles-par-risque",
          "label": "Catalogue des contrôles clés par risque",
          "norme": "9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle",
          "styleKind": "design",
          "command": "[Commande no] = 68\n[Logiciel] = E-risk management\n[Phase] = 12. Dispositif de maîtrise et contrôle\n[Etape de mission] = Catalogue des contrôles clés par risque\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Statistiques descriptives du risque\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Nature préventive, détective ou corrective, et niveau d'automatisation (n° 70)\n[Modele] : Risque, Contrôle clé, Nature, Automatisation, Propriétaire, Fréquence\n[Document etape sequentiel] = Cartographie des risques, Manuels de procédures\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cartographie des risques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 40\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle\n[Documents [Contexte data]] = Cartographie des risques, Manuels de procédures, Référentiel de contrôle interne, Configuration des applications, Cartographie des risques globale, Résultats des tests de contrôles"
        },
        {
          "id": "matrice-risques-controles",
          "label": "Matrice risques-contrôles",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 69\n[Logiciel] = E-risk management\n[Phase] = 12. Dispositif de maîtrise et contrôle\n[Etape de mission] = Matrice risques-contrôles\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Catalogue des contrôles clés par risque\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Repère les risques critiques sans contrôle clé ou insuffisamment couverts\n[Modele] : Risque, Criticité, Contrôle associé, Couverture, Insuffisance, Action\n[Document etape sequentiel] = Catalogue des contrôles clés\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Catalogue des contrôles clés\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 40\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Catalogue des contrôles clés, Cartographie des risques, Résultats des tests, Rapports d'audit, Cartographie des risques globale, Référentiel de contrôle interne, Résultats des tests de contrôles"
        },
        {
          "id": "plan-annuel-de-controle-permanent",
          "label": "Plan annuel de contrôle permanent",
          "norme": "9.4 Plan d'audit interne",
          "styleKind": "design",
          "command": "[Commande no] = 70\n[Logiciel] = E-risk management\n[Phase] = 12. Dispositif de maîtrise et contrôle\n[Etape de mission] = Plan annuel de contrôle permanent\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Matrice risques-contrôles\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Contrôles de 1er et 2e niveaux, périodicité et échantillon (n° 6, 21)\n[Modele] : Contrôle, Niveau, Périodicité, Échantillon, Responsable, Échéance\n[Document etape sequentiel] = Matrice risques-contrôles\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Matrice risques-contrôles\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 40\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 9.4 Plan d'audit interne\n[Documents [Contexte data]] = Matrice risques-contrôles, Cartographie des risques, Résultats N-1, Ressources du contrôle permanent, Cartographie des risques globale, Référentiel de contrôle interne, Résultats des tests de contrôles"
        },
        {
          "id": "matrice-de-surveillance-permanente",
          "label": "Matrice de surveillance permanente",
          "norme": "9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle",
          "styleKind": "design",
          "command": "[Commande no] = 71\n[Logiciel] = E-risk management\n[Phase] = 12. Dispositif de maîtrise et contrôle\n[Etape de mission] = Matrice de surveillance permanente\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Plan annuel de contrôle permanent\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Points de contrôle, seuils et preuves attendues (n° 21)\n[Modele] : Point de contrôle, Risque, Contrôle de premier niveau, Contrôle de second niveau, Seuil, Preuve\n[Document etape sequentiel] = Plan de contrôle permanent\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Plan de contrôle permanent\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 40\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle\n[Documents [Contexte data]] = Plan de contrôle permanent, Cartographie des risques, Référentiel de contrôle interne, Procédures, Cartographie des risques globale, Résultats des tests de contrôles"
        },
        {
          "id": "evaluation-de-la-maturite-du-controle",
          "label": "Évaluation de la maturité du contrôle",
          "norme": "8.3 Qualité",
          "styleKind": "design",
          "command": "[Commande no] = 72\n[Logiciel] = E-risk management\n[Phase] = 12. Dispositif de maîtrise et contrôle\n[Etape de mission] = Évaluation de la maturité du contrôle\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Matrice de surveillance permanente\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Niveau actuel, niveau cible et écart, de « informel » à « optimisé » (n° 55)\n[Modele] : Domaine, Niveau actuel, Niveau cible, Écart, Action d'amélioration\n[Document etape sequentiel] = Auto-évaluations, Résultats des contrôles\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Auto-évaluations\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 8.3 Qualité\n[Documents [Contexte data]] = Auto-évaluations, Résultats des contrôles, Rapports d'audit, Échelle de maturité, Cartographie des risques globale, Référentiel de contrôle interne, Résultats des tests de contrôles"
        },
        {
          "id": "plan-de-recommandation-de-surveillance-permanente",
          "label": "Plan de recommandation de surveillance permanente",
          "norme": "14.4 Recommandations et plans d'action",
          "styleKind": "simple",
          "command": "[Commande no] = 73\n[Logiciel] = E-risk management\n[Phase] = 12. Dispositif de maîtrise et contrôle\n[Etape de mission] = Plan de recommandation de surveillance permanente\n[Nature de [Etape de mission]] = [Recos]\n[Style de [Etape de mission]] = Recos\n[Etape précédente] = Évaluation de la maturité du contrôle\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Transforme les anomalies de contrôle en plan d'action (n° 99)\n[Modele] : Réf contrôle, Point de contrôle, Anomalie, Assertion, Plan d'action, Responsable, Échéance\n[Document etape sequentiel] = Matrice de surveillance permanente, Résultats des contrôles\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Matrice de surveillance permanente\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 7\n[Norme cripp] = Norme 14.4 Recommandations et plans d'action\n[Documents [Contexte data]] = Matrice de surveillance permanente, Résultats des contrôles, Feuilles de test, Organigramme, Cartographie des risques globale, Référentiel de contrôle interne, Résultats des tests de contrôles"
        },
        {
          "id": "dossier-de-preuve-des-controles",
          "label": "Dossier de preuve des contrôles",
          "norme": "14.6 Documentation relative à la mission",
          "styleKind": "simple",
          "command": "[Commande no] = 74\n[Logiciel] = E-risk management\n[Phase] = 12. Dispositif de maîtrise et contrôle\n[Etape de mission] = Dossier de preuve des contrôles\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modele simple\n[Etape précédente] = Plan de recommandation de surveillance permanente\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Type de preuve, lieu d'archivage et durée de conservation (n° 6)\n[Modele] : Contrôle, Type de preuve, Support, Lieu d'archivage, Durée de conservation\n[Document etape sequentiel] = Matrice de surveillance permanente\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Matrice de surveillance permanente\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.6 Documentation relative à la mission\n[Documents [Contexte data]] = Matrice de surveillance permanente, Politique d'archivage, Preuves collectées, Calendrier des contrôles, Cartographie des risques globale, Référentiel de contrôle interne, Résultats des tests de contrôles"
        }
      ]
    },
    {
      "id": "13-incidents-et-pertes-complements",
      "label": "13. Incidents et pertes (compléments)",
      "etapes": [
        {
          "id": "modele-de-fiche-de-declaration-des-incidents-et-quasi-incidents",
          "label": "Modèle de fiche de déclaration des incidents et quasi-incidents",
          "norme": "9.3 Méthodologies",
          "styleKind": "document",
          "command": "[Commande no] = 75\n[Logiciel] = E-risk management\n[Phase] = 13. Incidents et pertes (compléments)\n[Etape de mission] = Modèle de fiche de déclaration des incidents et quasi-incidents\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Dossier de preuve des contrôles\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Fiche normalisée avec catégorie Bâle et circuit de traitement (n° 1)\n[Modele] : Rubrique, Description, Catégorie Bâle, Gravité, Circuit de traitement\n[Document etape sequentiel] = Taxonomie des risques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Taxonomie des risques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 9.3 Méthodologies\n[Documents [Contexte data]] = Taxonomie des risques, Procédure d'escalade, Fiches existantes, Catégories Bâle, Base des incidents et pertes, Grand-Livre des pertes comptabilisées, Procédure de déclaration des incidents"
        },
        {
          "id": "procedure-et-workflow-de-declaration-et-d-escalade",
          "label": "Procédure et workflow de déclaration et d'escalade",
          "norme": "11.5 Communication relative à l'acceptation des risques",
          "styleKind": "document",
          "command": "[Commande no] = 76\n[Logiciel] = E-risk management\n[Phase] = 13. Incidents et pertes (compléments)\n[Etape de mission] = Procédure et workflow de déclaration et d'escalade\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Modèle de fiche de déclaration des incidents et quasi-incidents\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Seuils de gravité, destinataires et délais (n° 11)\n[Modele] : Étape, Acteur, Seuil de gravité, Destinataire, Délai\n[Document etape sequentiel] = Fiche de déclaration des incidents\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Fiche de déclaration\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 11.5 Communication relative à l'acceptation des risques\n[Documents [Contexte data]] = Fiche de déclaration, Annuaire des responsables, Seuils de gravité, Procédures existantes, Base des incidents et pertes, Grand-Livre des pertes comptabilisées, Procédure de déclaration des incidents"
        },
        {
          "id": "analyse-des-quasi-incidents",
          "label": "Analyse des quasi-incidents",
          "norme": "14.2 Analyses et constats potentiels de la mission",
          "styleKind": "design",
          "command": "[Commande no] = 77\n[Logiciel] = E-risk management\n[Phase] = 13. Incidents et pertes (compléments)\n[Etape de mission] = Analyse des quasi-incidents\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Procédure et workflow de déclaration et d'escalade\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Fréquence, causes et enseignements des événements sans perte (n° 1)\n[Modele] : Quasi-incident, Fréquence, Cause, Perte évitée, Enseignement\n[Document etape sequentiel] = Base des quasi-incidents\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Base des quasi-incidents\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.2 Analyses et constats potentiels de la mission\n[Documents [Contexte data]] = Base des quasi-incidents, Fiches de déclaration, Cartographie des risques, Contrôles ayant fonctionné, Base des incidents et pertes, Grand-Livre des pertes comptabilisées, Procédure de déclaration des incidents"
        },
        {
          "id": "rapprochement-des-pertes-comptabilisees-et-de-la-base-d-incidents",
          "label": "Rapprochement des pertes comptabilisées et de la base d'incidents",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 78\n[Logiciel] = E-risk management\n[Phase] = 13. Incidents et pertes (compléments)\n[Etape de mission] = Rapprochement des pertes comptabilisées et de la base d'incidents\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Analyse des quasi-incidents\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Détecte les pertes non déclarées comme incidents (n° 22)\n[Modele] : Compte de perte, Montant comptabilisé, Incident déclaré, Écart, Action\n[Document etape sequentiel] = Grand-Livre, Base des incidents\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Grand-Livre des comptes de pertes\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 35\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Grand-Livre des comptes de pertes, Base des incidents, Balance générale, Notes de frais exceptionnels, Base des incidents et pertes, Grand-Livre des pertes comptabilisées, Procédure de déclaration des incidents"
        },
        {
          "id": "analyse-de-la-recurrence-des-incidents",
          "label": "Analyse de la récurrence des incidents",
          "norme": "14.2 Analyses et constats potentiels de la mission",
          "styleKind": "design",
          "command": "[Commande no] = 79\n[Logiciel] = E-risk management\n[Phase] = 13. Incidents et pertes (compléments)\n[Etape de mission] = Analyse de la récurrence des incidents\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Rapprochement des pertes comptabilisées et de la base d'incidents\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Un incident récurrent signale un risque de continuité (n° 10)\n[Modele] : Incident, Nb d'occurrences, Période, Cause racine, Risque de continuité, Action\n[Document etape sequentiel] = Base des incidents\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Base des incidents sur 24 mois\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.2 Analyses et constats potentiels de la mission\n[Documents [Contexte data]] = Base des incidents sur 24 mois, Rapports post-mortem, Plans d'action, Cartographie des risques, Base des incidents et pertes, Grand-Livre des pertes comptabilisées, Procédure de déclaration des incidents"
        }
      ]
    },
    {
      "id": "14-crise-et-continuite-complements",
      "label": "14. Crise et continuité (compléments)",
      "etapes": [
        {
          "id": "scenarios-de-crise-et-seuils-de-declenchement",
          "label": "Scénarios de crise et seuils de déclenchement",
          "norme": "9.4 Plan d'audit interne",
          "styleKind": "design",
          "command": "[Commande no] = 80\n[Logiciel] = E-risk management\n[Phase] = 14. Crise et continuité (compléments)\n[Etape de mission] = Scénarios de crise et seuils de déclenchement\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Analyse de la récurrence des incidents\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Seuils critiques et circuit d'activation (n° 11)\n[Modele] : Scénario, Seuil de déclenchement, Niveau de crise, Circuit d'activation, Responsable\n[Document etape sequentiel] = Cartographie des risques, Plan de crise\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cartographie des risques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 9.4 Plan d'audit interne\n[Documents [Contexte data]] = Cartographie des risques, Plan de gestion de crise, Incidents majeurs passés, Annuaire de crise, Plan de continuité d'activité, Registre des incidents majeurs"
        },
        {
          "id": "fiches-reflexes-par-scenario-de-crise",
          "label": "Fiches réflexes par scénario de crise",
          "norme": "11.2 Communication efficace",
          "styleKind": "document",
          "command": "[Commande no] = 81\n[Logiciel] = E-risk management\n[Phase] = 14. Crise et continuité (compléments)\n[Etape de mission] = Fiches réflexes par scénario de crise\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Scénarios de crise et seuils de déclenchement\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Rôles et premières actions à mener\n[Modele] : Scénario, Rôle, Premières actions, Contact, Délai\n[Document etape sequentiel] = Scénarios de crise\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Scénarios de crise\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 11.2 Communication efficace\n[Documents [Contexte data]] = Scénarios de crise, Plan de gestion de crise, Annuaire de crise, Procédures d'urgence, Plan de continuité d'activité, Registre des incidents majeurs"
        },
        {
          "id": "plan-de-communication-de-crise",
          "label": "Plan de communication de crise",
          "norme": "11.2 Communication efficace",
          "styleKind": "document",
          "command": "[Commande no] = 82\n[Logiciel] = E-risk management\n[Phase] = 14. Crise et continuité (compléments)\n[Etape de mission] = Plan de communication de crise\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Fiches réflexes par scénario de crise\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Messages par audience et porte-parole (trame)\n[Modele] : Audience, Message, Porte-parole, Canal, Délai\n[Document etape sequentiel] = Scénarios de crise\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Scénarios de crise\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 11.2 Communication efficace\n[Documents [Contexte data]] = Scénarios de crise, Politique de communication, Liste des parties prenantes, Messages types, Plan de continuité d'activité, Plan de gestion de crise, Registre des incidents majeurs"
        },
        {
          "id": "scenario-d-exercice-de-crise",
          "label": "Scénario d'exercice de crise",
          "norme": "9.4 Plan d'audit interne",
          "styleKind": "design",
          "command": "[Commande no] = 83\n[Logiciel] = E-risk management\n[Phase] = 14. Crise et continuité (compléments)\n[Etape de mission] = Scénario d'exercice de crise\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Plan de communication de crise\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Déroulé et événements injectés pour tester la cellule de crise (n° 93)\n[Modele] : Heure, Événement injecté, Acteur testé, Réaction attendue, Critère d'évaluation\n[Document etape sequentiel] = Scénarios de crise, Fiches réflexes\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Scénarios de crise\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 9.4 Plan d'audit interne\n[Documents [Contexte data]] = Scénarios de crise, Fiches réflexes, Composition de la cellule de crise, Retour d'expérience du dernier exercice, Plan de continuité d'activité, Plan de gestion de crise, Registre des incidents majeurs"
        }
      ]
    },
    {
      "id": "15-culture-du-risque-et-formation",
      "label": "15. Culture du risque et formation",
      "etapes": [
        {
          "id": "kit-de-sensibilisation-aux-risques",
          "label": "Kit de sensibilisation aux risques",
          "norme": "3.2 Formation professionnelle continue",
          "styleKind": "document",
          "command": "[Commande no] = 84\n[Logiciel] = E-risk management\n[Phase] = 15. Culture du risque et formation\n[Etape de mission] = Kit de sensibilisation aux risques\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Scénario d'exercice de crise\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Supports par public : nouveaux arrivants et fonctions sensibles (n° 69)\n[Modele] : Chapitre, Public, Message clé, Exemple, Format\n[Document etape sequentiel] = Plan de formation, Cartographie des risques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Plan de formation\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 3.2 Formation professionnelle continue\n[Documents [Contexte data]] = Plan de formation, Cartographie des risques, Incidents de l'année, Manuels de procédures, Supports de formation existants"
        },
        {
          "id": "quiz-d-evaluation-des-connaissances-risque",
          "label": "Quiz d'évaluation des connaissances risque",
          "norme": "3.2 Formation professionnelle continue",
          "styleKind": "simple",
          "command": "[Commande no] = 85\n[Logiciel] = E-risk management\n[Phase] = 15. Culture du risque et formation\n[Etape de mission] = Quiz d'évaluation des connaissances risque\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modele simple\n[Etape précédente] = Kit de sensibilisation aux risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Questions à choix multiples générées depuis les procédures et la cartographie\n[Modele] : Question, Réponse A, Réponse B, Réponse C, Bonne réponse, Thème\n[Document etape sequentiel] = Manuels de procédures, Cartographie des risques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Manuels de procédures\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 3.2 Formation professionnelle continue\n[Documents [Contexte data]] = Manuels de procédures, Cartographie des risques, Politique de gestion des risques, Quiz existants, Supports de formation existants"
        },
        {
          "id": "bulletin-d-information-sur-les-risques",
          "label": "Bulletin d'information sur les risques",
          "norme": "11.2 Communication efficace",
          "styleKind": "document",
          "command": "[Commande no] = 86\n[Logiciel] = E-risk management\n[Phase] = 15. Culture du risque et formation\n[Etape de mission] = Bulletin d'information sur les risques\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Quiz d'évaluation des connaissances risque\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Retours d'expérience et flash fraude (n° 18, 93)\n[Modele] : Rubrique, Retour d'expérience, Flash fraude, Bonne pratique, Contact\n[Document etape sequentiel] = Flash fraude, Incidents\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Flash fraude\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 10\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 11.2 Communication efficace\n[Documents [Contexte data]] = Flash fraude, Incidents du trimestre, Retours d'expérience, Bulletins précédents, Cartographie des risques, Manuels de procédures, Supports de formation existants"
        },
        {
          "id": "guide-et-fiche-de-poste-du-correspondant-risque",
          "label": "Guide et fiche de poste du correspondant risque",
          "norme": "9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle",
          "styleKind": "document",
          "command": "[Commande no] = 87\n[Logiciel] = E-risk management\n[Phase] = 15. Culture du risque et formation\n[Etape de mission] = Guide et fiche de poste du correspondant risque\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Bulletin d'information sur les risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Rôle des correspondants dans la déclaration et le suivi (n° 1, 13)\n[Modele] : Chapitre, Mission, Responsabilité, Livrable, Fréquence\n[Document etape sequentiel] = Charte de la fonction risque, Organigramme\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Charte de la fonction risque\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle\n[Documents [Contexte data]] = Charte de la fonction risque, Organigramme, Fiches de poste existantes, Procédure de déclaration des incidents, Cartographie des risques, Manuels de procédures, Supports de formation existants"
        }
      ]
    },
    {
      "id": "16-adequation-provisions-et-modeles",
      "label": "16. Adéquation, provisions et modèles",
      "etapes": [
        {
          "id": "rapport-d-adequation-des-fonds-propres-icaap-trame",
          "label": "Rapport d'adéquation des fonds propres (ICAAP), trame",
          "norme": "11.3 Communication des résultats",
          "styleKind": "document",
          "command": "[Commande no] = 88\n[Logiciel] = E-risk management\n[Phase] = 16. Adéquation, provisions et modèles\n[Etape de mission] = Rapport d'adéquation des fonds propres (ICAAP), trame\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Guide et fiche de poste du correspondant risque\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = La DRM le rédige avec la direction financière (n° 65). Les données chiffrées viennent de l'entité\n[Modele] : Chapitre, Profil de risque, Fonds propres, Besoin en capital, Conclusion\n[Document etape sequentiel] = Cartographie des risques, Fonds propres\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cartographie des risques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 11.3 Communication des résultats\n[Documents [Contexte data]] = Cartographie des risques, Fonds propres effectifs, Résultats des stress tests, Plan stratégique, États financiers et balances, Politique de provisionnement, Rapports de validation des modèles"
        },
        {
          "id": "revue-semestrielle-des-politiques-de-provisionnement-et-de-declassement",
          "label": "Revue semestrielle des politiques de provisionnement et de déclassement",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 89\n[Logiciel] = E-risk management\n[Phase] = 16. Adéquation, provisions et modèles\n[Etape de mission] = Revue semestrielle des politiques de provisionnement et de déclassement\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Rapport d'adéquation des fonds propres (ICAAP), trame\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Hypothèses documentées et justifiées (n° 52)\n[Modele] : Politique, Hypothèse, Justification, Écart à la règle, Recommandation\n[Document etape sequentiel] = Politique de provisionnement, Balance âgée\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Politique de provisionnement\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Politique de provisionnement, Balance âgée, Taux de défaut historiques, Exigences prudentielles, États financiers et balances, Rapports de validation des modèles"
        },
        {
          "id": "grille-de-revue-independante-d-un-modele-de-risque",
          "label": "Grille de revue indépendante d'un modèle de risque",
          "norme": "13.4 Critères d'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 90\n[Logiciel] = E-risk management\n[Phase] = 16. Adéquation, provisions et modèles\n[Etape de mission] = Grille de revue indépendante d'un modèle de risque\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Revue semestrielle des politiques de provisionnement et de déclassement\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Limites, hypothèses et performance du modèle (n° 74, 98)\n[Modele] : Modèle, Hypothèse, Limite, Performance, Constat, Recommandation\n[Document etape sequentiel] = Documentation du modèle\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Documentation du modèle\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 13.4 Critères d'évaluation\n[Documents [Contexte data]] = Documentation du modèle, Résultats de backtesting, Données d'entrée, Rapports de validation précédents, États financiers et balances, Politique de provisionnement, Rapports de validation des modèles"
        }
      ]
    },
    {
      "id": "17-interface-avec-l-audit-les-cac-et-les-assurances",
      "label": "17. Interface avec l'audit, les CAC et les assurances",
      "etapes": [
        {
          "id": "transmission-des-risques-critiques-au-plan-d-audit",
          "label": "Transmission des risques critiques au plan d'audit",
          "norme": "9.4 Plan d'audit interne",
          "styleKind": "design",
          "command": "[Commande no] = 91\n[Logiciel] = E-risk management\n[Phase] = 17. Interface avec l'audit, les CAC et les assurances\n[Etape de mission] = Transmission des risques critiques au plan d'audit\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Grille de revue indépendante d'un modèle de risque\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = La cartographie sert de base au plan d'audit (n° 58, 62)\n[Modele] : Risque critique, Processus, Criticité, Mission proposée, Priorité\n[Document etape sequentiel] = Cartographie des risques, Univers d'audit\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cartographie des risques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 9.4 Plan d'audit interne\n[Documents [Contexte data]] = Cartographie des risques, Univers d'audit, Plan annuel d'audit N-1, Incidents significatifs, Plan annuel d'audit, Rapports d'audit et rapports CAC"
        },
        {
          "id": "integration-des-recommandations-non-realisees-dans-la-cartographie",
          "label": "Intégration des recommandations non réalisées dans la cartographie",
          "norme": "9.5 Coordination et utilisation d'autres travaux",
          "styleKind": "design",
          "command": "[Commande no] = 92\n[Logiciel] = E-risk management\n[Phase] = 17. Interface avec l'audit, les CAC et les assurances\n[Etape de mission] = Intégration des recommandations non réalisées dans la cartographie\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Transmission des risques critiques au plan d'audit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Une reco en retard devient un risque actif (n° 30, 50)\n[Modele] : Recommandation, Retard, Risque associé, Criticité avant, Criticité après\n[Document etape sequentiel] = Suivi des recommandations, Cartographie des risques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Suivi des recommandations\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 9.5 Coordination et utilisation d'autres travaux\n[Documents [Contexte data]] = Suivi des recommandations, Cartographie des risques, Plans d'action en retard, Rapports d'audit, Plan annuel d'audit, Rapports d'audit et rapports CAC"
        },
        {
          "id": "rapprochement-cartographie-et-constats-d-audit-et-d-inspection",
          "label": "Rapprochement cartographie et constats d'audit et d'inspection",
          "norme": "9.5 Coordination et utilisation d'autres travaux",
          "styleKind": "design",
          "command": "[Commande no] = 93\n[Logiciel] = E-risk management\n[Phase] = 17. Interface avec l'audit, les CAC et les assurances\n[Etape de mission] = Rapprochement cartographie et constats d'audit et d'inspection\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Intégration des recommandations non réalisées dans la cartographie\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Vérifie la cohérence des cotations avec les constats (n° 30, 99)\n[Modele] : Constat, Risque cartographié, Cotation, Écart de cohérence, Ajustement\n[Document etape sequentiel] = Cartographie des risques, Rapports d'audit\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cartographie des risques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 9.5 Coordination et utilisation d'autres travaux\n[Documents [Contexte data]] = Cartographie des risques, Rapports d'audit, Rapports d'inspection, Suivi des recommandations, Plan annuel d'audit, Rapports d'audit et rapports CAC"
        },
        {
          "id": "note-de-synthese-du-dispositif-de-maitrise-pour-les-cac",
          "label": "Note de synthèse du dispositif de maîtrise pour les CAC",
          "norme": "9.5 Coordination et utilisation d'autres travaux",
          "styleKind": "document",
          "command": "[Commande no] = 94\n[Logiciel] = E-risk management\n[Phase] = 17. Interface avec l'audit, les CAC et les assurances\n[Etape de mission] = Note de synthèse du dispositif de maîtrise pour les CAC\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Rapprochement cartographie et constats d'audit et d'inspection\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Prépare les échanges d'informations avec le commissaire aux comptes (n° 88 : seule la lettre signée est exclue)\n[Modele] : Chapitre, Dispositif de maîtrise, Faiblesses connues, Évolutions, Points d'attention\n[Document etape sequentiel] = Cartographie des risques, Référentiel de contrôle interne\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cartographie des risques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 9.5 Coordination et utilisation d'autres travaux\n[Documents [Contexte data]] = Cartographie des risques, Référentiel de contrôle interne, Rapports d'audit, Rapports du CAC N-1, Plan annuel d'audit, Rapports d'audit et rapports CAC"
        },
        {
          "id": "note-sur-la-gestion-des-risques-dans-les-etats-financiers",
          "label": "Note sur la gestion des risques dans les états financiers",
          "norme": "11.3 Communication des résultats",
          "styleKind": "document",
          "command": "[Commande no] = 95\n[Logiciel] = E-risk management\n[Phase] = 17. Interface avec l'audit, les CAC et les assurances\n[Etape de mission] = Note sur la gestion des risques dans les états financiers\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Note de synthèse du dispositif de maîtrise pour les CAC\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Risques de crédit, de liquidité et de marché, selon SYSCOHADA ou IFRS 7 (n° 89)\n[Modele] : Chapitre, Risque de crédit, Risque de liquidité, Risque de marché, Référence comptable\n[Document etape sequentiel] = États financiers, Cartographie des risques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de États financiers\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 11.3 Communication des résultats\n[Documents [Contexte data]] = États financiers, Cartographie des risques, Rapports de risque, Référentiel comptable applicable, Plan annuel d'audit, Rapports d'audit et rapports CAC"
        },
        {
          "id": "adequation-de-la-couverture-d-assurance-aux-risques",
          "label": "Adéquation de la couverture d'assurance aux risques",
          "norme": "13.2 Évaluation des risques dans le cadre de la mission",
          "styleKind": "design",
          "command": "[Commande no] = 96\n[Logiciel] = E-risk management\n[Phase] = 17. Interface avec l'audit, les CAC et les assurances\n[Etape de mission] = Adéquation de la couverture d'assurance aux risques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Note sur la gestion des risques dans les états financiers\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Rapproche les risques assurables et les polices en vigueur (n° 34, 72)\n[Modele] : Risque assurable, Police, Plafond de garantie, Franchise, Écart de couverture\n[Document etape sequentiel] = Polices d'assurance, Cartographie des risques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Polices d'assurance\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 13.2 Évaluation des risques dans le cadre de la mission\n[Documents [Contexte data]] = Polices d'assurance, Cartographie des risques, Sinistres passés, Valeurs assurées, Plan annuel d'audit, Rapports d'audit et rapports CAC"
        }
      ]
    },
    {
      "id": "18-pilotage-de-la-fonction-risque",
      "label": "18. Pilotage de la fonction risque",
      "etapes": [
        {
          "id": "workflow-de-validation-de-la-cartographie",
          "label": "Workflow de validation de la cartographie",
          "norme": "9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle",
          "styleKind": "design",
          "command": "[Commande no] = 97\n[Logiciel] = E-risk management\n[Phase] = 18. Pilotage de la fonction risque\n[Etape de mission] = Workflow de validation de la cartographie\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Adéquation de la couverture d'assurance aux risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Circuit propriétaire du risque, DRM puis comité (n° 58)\n[Modele] : Étape, Acteur, Délai, Statut, Date de validation, Observation\n[Document etape sequentiel] = Cartographie des risques, Matrice des propriétaires\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cartographie des risques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle\n[Documents [Contexte data]] = Cartographie des risques, Matrice des propriétaires, Calendrier du comité, Charte de la fonction risque, Fichier de suivi des plans d'action, Tableau de bord de la fonction risque"
        },
        {
          "id": "workflow-de-traitement-des-plans-d-action",
          "label": "Workflow de traitement des plans d'action",
          "norme": "15.2 Confirmation de la mise en œuvre des recommandations ou plans d'action",
          "styleKind": "design",
          "command": "[Commande no] = 98\n[Logiciel] = E-risk management\n[Phase] = 18. Pilotage de la fonction risque\n[Etape de mission] = Workflow de traitement des plans d'action\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Workflow de validation de la cartographie\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Statuts, relances et preuve de clôture (n° 14, 99)\n[Modele] : Action, Statut, Relance, Preuve de clôture, Validation, Date\n[Document etape sequentiel] = Plans d'action, Suivi des recommandations\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Plans d'action\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 15.2 Confirmation de la mise en œuvre des recommandations ou plans d'action\n[Documents [Contexte data]] = Plans d'action, Suivi des recommandations, Historique des relances, Preuves de clôture, Cartographie des risques, Fichier de suivi des plans d'action, Tableau de bord de la fonction risque"
        },
        {
          "id": "indicateurs-de-performance-de-la-fonction-risque",
          "label": "Indicateurs de performance de la fonction risque",
          "norme": "12.2 Mesure de la performance",
          "styleKind": "design",
          "command": "[Commande no] = 99\n[Logiciel] = E-risk management\n[Phase] = 18. Pilotage de la fonction risque\n[Etape de mission] = Indicateurs de performance de la fonction risque\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Workflow de traitement des plans d'action\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Taux de couverture, retards, nombre d'alertes et délai de traitement\n[Modele] : Indicateur, Définition, Valeur, Cible, Écart, Tendance\n[Document etape sequentiel] = Tableau de bord de la fonction risque\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cartographie des risques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 12.2 Mesure de la performance\n[Documents [Contexte data]] = Cartographie des risques, Fichier de suivi des plans d'action, Alertes traitées, Objectifs de la fonction risque, Tableau de bord de la fonction risque"
        },
        {
          "id": "revue-qualite-de-la-cartographie-et-des-donnees-de-risque",
          "label": "Revue qualité de la cartographie et des données de risque",
          "norme": "8.3 Qualité",
          "styleKind": "design",
          "command": "[Commande no] = 100\n[Logiciel] = E-risk management\n[Phase] = 18. Pilotage de la fonction risque\n[Etape de mission] = Revue qualité de la cartographie et des données de risque\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Indicateurs de performance de la fonction risque\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Complétude, doublons et incohérences de cotation\n[Modele] : Contrôle qualité, Anomalie, Nb de cas, Gravité, Correction\n[Document etape sequentiel] = Cartographie des risques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cartographie des risques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 8.3 Qualité\n[Documents [Contexte data]] = Cartographie des risques, Base des incidents, Registre des risques, Règles de qualité des données, Fichier de suivi des plans d'action, Tableau de bord de la fonction risque"
        },
        {
          "id": "manuel-de-procedures-de-la-gestion-des-risques",
          "label": "Manuel de procédures de la gestion des risques",
          "norme": "9.3 Méthodologies",
          "styleKind": "document",
          "command": "[Commande no] = 101\n[Logiciel] = E-risk management\n[Phase] = 18. Pilotage de la fonction risque\n[Etape de mission] = Manuel de procédures de la gestion des risques\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Revue qualité de la cartographie et des données de risque\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Procédures de la DRM : cotation, déclaration, escalade, suivi\n[Modele] : Étape, Acteur, Traitement, Document\n[Document etape sequentiel] = Charte de la fonction risque, Procédures existantes\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Charte de la fonction risque\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 4\n[Norme cripp] = Norme 9.3 Méthodologies\n[Documents [Contexte data]] = Charte de la fonction risque, Procédures existantes, Organigramme de la DRM, Outils et applications utilisés, Cartographie des risques, Fichier de suivi des plans d'action, Tableau de bord de la fonction risque"
        }
      ]
    },
    {
      "id": "19-gouvernance-icaap-ilaap-stress-tests",
      "label": "19. Gouvernance ICAAP / ILAAP / stress tests",
      "etapes": [
        {
          "id": "cartographie-du-processus-icaap-etapes-acteurs-calendrier-livrables",
          "label": "Cartographie du processus ICAAP (étapes, acteurs, calendrier, livrables)",
          "norme": "9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle",
          "styleKind": "design",
          "command": "[Commande no] = 102\n[Logiciel] = E-risk management\n[Phase] = 19. Gouvernance ICAAP / ILAAP / stress tests\n[Etape de mission] = Cartographie du processus ICAAP (étapes, acteurs, calendrier, livrables)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Manuel de procédures de la gestion des risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Le processus lie le profil de risque à la solidité financière (n° 65)\n[Modele] : Étape, Acteur, Calendrier, Livrable, Document\n[Document etape sequentiel] = Politique de gestion des risques, Calendrier prudentiel\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Rapport ICAAP N-1\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle\n[Documents [Contexte data]] = Rapport ICAAP N-1, Calendrier prudentiel, Organigramme de la DRM et de la direction financière, Plan stratégique, Politique de gestion des risques, Textes prudentiels"
        },
        {
          "id": "methodologie-icaap-projet-de-document",
          "label": "Méthodologie ICAAP (projet de document)",
          "norme": "9.3 Méthodologies",
          "styleKind": "document",
          "command": "[Commande no] = 103\n[Logiciel] = E-risk management\n[Phase] = 19. Gouvernance ICAAP / ILAAP / stress tests\n[Etape de mission] = Méthodologie ICAAP (projet de document)\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Cartographie du processus ICAAP (étapes, acteurs, calendrier, livrables)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Principes, périmètre et rôles. L'approbation par le conseil reste humaine (n° 65, 56)\n[Modele] : Chapitre, Principe, Périmètre, Rôle, Validation\n[Document etape sequentiel] = Cartographie du processus ICAAP\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cartographie du processus ICAAP\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 9.3 Méthodologies\n[Documents [Contexte data]] = Cartographie du processus ICAAP, Textes prudentiels applicables, Rapport ICAAP N-1, Matrice des propriétaires de risque, Politique de gestion des risques, Textes prudentiels"
        },
        {
          "id": "politique-de-stress-tests-gouvernance-frequence-escalade",
          "label": "Politique de stress tests (gouvernance, fréquence, escalade)",
          "norme": "9.3 Méthodologies",
          "styleKind": "document",
          "command": "[Commande no] = 104\n[Logiciel] = E-risk management\n[Phase] = 19. Gouvernance ICAAP / ILAAP / stress tests\n[Etape de mission] = Politique de stress tests (gouvernance, fréquence, escalade)\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Méthodologie ICAAP (projet de document)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Cadre du programme annuel (n° 67)\n[Modele] : Chapitre, Gouvernance, Fréquence, Seuil d'escalade, Responsable\n[Document etape sequentiel] = Programme annuel de stress tests\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Programme annuel de stress tests\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 9.3 Méthodologies\n[Documents [Contexte data]] = Programme annuel de stress tests, Cadre d'appétence au risque, Résultats des stress tests N-1, Exigences du régulateur, Politique de gestion des risques, Textes prudentiels, Rapport ICAAP N-1"
        },
        {
          "id": "calendrier-prudentiel-echeances-icaap-ilaap-ratios-declarations",
          "label": "Calendrier prudentiel (échéances ICAAP, ILAAP, ratios, déclarations)",
          "norme": "9.4 Plan d'audit interne",
          "styleKind": "simple",
          "command": "[Commande no] = 105\n[Logiciel] = E-risk management\n[Phase] = 19. Gouvernance ICAAP / ILAAP / stress tests\n[Etape de mission] = Calendrier prudentiel (échéances ICAAP, ILAAP, ratios, déclarations)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modele simple\n[Etape précédente] = Politique de stress tests (gouvernance, fréquence, escalade)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Évite les retards de transmission (n° 76 à 80)\n[Modele] : Échéance, Obligation, Texte de référence, Responsable, Date limite, Statut\n[Document etape sequentiel] = Textes prudentiels\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Textes prudentiels\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 9.4 Plan d'audit interne\n[Documents [Contexte data]] = Textes prudentiels, Instructions du régulateur, Calendrier N-1, Organigramme, Politique de gestion des risques, Rapport ICAAP N-1"
        },
        {
          "id": "registre-des-hypotheses-et-choix-methodologiques",
          "label": "Registre des hypothèses et choix méthodologiques",
          "norme": "14.6 Documentation relative à la mission",
          "styleKind": "simple",
          "command": "[Commande no] = 106\n[Logiciel] = E-risk management\n[Phase] = 19. Gouvernance ICAAP / ILAAP / stress tests\n[Etape de mission] = Registre des hypothèses et choix méthodologiques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modele simple\n[Etape précédente] = Calendrier prudentiel (échéances ICAAP, ILAAP, ratios, déclarations)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Les hypothèses doivent être documentées et justifiées (n° 52, 80, 86)\n[Modele] : Hypothèse, Domaine, Justification, Source, Date, Validé par\n[Document etape sequentiel] = Méthodologie ICAAP\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Méthodologie ICAAP\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 35\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.6 Documentation relative à la mission\n[Documents [Contexte data]] = Méthodologie ICAAP, Rapports ICAAP et ILAAP N-1, Études internes, Avis d'experts, Politique de gestion des risques, Textes prudentiels, Rapport ICAAP N-1"
        },
        {
          "id": "matrice-de-proportionnalite-et-de-materialite-des-risques",
          "label": "Matrice de proportionnalité et de matérialité des risques",
          "norme": "13.2 Évaluation des risques dans le cadre de la mission",
          "styleKind": "design",
          "command": "[Commande no] = 107\n[Logiciel] = E-risk management\n[Phase] = 19. Gouvernance ICAAP / ILAAP / stress tests\n[Etape de mission] = Matrice de proportionnalité et de matérialité des risques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Registre des hypothèses et choix méthodologiques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Décide quels risques sont quantifiés, évalués qualitativement ou exclus, avec la raison\n[Modele] : Risque, Matérialité, Traitement (quantifié/qualitatif/exclu), Justification, Revue\n[Document etape sequentiel] = Cartographie des risques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cartographie des risques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 13.2 Évaluation des risques dans le cadre de la mission\n[Documents [Contexte data]] = Cartographie des risques, Profil d'activité, Bilan et hors-bilan, Incidents et pertes, Politique de gestion des risques, Textes prudentiels, Rapport ICAAP N-1"
        }
      ]
    },
    {
      "id": "20-identification-et-quantification-des-risques-icaap",
      "label": "20. Identification et quantification des risques (ICAAP)",
      "etapes": [
        {
          "id": "univers-des-risques-icaap-pilier-1-et-pilier-2",
          "label": "Univers des risques ICAAP (Pilier 1 et Pilier 2)",
          "norme": "13.2 Évaluation des risques dans le cadre de la mission",
          "styleKind": "design",
          "command": "[Commande no] = 108\n[Logiciel] = E-risk management\n[Phase] = 20. Identification et quantification des risques (ICAAP)\n[Etape de mission] = Univers des risques ICAAP (Pilier 1 et Pilier 2)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Matrice de proportionnalité et de matérialité des risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Part de la cartographie annuelle (n° 58)\n[Modele] : Risque, Pilier, Famille, Source, Matérialité\n[Document etape sequentiel] = Cartographie des risques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cartographie des risques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 35\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 13.2 Évaluation des risques dans le cadre de la mission\n[Documents [Contexte data]] = Cartographie des risques, Taxonomie des risques, Textes prudentiels, Rapport ICAAP N-1, Base des incidents et pertes"
        },
        {
          "id": "quantification-du-risque-de-credit",
          "label": "Quantification du risque de crédit",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 109\n[Logiciel] = E-risk management\n[Phase] = 20. Identification et quantification des risques (ICAAP)\n[Etape de mission] = Quantification du risque de crédit\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Univers des risques ICAAP (Pilier 1 et Pilier 2)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Expositions pondérées, provisions et coût du risque (n° 23, 26, 40)\n[Modele] : Classe d'exposition, Exposition, Pondération, Actif pondéré, Provision, Coût du risque\n[Document etape sequentiel] = Portefeuille de crédit\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de État des engagements\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = État des engagements, Balance âgée des impayés, Taux de défaut historiques, Garanties et sûretés, Cartographie des risques, Base des incidents et pertes, Rapport ICAAP N-1"
        },
        {
          "id": "quantification-du-risque-de-concentration",
          "label": "Quantification du risque de concentration",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 110\n[Logiciel] = E-risk management\n[Phase] = 20. Identification et quantification des risques (ICAAP)\n[Etape de mission] = Quantification du risque de concentration\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Quantification du risque de crédit\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Par client, groupe lié, secteur et zone (n° 24, 78)\n[Modele] : Axe de concentration, Exposition, % des fonds propres, Limite, Écart\n[Document etape sequentiel] = Portefeuille de crédit, Groupes de clients liés\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de État des engagements\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = État des engagements, Groupes de clients liés, Fonds propres, Limites internes, Cartographie des risques, Base des incidents et pertes, Rapport ICAAP N-1"
        },
        {
          "id": "quantification-du-risque-operationnel",
          "label": "Quantification du risque opérationnel",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 111\n[Logiciel] = E-risk management\n[Phase] = 20. Identification et quantification des risques (ICAAP)\n[Etape de mission] = Quantification du risque opérationnel\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Quantification du risque de concentration\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Pertes historiques par catégorie Bâle (n° 22, 75)\n[Modele] : Catégorie Bâle, Perte historique, Fréquence, Perte annuelle attendue, Capital requis\n[Document etape sequentiel] = Base des pertes\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Base des pertes\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Base des pertes, Bilan annuel de la collecte des pertes, Produit net bancaire, Scénarios de perte, Cartographie des risques, Base des incidents et pertes, Rapport ICAAP N-1"
        },
        {
          "id": "quantification-du-risque-de-marche-et-de-change",
          "label": "Quantification du risque de marché et de change",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 112\n[Logiciel] = E-risk management\n[Phase] = 20. Identification et quantification des risques (ICAAP)\n[Etape de mission] = Quantification du risque de marché et de change\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Quantification du risque opérationnel\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Positions et limites (n° 2, 41)\n[Modele] : Position, Devise, Montant, Limite, Exigence de fonds propres\n[Document etape sequentiel] = Positions de marché\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Positions de change\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Positions de change, Positions de marché, Limites de marché, Cours de référence, Cartographie des risques, Base des incidents et pertes, Rapport ICAAP N-1"
        },
        {
          "id": "quantification-du-risque-de-taux-du-portefeuille-bancaire",
          "label": "Quantification du risque de taux du portefeuille bancaire",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 113\n[Logiciel] = E-risk management\n[Phase] = 20. Identification et quantification des risques (ICAAP)\n[Etape de mission] = Quantification du risque de taux du portefeuille bancaire\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Quantification du risque de marché et de change\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Sensibilité du résultat et de la valeur économique (n° 41, 86)\n[Modele] : Tranche d'échéance, Actif, Passif, Gap, Choc, Sensibilité\n[Document etape sequentiel] = Échéanciers actif et passif\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Échéanciers actif et passif\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Échéanciers actif et passif, Hypothèses sur les dépôts, Courbes de taux, Rapports ALM, Cartographie des risques, Base des incidents et pertes, Rapport ICAAP N-1"
        },
        {
          "id": "evaluation-des-autres-risques-du-pilier-2",
          "label": "Évaluation des autres risques du Pilier 2",
          "norme": "13.2 Évaluation des risques dans le cadre de la mission",
          "styleKind": "design",
          "command": "[Commande no] = 114\n[Logiciel] = E-risk management\n[Phase] = 20. Identification et quantification des risques (ICAAP)\n[Etape de mission] = Évaluation des autres risques du Pilier 2\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Quantification du risque de taux du portefeuille bancaire\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Stratégique, réputation, conformité, modèle, SI (n° 54, 74)\n[Modele] : Risque, Méthode d'évaluation, Niveau, Capital interne, Commentaire\n[Document etape sequentiel] = Cartographie des risques thématiques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cartographie des risques thématiques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 13.2 Évaluation des risques dans le cadre de la mission\n[Documents [Contexte data]] = Cartographie des risques thématiques, Inventaire des modèles, Incidents SI, Plan stratégique, Cartographie des risques, Base des incidents et pertes, Rapport ICAAP N-1"
        },
        {
          "id": "allocation-du-capital-interne-par-risque-et-par-ligne-de-metier",
          "label": "Allocation du capital interne par risque et par ligne de métier",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 115\n[Logiciel] = E-risk management\n[Phase] = 20. Identification et quantification des risques (ICAAP)\n[Etape de mission] = Allocation du capital interne par risque et par ligne de métier\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Évaluation des autres risques du Pilier 2\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Base du capital interne requis\n[Modele] : Ligne de métier, Risque, Capital interne, Part du total, Rendement ajusté\n[Document etape sequentiel] = Quantifications des risques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Quantifications par risque\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Quantifications par risque, Comptabilité analytique, Plan stratégique, Fonds propres, Cartographie des risques, Base des incidents et pertes, Rapport ICAAP N-1"
        },
        {
          "id": "agregation-des-risques-et-traitement-de-la-diversification",
          "label": "Agrégation des risques et traitement de la diversification",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 116\n[Logiciel] = E-risk management\n[Phase] = 20. Identification et quantification des risques (ICAAP)\n[Etape de mission] = Agrégation des risques et traitement de la diversification\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Allocation du capital interne par risque et par ligne de métier\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Hypothèses prudentes de corrélation, justifiées et documentées\n[Modele] : Risque, Capital individuel, Corrélation, Bénéfice de diversification, Capital agrégé\n[Document etape sequentiel] = Allocation du capital interne\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Allocation du capital interne\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Allocation du capital interne, Registre des hypothèses, Matrice de corrélation, Rapport ICAAP N-1, Cartographie des risques, Base des incidents et pertes"
        }
      ]
    },
    {
      "id": "21-fonds-propres-et-planification-du-capital",
      "label": "21. Fonds propres et planification du capital",
      "etapes": [
        {
          "id": "composition-des-fonds-propres-base-complementaires-et-deductions",
          "label": "Composition des fonds propres (base, complémentaires) et déductions",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 117\n[Logiciel] = E-risk management\n[Phase] = 21. Fonds propres et planification du capital\n[Etape de mission] = Composition des fonds propres (base, complémentaires) et déductions\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Agrégation des risques et traitement de la diversification\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Capital disponible (n° 65)\n[Modele] : Élément, Catégorie, Montant, Déduction, Montant retenu\n[Document etape sequentiel] = Bilan, Capital et réserves\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Bilan\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Bilan, Capital social et réserves, Dettes subordonnées, Textes prudentiels, Plan stratégique, Fonds propres, Rapport ICAAP N-1"
        },
        {
          "id": "rapprochement-capital-disponible-et-capital-requis",
          "label": "Rapprochement capital disponible et capital requis",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 118\n[Logiciel] = E-risk management\n[Phase] = 21. Fonds propres et planification du capital\n[Etape de mission] = Rapprochement capital disponible et capital requis\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Composition des fonds propres (base, complémentaires) et déductions\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Vérifie que les fonds propres couvrent tous les risques (n° 65)\n[Modele] : Risque, Capital requis, Capital disponible, Excédent ou insuffisance, Commentaire\n[Document etape sequentiel] = Composition des fonds propres, Allocation du capital\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Composition des fonds propres\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Composition des fonds propres, Allocation du capital interne, Exigences réglementaires, Rapport ICAAP N-1, Plan stratégique, Fonds propres"
        },
        {
          "id": "plan-de-capital-sur-3-ans-scenario-central",
          "label": "Plan de capital sur 3 ans (scénario central)",
          "norme": "9.4 Plan d'audit interne",
          "styleKind": "design",
          "command": "[Commande no] = 119\n[Logiciel] = E-risk management\n[Phase] = 21. Fonds propres et planification du capital\n[Etape de mission] = Plan de capital sur 3 ans (scénario central)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Rapprochement capital disponible et capital requis\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Cohérent avec le plan stratégique (n° 57, 65)\n[Modele] : Année, Fonds propres, Actifs pondérés, Ratio projeté, Exigence, Marge\n[Document etape sequentiel] = Plan stratégique, Budget\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Plan stratégique\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 9.4 Plan d'audit interne\n[Documents [Contexte data]] = Plan stratégique, Budget pluriannuel, Projection de résultat, Composition des fonds propres, Fonds propres, Rapport ICAAP N-1"
        },
        {
          "id": "projection-du-resultat-de-la-distribution-et-de-la-croissance-des-actifs-ponderes",
          "label": "Projection du résultat, de la distribution et de la croissance des actifs pondérés",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 120\n[Logiciel] = E-risk management\n[Phase] = 21. Fonds propres et planification du capital\n[Etape de mission] = Projection du résultat, de la distribution et de la croissance des actifs pondérés\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Plan de capital sur 3 ans (scénario central)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Alimente le plan de capital\n[Modele] : Année, Résultat, Distribution, Croissance des actifs, Actifs pondérés projetés\n[Document etape sequentiel] = Budget, Plan stratégique\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Budget pluriannuel\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Budget pluriannuel, Politique de distribution, Plan de croissance, Résultats historiques, Plan stratégique, Fonds propres, Rapport ICAAP N-1"
        },
        {
          "id": "marge-de-man-uvre-par-rapport-aux-seuils-et-aux-coussins",
          "label": "Marge de manœuvre par rapport aux seuils et aux coussins",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 121\n[Logiciel] = E-risk management\n[Phase] = 21. Fonds propres et planification du capital\n[Etape de mission] = Marge de manœuvre par rapport aux seuils et aux coussins\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Projection du résultat, de la distribution et de la croissance des actifs pondérés\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Distance aux seuils réglementaires et internes (n° 77)\n[Modele] : Ratio, Seuil réglementaire, Seuil interne, Niveau projeté, Marge\n[Document etape sequentiel] = Plan de capital\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Plan de capital\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Plan de capital, Seuils réglementaires, Coussins applicables, Cadre d'appétence, Plan stratégique, Fonds propres, Rapport ICAAP N-1"
        },
        {
          "id": "plan-d-actions-de-generation-de-capital",
          "label": "Plan d'actions de génération de capital",
          "norme": "14.4 Recommandations et plans d'action",
          "styleKind": "simple",
          "command": "[Commande no] = 122\n[Logiciel] = E-risk management\n[Phase] = 21. Fonds propres et planification du capital\n[Etape de mission] = Plan d'actions de génération de capital\n[Nature de [Etape de mission]] = [Recos]\n[Style de [Etape de mission]] = Recos\n[Etape précédente] = Marge de manœuvre par rapport aux seuils et aux coussins\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Options de renforcement : mise en réserve, émission, optimisation des actifs pondérés. La décision revient aux organes de gouvernance\n[Modele] : Option, Impact sur les fonds propres, Délai, Coût, Responsable, Décision attendue\n[Document etape sequentiel] = Marge de manœuvre, Plan de capital\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Marge de manœuvre\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.4 Recommandations et plans d'action\n[Documents [Contexte data]] = Marge de manœuvre, Plan de capital, Politique de distribution, Marché des fonds propres, Plan stratégique, Fonds propres, Rapport ICAAP N-1"
        },
        {
          "id": "rapport-icaap-detaille-par-chapitre",
          "label": "Rapport ICAAP détaillé par chapitre",
          "norme": "11.3 Communication des résultats",
          "styleKind": "document",
          "command": "[Commande no] = 123\n[Logiciel] = E-risk management\n[Phase] = 21. Fonds propres et planification du capital\n[Etape de mission] = Rapport ICAAP détaillé par chapitre\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Plan d'actions de génération de capital\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Développe la trame de l'étape 88 : profil de risque, capital, scénarios, conclusions (n° 65, 80)\n[Modele] : Chapitre, Profil de risque, Capital, Scénarios, Conclusion\n[Document etape sequentiel] = Trame ICAAP, Quantifications des risques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Trame ICAAP\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 11.3 Communication des résultats\n[Documents [Contexte data]] = Trame ICAAP, Quantifications des risques, Plan de capital, Résultats des stress tests, Plan stratégique, Fonds propres, Rapport ICAAP N-1"
        },
        {
          "id": "synthese-icaap-pour-le-conseil-d-administration",
          "label": "Synthèse ICAAP pour le conseil d'administration",
          "norme": "8.1 Relation avec le Conseil",
          "styleKind": "document",
          "command": "[Commande no] = 124\n[Logiciel] = E-risk management\n[Phase] = 21. Fonds propres et planification du capital\n[Etape de mission] = Synthèse ICAAP pour le conseil d'administration\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Rapport ICAAP détaillé par chapitre\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Écarts, décisions attendues, sans chiffres non validés (n° 51)\n[Modele] : Chapitre, Profil de risque, Écart, Décision attendue, Échéance\n[Document etape sequentiel] = Rapport ICAAP détaillé\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Rapport ICAAP détaillé\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 8.1 Relation avec le Conseil\n[Documents [Contexte data]] = Rapport ICAAP détaillé, Déclaration d'appétence, PV du conseil précédent, Plan de capital, Plan stratégique, Fonds propres, Rapport ICAAP N-1"
        }
      ]
    },
    {
      "id": "22-ratios-prudentiels",
      "label": "22. Ratios prudentiels",
      "etapes": [
        {
          "id": "calcul-des-actifs-ponderes-du-risque-de-credit-par-classe-d-exposition",
          "label": "Calcul des actifs pondérés du risque de crédit par classe d'exposition",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 125\n[Logiciel] = E-risk management\n[Phase] = 22. Ratios prudentiels\n[Etape de mission] = Calcul des actifs pondérés du risque de crédit par classe d'exposition\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Synthèse ICAAP pour le conseil d'administration\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Base du ratio de solvabilité (n° 76)\n[Modele] : Classe d'exposition, Exposition nette, Pondération, Actif pondéré, Atténuation\n[Document etape sequentiel] = État des engagements, Balance\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de État des engagements\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = État des engagements, Balance générale, Garanties éligibles, Textes prudentiels, Déclarations N-1"
        },
        {
          "id": "calcul-des-exigences-de-fonds-propres-au-titre-du-risque-operationnel-et-du-marche",
          "label": "Calcul des exigences de fonds propres au titre du risque opérationnel et du marché",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 126\n[Logiciel] = E-risk management\n[Phase] = 22. Ratios prudentiels\n[Etape de mission] = Calcul des exigences de fonds propres au titre du risque opérationnel et du marché\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Calcul des actifs pondérés du risque de crédit par classe d'exposition\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Complète le dénominateur du ratio (n° 76)\n[Modele] : Risque, Méthode, Assiette, Coefficient, Exigence de fonds propres\n[Document etape sequentiel] = Produit net bancaire, Positions de marché\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Produit net bancaire sur 3 ans\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Produit net bancaire sur 3 ans, Positions de marché, Textes prudentiels, Calculs N-1, Balance générale, Déclarations N-1"
        },
        {
          "id": "ratio-de-solvabilite-base-categorie-1-total",
          "label": "Ratio de solvabilité (base, catégorie 1, total)",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 127\n[Logiciel] = E-risk management\n[Phase] = 22. Ratios prudentiels\n[Etape de mission] = Ratio de solvabilité (base, catégorie 1, total)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Calcul des exigences de fonds propres au titre du risque opérationnel et du marché\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Calcul, comparaison aux seuils et simulation (n° 76)\n[Modele] : Ratio, Numérateur, Dénominateur, Valeur, Seuil, Écart\n[Document etape sequentiel] = Actifs pondérés, Fonds propres\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Actifs pondérés\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Actifs pondérés, Fonds propres, Seuils réglementaires, Ratios N-1, Balance générale, Textes prudentiels, Déclarations N-1"
        },
        {
          "id": "ratio-de-levier",
          "label": "Ratio de levier",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 128\n[Logiciel] = E-risk management\n[Phase] = 22. Ratios prudentiels\n[Etape de mission] = Ratio de levier\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Ratio de solvabilité (base, catégorie 1, total)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Fonds propres rapportés à l'exposition totale (n° 76)\n[Modele] : Poste, Exposition bilan, Exposition hors-bilan, Fonds propres de base, Ratio\n[Document etape sequentiel] = Bilan, Hors-bilan\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Bilan\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Bilan, Hors-bilan, Fonds propres de base, Textes prudentiels, Balance générale, Déclarations N-1"
        },
        {
          "id": "ratio-de-division-des-risques-et-grands-risques",
          "label": "Ratio de division des risques et grands risques",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 129\n[Logiciel] = E-risk management\n[Phase] = 22. Ratios prudentiels\n[Etape de mission] = Ratio de division des risques et grands risques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Ratio de levier\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Agrégation des groupes de clients liés (n° 78)\n[Modele] : Groupe de clients, Engagement, % des fonds propres, Limite, Dépassement\n[Document etape sequentiel] = Groupes de clients liés, État des engagements\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Groupes de clients liés\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Groupes de clients liés, État des engagements, Fonds propres, Limites réglementaires, Balance générale, Textes prudentiels, Déclarations N-1"
        },
        {
          "id": "limite-des-engagements-aux-apparentes-et-dirigeants",
          "label": "Limite des engagements aux apparentés et dirigeants",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 130\n[Logiciel] = E-risk management\n[Phase] = 22. Ratios prudentiels\n[Etape de mission] = Limite des engagements aux apparentés et dirigeants\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Ratio de division des risques et grands risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Contrôle préalable à l'octroi (n° 84)\n[Modele] : Bénéficiaire, Lien, Engagement, % des fonds propres, Limite, Autorisation du conseil\n[Document etape sequentiel] = Registre des apparentés\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Registre des apparentés\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Registre des apparentés, État des engagements, PV du conseil d'administration, Fonds propres, Balance générale, Textes prudentiels, Déclarations N-1"
        },
        {
          "id": "ratio-de-liquidite-a-court-terme-lcr",
          "label": "Ratio de liquidité à court terme (LCR)",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 131\n[Logiciel] = E-risk management\n[Phase] = 22. Ratios prudentiels\n[Etape de mission] = Ratio de liquidité à court terme (LCR)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Limite des engagements aux apparentés et dirigeants\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Calcul à partir des flux et des actifs liquides (n° 77)\n[Modele] : Poste, Montant, Taux de décote ou de sortie, Montant pondéré, LCR\n[Document etape sequentiel] = Actifs liquides, Flux de trésorerie à 30 jours\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Inventaire des actifs liquides\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Inventaire des actifs liquides, Flux à 30 jours, Dépôts par catégorie, Textes prudentiels, Balance générale, Déclarations N-1"
        },
        {
          "id": "ratio-de-liquidite-a-long-terme-nsfr",
          "label": "Ratio de liquidité à long terme (NSFR)",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 132\n[Logiciel] = E-risk management\n[Phase] = 22. Ratios prudentiels\n[Etape de mission] = Ratio de liquidité à long terme (NSFR)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Ratio de liquidité à court terme (LCR)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Financement stable disponible et requis (n° 77)\n[Modele] : Poste, Montant, Facteur de stabilité, Financement disponible, Financement requis\n[Document etape sequentiel] = Bilan par échéance\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Bilan par échéance\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Bilan par échéance, Ressources stables, Emplois à long terme, Textes prudentiels, Balance générale, Déclarations N-1"
        },
        {
          "id": "coefficient-de-couverture-des-emplois-a-moyen-et-long-terme-par-des-ressources-stables",
          "label": "Coefficient de couverture des emplois à moyen et long terme par des ressources stables",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 133\n[Logiciel] = E-risk management\n[Phase] = 22. Ratios prudentiels\n[Etape de mission] = Coefficient de couverture des emplois à moyen et long terme par des ressources stables\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Ratio de liquidité à long terme (NSFR)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Ratio de structure du dispositif UMOA (n° 77)\n[Modele] : Emplois MLT, Ressources stables, Coefficient, Seuil, Écart\n[Document etape sequentiel] = Bilan par échéance\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Bilan par échéance\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Bilan par échéance, Ressources stables, Emplois à moyen et long terme, Dispositif prudentiel UMOA, Balance générale, Textes prudentiels, Déclarations N-1"
        },
        {
          "id": "limites-sur-immobilisations-participations-et-transformation",
          "label": "Limites sur immobilisations, participations et transformation",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 134\n[Logiciel] = E-risk management\n[Phase] = 22. Ratios prudentiels\n[Etape de mission] = Limites sur immobilisations, participations et transformation\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Coefficient de couverture des emplois à moyen et long terme par des ressources stables\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Contrôles de structure du bilan\n[Modele] : Limite, Base de calcul, Montant, Seuil, Écart\n[Document etape sequentiel] = Bilan, Fonds propres\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Bilan\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Bilan, Fonds propres, Fichier des immobilisations, Portefeuille de participations, Balance générale, Textes prudentiels, Déclarations N-1"
        },
        {
          "id": "ratios-de-qualite-d-actifs-creances-douteuses-couverture-cout-du-risque",
          "label": "Ratios de qualité d'actifs (créances douteuses, couverture, coût du risque)",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 135\n[Logiciel] = E-risk management\n[Phase] = 22. Ratios prudentiels\n[Etape de mission] = Ratios de qualité d'actifs (créances douteuses, couverture, coût du risque)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Limites sur immobilisations, participations et transformation\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Lien avec le déclassement et les provisions (n° 23, 26)\n[Modele] : Ratio, Numérateur, Dénominateur, Valeur, Seuil, Tendance\n[Document etape sequentiel] = Portefeuille de crédit, Provisions\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Portefeuille de crédit\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Portefeuille de crédit, Provisions constituées, Créances déclassées, Politique de déclassement, Balance générale, Textes prudentiels, Déclarations N-1"
        },
        {
          "id": "tableau-de-bord-des-ratios-et-alertes-anticipees",
          "label": "Tableau de bord des ratios et alertes anticipées",
          "norme": "12.2 Mesure de la performance",
          "styleKind": "design",
          "command": "[Commande no] = 136\n[Logiciel] = E-risk management\n[Phase] = 22. Ratios prudentiels\n[Etape de mission] = Tableau de bord des ratios et alertes anticipées\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Ratios de qualité d'actifs (créances douteuses, couverture, coût du risque)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Un ratio proche du seuil déclenche une alerte interne (n° 77)\n[Modele] : Ratio, Valeur, Seuil réglementaire, Seuil d'alerte, Marge, Statut\n[Document etape sequentiel] = Calculs des ratios\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Ratios calculés\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 12.2 Mesure de la performance\n[Documents [Contexte data]] = Ratios calculés, Seuils réglementaires, Seuils d'alerte internes, Ratios N-1, Balance générale, Textes prudentiels, Déclarations N-1"
        },
        {
          "id": "simulation-d-impact-d-une-operation-sur-les-ratios",
          "label": "Simulation d'impact d'une opération sur les ratios",
          "norme": "13.2 Évaluation des risques dans le cadre de la mission",
          "styleKind": "design",
          "command": "[Commande no] = 137\n[Logiciel] = E-risk management\n[Phase] = 22. Ratios prudentiels\n[Etape de mission] = Simulation d'impact d'une opération sur les ratios\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Tableau de bord des ratios et alertes anticipées\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Gros crédit, distribution de dividendes, acquisition, nouveau produit (n° 91)\n[Modele] : Opération, Ratio avant, Impact, Ratio après, Seuil, Conclusion\n[Document etape sequentiel] = Tableau des ratios, Dossier de l'opération\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Tableau des ratios\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 13.2 Évaluation des risques dans le cadre de la mission\n[Documents [Contexte data]] = Tableau des ratios, Dossier de l'opération, Plan de capital, Seuils réglementaires, Balance générale, Textes prudentiels, Déclarations N-1"
        },
        {
          "id": "rapprochement-des-ratios-avec-la-balance-et-la-comptabilite",
          "label": "Rapprochement des ratios avec la balance et la comptabilité",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 138\n[Logiciel] = E-risk management\n[Phase] = 22. Ratios prudentiels\n[Etape de mission] = Rapprochement des ratios avec la balance et la comptabilité\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Simulation d'impact d'une opération sur les ratios\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Cohérence avant déclaration (n° 76, 89)\n[Modele] : Rubrique, Montant ratio, Montant comptable, Écart, Explication\n[Document etape sequentiel] = Balance générale, Calculs des ratios\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Balance générale\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Balance générale, Grand-Livre, Calculs des ratios, États financiers, Textes prudentiels, Déclarations N-1"
        },
        {
          "id": "pre-remplissage-de-la-declaration-prudentielle-format-du-regulateur",
          "label": "Pré-remplissage de la déclaration prudentielle (format du régulateur)",
          "norme": "14.6 Documentation relative à la mission",
          "styleKind": "design",
          "command": "[Commande no] = 139\n[Logiciel] = E-risk management\n[Phase] = 22. Ratios prudentiels\n[Etape de mission] = Pré-remplissage de la déclaration prudentielle (format du régulateur)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Rapprochement des ratios avec la balance et la comptabilité\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Respect des formats, du périmètre et des délais. La validation et l'envoi restent humains (n° 76)\n[Modele] : Rubrique, Code déclaratif, Montant, Source, Contrôle de cohérence\n[Document etape sequentiel] = Calculs des ratios, Modèle de déclaration\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Modèle de déclaration du régulateur\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 40\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.6 Documentation relative à la mission\n[Documents [Contexte data]] = Modèle de déclaration du régulateur, Calculs des ratios, Balance générale, Instructions de remplissage, Textes prudentiels, Déclarations N-1"
        },
        {
          "id": "controle-qualite-avant-transmission-au-regulateur",
          "label": "Contrôle qualité avant transmission au régulateur",
          "norme": "8.3 Qualité",
          "styleKind": "simple",
          "command": "[Commande no] = 140\n[Logiciel] = E-risk management\n[Phase] = 22. Ratios prudentiels\n[Etape de mission] = Contrôle qualité avant transmission au régulateur\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modele simple\n[Etape précédente] = Pré-remplissage de la déclaration prudentielle (format du régulateur)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Check-list : exhaustivité, signes, totaux, délais (n° 76, 81)\n[Modele] : Point de contrôle, Critère, Résultat, Anomalie, Correction\n[Document etape sequentiel] = Déclaration prudentielle\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Déclaration prudentielle\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 8.3 Qualité\n[Documents [Contexte data]] = Déclaration prudentielle, Règles de contrôle du régulateur, Balance générale, Déclarations N-1, Textes prudentiels"
        }
      ]
    },
    {
      "id": "23-stress-tests",
      "label": "23. Stress tests",
      "etapes": [
        {
          "id": "scenarios-macroeconomiques-central-defavorable-severe",
          "label": "Scénarios macroéconomiques (central, défavorable, sévère)",
          "norme": "9.4 Plan d'audit interne",
          "styleKind": "design",
          "command": "[Commande no] = 141\n[Logiciel] = E-risk management\n[Phase] = 23. Stress tests\n[Etape de mission] = Scénarios macroéconomiques (central, défavorable, sévère)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Contrôle qualité avant transmission au régulateur\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Chocs extrêmes mais plausibles (n° 39, 67)\n[Modele] : Scénario, Variable macro, Choc, Horizon, Probabilité qualitative\n[Document etape sequentiel] = Programme annuel de stress tests\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Programme annuel de stress tests\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 9.4 Plan d'audit interne\n[Documents [Contexte data]] = Programme annuel de stress tests, Hypothèses macroéconomiques, Scénarios du régulateur, Historique de crises, Résultats des stress tests N-1, Cadre d'appétence, Plan de capital"
        },
        {
          "id": "scenarios-sectoriels-et-geographiques",
          "label": "Scénarios sectoriels et géographiques",
          "norme": "9.4 Plan d'audit interne",
          "styleKind": "design",
          "command": "[Commande no] = 142\n[Logiciel] = E-risk management\n[Phase] = 23. Stress tests\n[Etape de mission] = Scénarios sectoriels et géographiques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Scénarios macroéconomiques (central, défavorable, sévère)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Chocs sur les secteurs et zones où l'entité est concentrée (n° 24, 40)\n[Modele] : Secteur ou zone, Part du portefeuille, Choc, Hypothèse, Impact attendu\n[Document etape sequentiel] = Portefeuille par secteur et zone\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Portefeuille par secteur et zone\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 9.4 Plan d'audit interne\n[Documents [Contexte data]] = Portefeuille par secteur et zone, Concentration par secteur, Études sectorielles, Événements passés, Résultats des stress tests N-1, Cadre d'appétence, Plan de capital"
        },
        {
          "id": "stress-test-de-credit-defaut-migrations-valeur-des-garanties",
          "label": "Stress test de crédit (défaut, migrations, valeur des garanties)",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 143\n[Logiciel] = E-risk management\n[Phase] = 23. Stress tests\n[Etape de mission] = Stress test de crédit (défaut, migrations, valeur des garanties)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Scénarios sectoriels et géographiques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Impact sur provisions et capital (n° 39, 40)\n[Modele] : Scénario, Taux de défaut, Migration, Valeur des garanties, Provision additionnelle, Impact capital\n[Document etape sequentiel] = Scénarios macroéconomiques, Portefeuille de crédit\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Scénarios macroéconomiques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Scénarios macroéconomiques, État des engagements, Valeur des garanties, Taux de défaut historiques, Résultats des stress tests N-1, Cadre d'appétence, Plan de capital"
        },
        {
          "id": "stress-test-de-concentration-defaut-des-plus-grands-emprunteurs",
          "label": "Stress test de concentration (défaut des plus grands emprunteurs)",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 144\n[Logiciel] = E-risk management\n[Phase] = 23. Stress tests\n[Etape de mission] = Stress test de concentration (défaut des plus grands emprunteurs)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Stress test de crédit (défaut, migrations, valeur des garanties)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Perte et franchissement des limites (n° 24, 78)\n[Modele] : Emprunteur, Exposition, Défaut simulé, Perte, Ratio après choc, Limite\n[Document etape sequentiel] = Grands risques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Grands risques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Grands risques, Garanties associées, Fonds propres, Limites réglementaires, Résultats des stress tests N-1, Cadre d'appétence, Plan de capital"
        },
        {
          "id": "stress-test-de-taux-d-interet",
          "label": "Stress test de taux d'intérêt",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 145\n[Logiciel] = E-risk management\n[Phase] = 23. Stress tests\n[Etape de mission] = Stress test de taux d'intérêt\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Stress test de concentration (défaut des plus grands emprunteurs)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Chocs parallèles et non parallèles, sur le résultat et la valeur économique (n° 41, 86)\n[Modele] : Choc, Impact sur le résultat, Impact sur la valeur économique, Seuil, Conclusion\n[Document etape sequentiel] = Quantification du risque de taux\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Quantification du risque de taux\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Quantification du risque de taux, Échéanciers actif et passif, Hypothèses sur les dépôts, Chocs réglementaires, Résultats des stress tests N-1, Cadre d'appétence, Plan de capital"
        },
        {
          "id": "stress-test-de-change-et-de-marche",
          "label": "Stress test de change et de marché",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 146\n[Logiciel] = E-risk management\n[Phase] = 23. Stress tests\n[Etape de mission] = Stress test de change et de marché\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Stress test de taux d'intérêt\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Variation des positions (n° 2)\n[Modele] : Devise ou actif, Position, Choc, Perte, Impact sur les fonds propres\n[Document etape sequentiel] = Positions de marché\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Positions de change\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Positions de change, Positions de marché, Historique de volatilité, Limites de marché, Résultats des stress tests N-1, Cadre d'appétence, Plan de capital"
        },
        {
          "id": "stress-test-de-liquidite",
          "label": "Stress test de liquidité",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 147\n[Logiciel] = E-risk management\n[Phase] = 23. Stress tests\n[Etape de mission] = Stress test de liquidité\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Stress test de change et de marché\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Retrait de dépôts, tirages de lignes, perte de financement (n° 25, 66)\n[Modele] : Scénario, Retrait de dépôts, Tirage de lignes, Perte de financement, Coussin restant, Durée de survie\n[Document etape sequentiel] = Profil de liquidité\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Profil de liquidité\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Profil de liquidité, Coussin d'actifs liquides, Concentration des dépôts, Lignes de financement, Résultats des stress tests N-1, Cadre d'appétence, Plan de capital"
        },
        {
          "id": "stress-test-de-risque-operationnel-cyber-fraude-majeure-rupture-de-continuite",
          "label": "Stress test de risque opérationnel (cyber, fraude majeure, rupture de continuité)",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 148\n[Logiciel] = E-risk management\n[Phase] = 23. Stress tests\n[Etape de mission] = Stress test de risque opérationnel (cyber, fraude majeure, rupture de continuité)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Stress test de liquidité\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Perte maximale par scénario (n° 35, 87)\n[Modele] : Scénario, Fréquence, Perte maximale, Contrôle atténuant, Perte résiduelle\n[Document etape sequentiel] = Base des pertes, Cartographie des risques SI\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Base des pertes\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Base des pertes, Cartographie des risques SI et cyber, Registre des fraudes, Plan de continuité, Résultats des stress tests N-1, Cadre d'appétence, Plan de capital"
        },
        {
          "id": "stress-test-de-defaillance-d-un-tiers-critique",
          "label": "Stress test de défaillance d'un tiers critique",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 149\n[Logiciel] = E-risk management\n[Phase] = 23. Stress tests\n[Etape de mission] = Stress test de défaillance d'un tiers critique\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Stress test de risque opérationnel (cyber, fraude majeure, rupture de continuité)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Dépendance et solution de repli (n° 46, 96)\n[Modele] : Tiers, Service critique, Durée de défaillance, Impact, Solution de repli\n[Document etape sequentiel] = Cartographie des tiers\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cartographie des tiers\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Cartographie des tiers, Contrats critiques, Plans de repli, Évaluation des prestataires, Résultats des stress tests N-1, Cadre d'appétence, Plan de capital"
        },
        {
          "id": "analyse-de-sensibilite-un-facteur-a-la-fois",
          "label": "Analyse de sensibilité (un facteur à la fois)",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 150\n[Logiciel] = E-risk management\n[Phase] = 23. Stress tests\n[Etape de mission] = Analyse de sensibilité (un facteur à la fois)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Stress test de défaillance d'un tiers critique\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Identifie les variables les plus influentes\n[Modele] : Facteur, Variation, Impact sur le ratio, Impact sur le résultat, Rang\n[Document etape sequentiel] = Modèle de projection\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Modèle de projection\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Modèle de projection, Hypothèses centrales, Résultats des scénarios, Ratios de référence, Résultats des stress tests N-1, Cadre d'appétence, Plan de capital"
        },
        {
          "id": "stress-test-inverse",
          "label": "Stress test inversé",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 151\n[Logiciel] = E-risk management\n[Phase] = 23. Stress tests\n[Etape de mission] = Stress test inversé\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Analyse de sensibilité (un facteur à la fois)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Cherche les scénarios qui font franchir le seuil de solvabilité ou de liquidité\n[Modele] : Seuil visé, Facteur, Niveau de rupture, Scénario associé, Plausibilité\n[Document etape sequentiel] = Résultats des stress tests\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Résultats des stress tests\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Résultats des stress tests, Seuils réglementaires, Analyse de sensibilité, Modèle de projection, Résultats des stress tests N-1, Cadre d'appétence, Plan de capital"
        },
        {
          "id": "stress-test-integre-multi-risques",
          "label": "Stress test intégré multi-risques",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 152\n[Logiciel] = E-risk management\n[Phase] = 23. Stress tests\n[Etape de mission] = Stress test intégré multi-risques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Stress test inversé\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Effets cumulés et effet cascade sur ratios et résultat (n° 39)\n[Modele] : Scénario, Risque touché, Impact individuel, Effet cascade, Impact cumulé, Ratio final\n[Document etape sequentiel] = Stress tests par risque\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Stress tests par risque\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Stress tests par risque, Interdépendance des risques, Plan de capital, Scénarios macroéconomiques, Résultats des stress tests N-1, Cadre d'appétence"
        },
        {
          "id": "calibrage-et-back-testing-des-chocs",
          "label": "Calibrage et back-testing des chocs",
          "norme": "13.4 Critères d'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 153\n[Logiciel] = E-risk management\n[Phase] = 23. Stress tests\n[Etape de mission] = Calibrage et back-testing des chocs\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Stress test intégré multi-risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Compare les chocs aux événements passés pour crédibiliser les scénarios\n[Modele] : Choc, Événement passé, Ampleur observée, Écart, Ajustement\n[Document etape sequentiel] = Scénarios, Historique d'événements\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Scénarios retenus\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 13.4 Critères d'évaluation\n[Documents [Contexte data]] = Scénarios retenus, Historique d'événements, Séries de données historiques, Rapports de validation, Résultats des stress tests N-1, Cadre d'appétence, Plan de capital"
        },
        {
          "id": "rapport-de-resultats-des-stress-tests",
          "label": "Rapport de résultats des stress tests",
          "norme": "11.3 Communication des résultats",
          "styleKind": "document",
          "command": "[Commande no] = 154\n[Logiciel] = E-risk management\n[Phase] = 23. Stress tests\n[Etape de mission] = Rapport de résultats des stress tests\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Calibrage et back-testing des chocs\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Résultats par scénario, ratios post-choc et conclusions (n° 39)\n[Modele] : Chapitre, Scénario, Résultat, Ratio post-choc, Conclusion\n[Document etape sequentiel] = Résultats des stress tests\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Résultats des stress tests\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 11.3 Communication des résultats\n[Documents [Contexte data]] = Résultats des stress tests, Seuils réglementaires, Cadre d'appétence, Rapport N-1, Résultats des stress tests N-1, Plan de capital"
        },
        {
          "id": "plan-d-actions-de-gestion-post-stress",
          "label": "Plan d'actions de gestion post-stress",
          "norme": "14.4 Recommandations et plans d'action",
          "styleKind": "simple",
          "command": "[Commande no] = 155\n[Logiciel] = E-risk management\n[Phase] = 23. Stress tests\n[Etape de mission] = Plan d'actions de gestion post-stress\n[Nature de [Etape de mission]] = [Recos]\n[Style de [Etape de mission]] = Recos\n[Etape précédente] = Rapport de résultats des stress tests\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Actions à décider si un seuil est franchi\n[Modele] : Seuil franchi, Action, Responsable, Délai, Coût, Décision attendue\n[Document etape sequentiel] = Rapport de résultats des stress tests\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Rapport de résultats des stress tests\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.4 Recommandations et plans d'action\n[Documents [Contexte data]] = Rapport de résultats des stress tests, Plan d'actions de génération de capital, Plan de financement d'urgence, Cadre d'appétence, Résultats des stress tests N-1, Plan de capital"
        }
      ]
    },
    {
      "id": "24-ilaap-liquidite-et-financement",
      "label": "24. ILAAP, liquidité et financement",
      "etapes": [
        {
          "id": "gouvernance-et-methodologie-ilaap",
          "label": "Gouvernance et méthodologie ILAAP",
          "norme": "9.3 Méthodologies",
          "styleKind": "document",
          "command": "[Commande no] = 156\n[Logiciel] = E-risk management\n[Phase] = 24. ILAAP, liquidité et financement\n[Etape de mission] = Gouvernance et méthodologie ILAAP\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Plan d'actions de gestion post-stress\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Périmètre, rôles et fréquence (n° 66)\n[Modele] : Chapitre, Périmètre, Rôle, Fréquence, Validation\n[Document etape sequentiel] = Politique de gestion des risques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Politique de gestion de la liquidité\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 9.3 Méthodologies\n[Documents [Contexte data]] = Politique de gestion de la liquidité, Textes prudentiels, Organigramme ALM, Rapport ILAAP N-1, Échéanciers actif et passif"
        },
        {
          "id": "profil-de-liquidite-et-gap-d-echeances-contractuel-et-comportemental",
          "label": "Profil de liquidité et gap d'échéances (contractuel et comportemental)",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 157\n[Logiciel] = E-risk management\n[Phase] = 24. ILAAP, liquidité et financement\n[Etape de mission] = Profil de liquidité et gap d'échéances (contractuel et comportemental)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Gouvernance et méthodologie ILAAP\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Adéquation emplois / ressources par tranche (n° 25)\n[Modele] : Tranche d'échéance, Emplois, Ressources, Gap contractuel, Gap comportemental, Cumul\n[Document etape sequentiel] = Échéanciers actif et passif\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Échéanciers actif et passif\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Échéanciers actif et passif, Hypothèses comportementales, Bilan par échéance, Rapports ALM, Textes prudentiels, Rapport ILAAP N-1"
        },
        {
          "id": "hypotheses-comportementales-sur-les-depots-a-vue",
          "label": "Hypothèses comportementales sur les dépôts à vue",
          "norme": "14.6 Documentation relative à la mission",
          "styleKind": "simple",
          "command": "[Commande no] = 158\n[Logiciel] = E-risk management\n[Phase] = 24. ILAAP, liquidité et financement\n[Etape de mission] = Hypothèses comportementales sur les dépôts à vue\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modele simple\n[Etape précédente] = Profil de liquidité et gap d'échéances (contractuel et comportemental)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Stabilité et écoulement, à documenter (n° 86)\n[Modele] : Catégorie de dépôts, Part stable, Taux d'écoulement, Source, Justification, Revue\n[Document etape sequentiel] = Historique des dépôts\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Historique des dépôts\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.6 Documentation relative à la mission\n[Documents [Contexte data]] = Historique des dépôts, Études de stabilité, Registre des hypothèses, Rapport ILAAP N-1, Échéanciers actif et passif, Textes prudentiels"
        },
        {
          "id": "coussin-d-actifs-liquides-de-qualite",
          "label": "Coussin d'actifs liquides de qualité",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 159\n[Logiciel] = E-risk management\n[Phase] = 24. ILAAP, liquidité et financement\n[Etape de mission] = Coussin d'actifs liquides de qualité\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Hypothèses comportementales sur les dépôts à vue\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Inventaire, décote et disponibilité (n° 3)\n[Modele] : Actif, Qualité, Montant, Décote, Disponibilité, Montant retenu\n[Document etape sequentiel] = Inventaire des actifs liquides\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Inventaire des actifs liquides\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Inventaire des actifs liquides, Titres éligibles, Conventions de mise en pension, Textes prudentiels, Échéanciers actif et passif, Rapport ILAAP N-1"
        },
        {
          "id": "plan-de-financement-et-diversification-des-sources",
          "label": "Plan de financement et diversification des sources",
          "norme": "9.4 Plan d'audit interne",
          "styleKind": "design",
          "command": "[Commande no] = 160\n[Logiciel] = E-risk management\n[Phase] = 24. ILAAP, liquidité et financement\n[Etape de mission] = Plan de financement et diversification des sources\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Coussin d'actifs liquides de qualité\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Concentration par déposant et contrepartie\n[Modele] : Source de financement, Montant, Part du total, Échéance, Concentration, Plan\n[Document etape sequentiel] = Ressources par source\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Ressources par source\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 9.4 Plan d'audit interne\n[Documents [Contexte data]] = Ressources par source, Plus grands déposants, Lignes de refinancement, Plan stratégique, Échéanciers actif et passif, Textes prudentiels, Rapport ILAAP N-1"
        },
        {
          "id": "indicateurs-d-alerte-precoce-de-liquidite",
          "label": "Indicateurs d'alerte précoce de liquidité",
          "norme": "12.2 Mesure de la performance",
          "styleKind": "design",
          "command": "[Commande no] = 161\n[Logiciel] = E-risk management\n[Phase] = 24. ILAAP, liquidité et financement\n[Etape de mission] = Indicateurs d'alerte précoce de liquidité\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Plan de financement et diversification des sources\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Seuils d'alerte et critiques (n° 3, 20)\n[Modele] : Indicateur, Valeur, Seuil d'alerte, Seuil critique, Tendance, Action\n[Document etape sequentiel] = Base des KRI\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Base des KRI de liquidité\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 12.2 Mesure de la performance\n[Documents [Contexte data]] = Base des KRI de liquidité, Position de trésorerie, Seuils validés, Historique des tensions, Échéanciers actif et passif, Textes prudentiels, Rapport ILAAP N-1"
        },
        {
          "id": "plan-de-financement-d-urgence",
          "label": "Plan de financement d'urgence",
          "norme": "14.4 Recommandations et plans d'action",
          "styleKind": "document",
          "command": "[Commande no] = 162\n[Logiciel] = E-risk management\n[Phase] = 24. ILAAP, liquidité et financement\n[Etape de mission] = Plan de financement d'urgence\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Indicateurs d'alerte précoce de liquidité\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Sources de financement et déclencheurs d'activation (n° 68)\n[Modele] : Chapitre, Source de financement, Déclencheur, Délai de mobilisation, Montant mobilisable\n[Document etape sequentiel] = Indicateurs d'alerte, Coussin d'actifs liquides\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Indicateurs d'alerte précoce\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.4 Recommandations et plans d'action\n[Documents [Contexte data]] = Indicateurs d'alerte précoce, Coussin d'actifs liquides, Accords de financement, Plan de gestion de crise, Échéanciers actif et passif, Textes prudentiels, Rapport ILAAP N-1"
        },
        {
          "id": "exercice-de-test-du-plan-de-financement-d-urgence",
          "label": "Exercice de test du plan de financement d'urgence",
          "norme": "9.4 Plan d'audit interne",
          "styleKind": "design",
          "command": "[Commande no] = 163\n[Logiciel] = E-risk management\n[Phase] = 24. ILAAP, liquidité et financement\n[Etape de mission] = Exercice de test du plan de financement d'urgence\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Plan de financement d'urgence\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Scénario, rôles et grille d'évaluation (n° 68)\n[Modele] : Heure, Événement injecté, Acteur, Réaction attendue, Critère d'évaluation\n[Document etape sequentiel] = Plan de financement d'urgence\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Plan de financement d'urgence\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 9.4 Plan d'audit interne\n[Documents [Contexte data]] = Plan de financement d'urgence, Composition de la cellule de liquidité, Scénarios de crise, Retour d'expérience précédent, Échéanciers actif et passif, Textes prudentiels, Rapport ILAAP N-1"
        },
        {
          "id": "rapport-ilaap-detaille",
          "label": "Rapport ILAAP détaillé",
          "norme": "11.3 Communication des résultats",
          "styleKind": "document",
          "command": "[Commande no] = 164\n[Logiciel] = E-risk management\n[Phase] = 24. ILAAP, liquidité et financement\n[Etape de mission] = Rapport ILAAP détaillé\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Exercice de test du plan de financement d'urgence\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Capacité à faire face aux besoins en situation de stress (n° 66, 80)\n[Modele] : Chapitre, Profil de liquidité, Stress, Plan d'urgence, Conclusion\n[Document etape sequentiel] = Profil de liquidité, Stress test de liquidité\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Profil de liquidité\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 11.3 Communication des résultats\n[Documents [Contexte data]] = Profil de liquidité, Stress test de liquidité, Plan de financement d'urgence, Rapport ILAAP N-1, Échéanciers actif et passif, Textes prudentiels"
        }
      ]
    },
    {
      "id": "25-plan-de-retablissement",
      "label": "25. Plan de rétablissement",
      "etapes": [
        {
          "id": "indicateurs-de-retablissement-et-seuils",
          "label": "Indicateurs de rétablissement et seuils",
          "norme": "12.2 Mesure de la performance",
          "styleKind": "design",
          "command": "[Commande no] = 165\n[Logiciel] = E-risk management\n[Phase] = 25. Plan de rétablissement\n[Etape de mission] = Indicateurs de rétablissement et seuils\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Rapport ILAAP détaillé\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Niveaux d'alerte avant dégradation grave\n[Modele] : Indicateur, Catégorie, Seuil d'alerte, Seuil de rétablissement, Fréquence\n[Document etape sequentiel] = Cadre d'appétence, Ratios prudentiels\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cadre d'appétence\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 12.2 Mesure de la performance\n[Documents [Contexte data]] = Cadre d'appétence, Tableau des ratios, Indicateurs de liquidité, Textes sur le rétablissement, Plan de capital, Plan de financement d'urgence"
        },
        {
          "id": "options-de-retablissement-et-analyse-de-faisabilite",
          "label": "Options de rétablissement et analyse de faisabilité",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 166\n[Logiciel] = E-risk management\n[Phase] = 25. Plan de rétablissement\n[Etape de mission] = Options de rétablissement et analyse de faisabilité\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Indicateurs de rétablissement et seuils\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Capital, liquidité, cession d'actifs, réduction de risques\n[Modele] : Option, Effet attendu, Délai, Faisabilité, Obstacle, Coût\n[Document etape sequentiel] = Plan de capital, Plan de financement d'urgence\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Plan de capital\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Plan de capital, Plan de financement d'urgence, Portefeuille d'actifs cessibles, Plan stratégique, Textes sur le rétablissement"
        },
        {
          "id": "scenarios-de-retablissement-propre-a-l-etablissement-systemique",
          "label": "Scénarios de rétablissement (propre à l'établissement, systémique)",
          "norme": "9.4 Plan d'audit interne",
          "styleKind": "design",
          "command": "[Commande no] = 167\n[Logiciel] = E-risk management\n[Phase] = 25. Plan de rétablissement\n[Etape de mission] = Scénarios de rétablissement (propre à l'établissement, systémique)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Options de rétablissement et analyse de faisabilité\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Enchaînement jusqu'à la sortie de crise\n[Modele] : Scénario, Déclencheur, Enchaînement, Options mobilisées, Durée, Sortie de crise\n[Document etape sequentiel] = Options de rétablissement\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Options de rétablissement\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 15\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 9.4 Plan d'audit interne\n[Documents [Contexte data]] = Options de rétablissement, Scénarios de stress, Crises passées du secteur, Indicateurs de rétablissement, Plan de capital, Plan de financement d'urgence, Textes sur le rétablissement"
        },
        {
          "id": "projet-de-plan-de-retablissement",
          "label": "Projet de plan de rétablissement",
          "norme": "11.3 Communication des résultats",
          "styleKind": "document",
          "command": "[Commande no] = 168\n[Logiciel] = E-risk management\n[Phase] = 25. Plan de rétablissement\n[Etape de mission] = Projet de plan de rétablissement\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Scénarios de rétablissement (propre à l'établissement, systémique)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Trame à valider par les organes de gouvernance (n° 93)\n[Modele] : Chapitre, Gouvernance, Indicateurs, Options, Scénarios\n[Document etape sequentiel] = Indicateurs, options et scénarios\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Indicateurs de rétablissement\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 11.3 Communication des résultats\n[Documents [Contexte data]] = Indicateurs de rétablissement, Options de rétablissement, Scénarios de rétablissement, Exigences du régulateur, Plan de capital, Plan de financement d'urgence, Textes sur le rétablissement"
        }
      ]
    },
    {
      "id": "26-appetence-et-limites",
      "label": "26. Appétence et limites",
      "etapes": [
        {
          "id": "traduction-de-l-appetence-en-indicateurs-et-limites",
          "label": "Traduction de l'appétence en indicateurs et limites",
          "norme": "9.4 Plan d'audit interne",
          "styleKind": "design",
          "command": "[Commande no] = 169\n[Logiciel] = E-risk management\n[Phase] = 26. Appétence et limites\n[Etape de mission] = Traduction de l'appétence en indicateurs et limites\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Projet de plan de rétablissement\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Les limites globales viennent de la déclaration d'appétence déjà fixée par le conseil (n° 57)\n[Modele] : Axe d'appétence, Indicateur, Limite globale, Seuil d'alerte, Responsable\n[Document etape sequentiel] = Déclaration d'appétence\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Déclaration d'appétence\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 9.4 Plan d'audit interne\n[Documents [Contexte data]] = Déclaration d'appétence, PV du conseil d'administration, Plan stratégique, Cartographie des risques"
        },
        {
          "id": "proposition-de-calibrage-des-limites-par-risque",
          "label": "Proposition de calibrage des limites par risque",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 170\n[Logiciel] = E-risk management\n[Phase] = 26. Appétence et limites\n[Etape de mission] = Proposition de calibrage des limites par risque\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Traduction de l'appétence en indicateurs et limites\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Crédit, concentration, marché, liquidité (n° 2, 24)\n[Modele] : Risque, Limite actuelle, Limite proposée, Justification, Impact, Validation\n[Document etape sequentiel] = Limites en vigueur, Stress tests\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Limites en vigueur\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Limites en vigueur, Résultats des stress tests, Exigences réglementaires, Consommation des limites, Déclaration d'appétence, PV du conseil d'administration, Plan stratégique"
        },
        {
          "id": "tableau-de-bord-d-appetence-seuils-vert-orange-rouge",
          "label": "Tableau de bord d'appétence (seuils vert, orange, rouge)",
          "norme": "12.2 Mesure de la performance",
          "styleKind": "design",
          "command": "[Commande no] = 171\n[Logiciel] = E-risk management\n[Phase] = 26. Appétence et limites\n[Etape de mission] = Tableau de bord d'appétence (seuils vert, orange, rouge)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Proposition de calibrage des limites par risque\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Toute sortie du périmètre est portée au conseil (n° 42)\n[Modele] : Indicateur, Valeur, Seuil vert, Seuil orange, Seuil rouge, Statut\n[Document etape sequentiel] = Indicateurs d'appétence\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Indicateurs d'appétence\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 12.2 Mesure de la performance\n[Documents [Contexte data]] = Indicateurs d'appétence, Déclaration d'appétence, Consommation des limites, Tableau de bord précédent, PV du conseil d'administration, Plan stratégique"
        },
        {
          "id": "rapport-des-depassements-de-limites-et-escalades",
          "label": "Rapport des dépassements de limites et escalades",
          "norme": "11.5 Communication relative à l'acceptation des risques",
          "styleKind": "document",
          "command": "[Commande no] = 172\n[Logiciel] = E-risk management\n[Phase] = 26. Appétence et limites\n[Etape de mission] = Rapport des dépassements de limites et escalades\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Tableau de bord d'appétence (seuils vert, orange, rouge)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Motivation et circuit d'approbation (n° 2, 4)\n[Modele] : Chapitre, Limite dépassée, Montant, Motif, Circuit d'approbation, Décision\n[Document etape sequentiel] = Registre des dépassements\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Registre des dépassements\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 11.5 Communication relative à l'acceptation des risques\n[Documents [Contexte data]] = Registre des dépassements, Limites en vigueur, Décisions d'approbation, Procédure d'escalade, Déclaration d'appétence, PV du conseil d'administration, Plan stratégique"
        },
        {
          "id": "coherence-appetence-plan-strategique-et-capital",
          "label": "Cohérence appétence, plan stratégique et capital",
          "norme": "14.2 Analyses et constats potentiels de la mission",
          "styleKind": "design",
          "command": "[Commande no] = 173\n[Logiciel] = E-risk management\n[Phase] = 26. Appétence et limites\n[Etape de mission] = Cohérence appétence, plan stratégique et capital\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Rapport des dépassements de limites et escalades\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Vérifie que l'activité reste dans le cadre fixé (n° 57, 59)\n[Modele] : Axe, Appétence, Plan stratégique, Capital, Écart, Action\n[Document etape sequentiel] = Déclaration d'appétence, Plan de capital\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Déclaration d'appétence\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.2 Analyses et constats potentiels de la mission\n[Documents [Contexte data]] = Déclaration d'appétence, Plan stratégique, Plan de capital, Budget, PV du conseil d'administration"
        }
      ]
    },
    {
      "id": "27-assurance-cima",
      "label": "27. Assurance (CIMA)",
      "etapes": [
        {
          "id": "marge-de-solvabilite-et-couverture-des-engagements-reglementes",
          "label": "Marge de solvabilité et couverture des engagements réglementés",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 174\n[Logiciel] = E-risk management\n[Phase] = 27. Assurance (CIMA)\n[Etape de mission] = Marge de solvabilité et couverture des engagements réglementés\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Cohérence appétence, plan stratégique et capital\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Calcul et comparaison aux exigences (n° 90)\n[Modele] : Élément, Montant, Exigence, Marge constituée, Marge requise, Couverture\n[Document etape sequentiel] = Bilan d'assurance, Provisions techniques\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Bilan d'assurance\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Bilan d'assurance, Provisions techniques, Actifs représentatifs, Code CIMA"
        },
        {
          "id": "revue-de-coherence-des-provisions-techniques",
          "label": "Revue de cohérence des provisions techniques",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 175\n[Logiciel] = E-risk management\n[Phase] = 27. Assurance (CIMA)\n[Etape de mission] = Revue de cohérence des provisions techniques\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Marge de solvabilité et couverture des engagements réglementés\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Contrôle des méthodes prescrites (n° 90)\n[Modele] : Catégorie de provision, Méthode, Montant, Montant recalculé, Écart, Commentaire\n[Document etape sequentiel] = Provisions techniques, Méthodes actuarielles\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Provisions techniques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Provisions techniques, Méthodes prescrites par le Code CIMA, Triangles de sinistres, Rapport de l'actuaire, Code CIMA, Bilan d'assurance"
        },
        {
          "id": "evaluation-interne-des-risques-et-de-la-solvabilite",
          "label": "Évaluation interne des risques et de la solvabilité",
          "norme": "13.2 Évaluation des risques dans le cadre de la mission",
          "styleKind": "document",
          "command": "[Commande no] = 176\n[Logiciel] = E-risk management\n[Phase] = 27. Assurance (CIMA)\n[Etape de mission] = Évaluation interne des risques et de la solvabilité\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Revue de cohérence des provisions techniques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Équivalent d'une ICAAP pour l'assurance (n° 65, 90)\n[Modele] : Chapitre, Profil de risque, Besoin de solvabilité, Projection, Conclusion\n[Document etape sequentiel] = Cartographie des risques, Marge de solvabilité\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Cartographie des risques\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 13.2 Évaluation des risques dans le cadre de la mission\n[Documents [Contexte data]] = Cartographie des risques, Marge de solvabilité, Plan stratégique, Rapport N-1, Code CIMA, Bilan d'assurance, Provisions techniques"
        },
        {
          "id": "stress-tests-assurance-sinistralite-taux-valeur-des-actifs",
          "label": "Stress tests assurance (sinistralité, taux, valeur des actifs)",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 177\n[Logiciel] = E-risk management\n[Phase] = 27. Assurance (CIMA)\n[Etape de mission] = Stress tests assurance (sinistralité, taux, valeur des actifs)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Évaluation interne des risques et de la solvabilité\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Impact sur solvabilité (n° 39)\n[Modele] : Scénario, Choc de sinistralité, Choc de taux, Choc sur les actifs, Impact sur la marge\n[Document etape sequentiel] = Marge de solvabilité, Portefeuille d'actifs\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Marge de solvabilité\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Marge de solvabilité, Portefeuille d'actifs, Sinistralité historique, Scénarios macroéconomiques, Code CIMA, Bilan d'assurance, Provisions techniques"
        },
        {
          "id": "adequation-actif-passif-des-engagements",
          "label": "Adéquation actif-passif des engagements",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 178\n[Logiciel] = E-risk management\n[Phase] = 27. Assurance (CIMA)\n[Etape de mission] = Adéquation actif-passif des engagements\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Stress tests assurance (sinistralité, taux, valeur des actifs)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Duration et flux (n° 25)\n[Modele] : Tranche, Flux actifs, Flux passifs, Duration, Écart, Action\n[Document etape sequentiel] = Échéanciers actif et passif\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Échéancier des engagements\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Échéancier des engagements, Échéancier des actifs, Duration par portefeuille, Courbes de taux, Code CIMA, Bilan d'assurance, Provisions techniques"
        },
        {
          "id": "risque-de-contrepartie-des-reassureurs",
          "label": "Risque de contrepartie des réassureurs",
          "norme": "13.2 Évaluation des risques dans le cadre de la mission",
          "styleKind": "design",
          "command": "[Commande no] = 179\n[Logiciel] = E-risk management\n[Phase] = 27. Assurance (CIMA)\n[Etape de mission] = Risque de contrepartie des réassureurs\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Adéquation actif-passif des engagements\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Dépendance et qualité des garants (n° 72, 96)\n[Modele] : Réassureur, Notation, Part cédée, Créance, Concentration, Criticité\n[Document etape sequentiel] = Traités de réassurance\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Traités de réassurance\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 13.2 Évaluation des risques dans le cadre de la mission\n[Documents [Contexte data]] = Traités de réassurance, Notations des réassureurs, Créances sur les cessionnaires, Sinistres cédés, Code CIMA, Bilan d'assurance, Provisions techniques"
        }
      ]
    },
    {
      "id": "28-qualite-des-donnees-modeles-et-validation",
      "label": "28. Qualité des données, modèles et validation",
      "etapes": [
        {
          "id": "qualite-et-tracabilite-des-donnees-de-calcul-prudentiel",
          "label": "Qualité et traçabilité des données de calcul prudentiel",
          "norme": "14.1 Collecte d'informations pour l'analyse et l'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 180\n[Logiciel] = E-risk management\n[Phase] = 28. Qualité des données, modèles et validation\n[Etape de mission] = Qualité et traçabilité des données de calcul prudentiel\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Risque de contrepartie des réassureurs\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Exhaustivité, exactitude, source et rapprochement comptable (n° 76)\n[Modele] : Donnée, Source, Contrôle qualité, Anomalie, Rapprochement comptable, Statut\n[Document etape sequentiel] = Données de calcul\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Données de calcul prudentiel\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 35\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.1 Collecte d'informations pour l'analyse et l'évaluation\n[Documents [Contexte data]] = Données de calcul prudentiel, Balance générale, Cartographie des flux de données, Règles de qualité des données, Inventaire des modèles, Registre des hypothèses, Rapports de validation"
        },
        {
          "id": "inventaire-des-modeles-et-outils-de-mesure",
          "label": "Inventaire des modèles et outils de mesure",
          "norme": "9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle",
          "styleKind": "design",
          "command": "[Commande no] = 181\n[Logiciel] = E-risk management\n[Phase] = 28. Qualité des données, modèles et validation\n[Etape de mission] = Inventaire des modèles et outils de mesure\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Qualité et traçabilité des données de calcul prudentiel\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Un modèle non revalidé est un risque de modèle (n° 74)\n[Modele] : Modèle, Usage, Propriétaire, Date de validation, Statut, Criticité\n[Document etape sequentiel] = Cartographie des risques, Liste des outils\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Liste des outils de calcul\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle\n[Documents [Contexte data]] = Liste des outils de calcul, Documentation des modèles, Rapports de validation, Cartographie des risques, Inventaire des modèles, Registre des hypothèses"
        },
        {
          "id": "plan-de-validation-independante-des-modeles",
          "label": "Plan de validation indépendante des modèles",
          "norme": "9.4 Plan d'audit interne",
          "styleKind": "design",
          "command": "[Commande no] = 182\n[Logiciel] = E-risk management\n[Phase] = 28. Qualité des données, modèles et validation\n[Etape de mission] = Plan de validation indépendante des modèles\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Inventaire des modèles et outils de mesure\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Calendrier, périmètre et équipe indépendante (n° 74, 98)\n[Modele] : Modèle, Périmètre, Équipe, Date de validation, Fréquence, Livrable\n[Document etape sequentiel] = Inventaire des modèles\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Inventaire des modèles\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 9.4 Plan d'audit interne\n[Documents [Contexte data]] = Inventaire des modèles, Politique de gestion du risque de modèle, Ressources disponibles, Rapports de validation N-1, Registre des hypothèses, Rapports de validation"
        },
        {
          "id": "grille-de-revue-de-l-icaap-et-des-stress-tests-3e-ligne",
          "label": "Grille de revue de l'ICAAP et des stress tests (3e ligne)",
          "norme": "13.4 Critères d'évaluation",
          "styleKind": "design",
          "command": "[Commande no] = 183\n[Logiciel] = E-risk management\n[Phase] = 28. Qualité des données, modèles et validation\n[Etape de mission] = Grille de revue de l'ICAAP et des stress tests (3e ligne)\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Plan de validation indépendante des modèles\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Aide l'audit interne à revoir le processus (n° 65, 67)\n[Modele] : Point de revue, Critère, Source, Constat, Recommandation\n[Document etape sequentiel] = Rapport ICAAP, Rapport de stress tests\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Rapport ICAAP\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 13.4 Critères d'évaluation\n[Documents [Contexte data]] = Rapport ICAAP, Rapport de stress tests, Politique de stress tests, Programme de travail de l'audit, Inventaire des modèles, Registre des hypothèses, Rapports de validation"
        },
        {
          "id": "piste-d-audit-des-calculs-et-versionnage-des-hypotheses",
          "label": "Piste d'audit des calculs et versionnage des hypothèses",
          "norme": "14.6 Documentation relative à la mission",
          "styleKind": "simple",
          "command": "[Commande no] = 184\n[Logiciel] = E-risk management\n[Phase] = 28. Qualité des données, modèles et validation\n[Etape de mission] = Piste d'audit des calculs et versionnage des hypothèses\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modele simple\n[Etape précédente] = Grille de revue de l'ICAAP et des stress tests (3e ligne)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Rejouabilité des calculs par le superviseur\n[Modele] : Calcul, Version, Date, Hypothèse utilisée, Auteur, Rejouabilité\n[Document etape sequentiel] = Registre des hypothèses\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Registre des hypothèses\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.6 Documentation relative à la mission\n[Documents [Contexte data]] = Registre des hypothèses, Historique des fichiers de calcul, Journal de modifications, Procédure de versionnage, Inventaire des modèles, Rapports de validation"
        },
        {
          "id": "suivi-des-limites-des-modeles-et-des-ajustements",
          "label": "Suivi des limites des modèles et des ajustements",
          "norme": "14.6 Documentation relative à la mission",
          "styleKind": "simple",
          "command": "[Commande no] = 185\n[Logiciel] = E-risk management\n[Phase] = 28. Qualité des données, modèles et validation\n[Etape de mission] = Suivi des limites des modèles et des ajustements\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modele simple\n[Etape précédente] = Piste d'audit des calculs et versionnage des hypothèses\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Limites et hypothèses explicites (n° 98)\n[Modele] : Modèle, Limite, Ajustement, Justification, Date, Statut\n[Document etape sequentiel] = Rapports de validation\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Rapports de validation\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 25\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 14.6 Documentation relative à la mission\n[Documents [Contexte data]] = Rapports de validation, Inventaire des modèles, Registre des hypothèses, Résultats de back-testing"
        }
      ]
    },
    {
      "id": "29-reporting-prudentiel-et-restitution",
      "label": "29. Reporting prudentiel et restitution",
      "etapes": [
        {
          "id": "dossier-icaap-ilaap-stress-tests-pour-le-comite-des-risques",
          "label": "Dossier ICAAP / ILAAP / stress tests pour le comité des risques",
          "norme": "11.3 Communication des résultats",
          "styleKind": "document",
          "command": "[Commande no] = 186\n[Logiciel] = E-risk management\n[Phase] = 29. Reporting prudentiel et restitution\n[Etape de mission] = Dossier ICAAP / ILAAP / stress tests pour le comité des risques\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Suivi des limites des modèles et des ajustements\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Synthèse des trois blocs (n° 37)\n[Modele] : Chapitre, ICAAP, ILAAP, Stress tests, Décision attendue\n[Document etape sequentiel] = Rapport ICAAP, Rapport ILAAP, Rapport de stress tests\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Rapport ICAAP\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 11.3 Communication des résultats\n[Documents [Contexte data]] = Rapport ICAAP, Rapport ILAAP, Rapport de stress tests, Cadre d'appétence, Tableau de bord des ratios, Exigences du régulateur"
        },
        {
          "id": "rapport-icaap-ilaap-pour-le-regulateur-version-de-transmission",
          "label": "Rapport ICAAP / ILAAP pour le régulateur (version de transmission)",
          "norme": "11.3 Communication des résultats",
          "styleKind": "document",
          "command": "[Commande no] = 187\n[Logiciel] = E-risk management\n[Phase] = 29. Reporting prudentiel et restitution\n[Etape de mission] = Rapport ICAAP / ILAAP pour le régulateur (version de transmission)\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Dossier ICAAP / ILAAP / stress tests pour le comité des risques\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Hypothèses et scénarios documentés. La signature et l'envoi restent humains (n° 80)\n[Modele] : Chapitre, Gouvernance, Profil de risque, Capital, Liquidité, Scénarios\n[Document etape sequentiel] = Rapports ICAAP et ILAAP\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Rapport ICAAP\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 35\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 11.3 Communication des résultats\n[Documents [Contexte data]] = Rapport ICAAP, Rapport ILAAP, Registre des hypothèses, Formats du régulateur, Tableau de bord des ratios, Exigences du régulateur"
        },
        {
          "id": "note-de-reponse-aux-observations-du-regulateur-projet",
          "label": "Note de réponse aux observations du régulateur (projet)",
          "norme": "11.2 Communication efficace",
          "styleKind": "simple",
          "command": "[Commande no] = 188\n[Logiciel] = E-risk management\n[Phase] = 29. Reporting prudentiel et restitution\n[Etape de mission] = Note de réponse aux observations du régulateur (projet)\n[Nature de [Etape de mission]] = [Recos]\n[Style de [Etape de mission]] = Recos\n[Etape précédente] = Rapport ICAAP / ILAAP pour le régulateur (version de transmission)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Plan d'actions avec responsable et échéance (n° 99)\n[Modele] : Observation, Réponse, Action, Responsable, Échéance\n[Document etape sequentiel] = Lettre d'observations du régulateur\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Lettre d'observations du régulateur\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 11.2 Communication efficace\n[Documents [Contexte data]] = Lettre d'observations du régulateur, Rapport ICAAP, Plans d'action existants, Historique des échanges, Tableau de bord des ratios, Exigences du régulateur"
        },
        {
          "id": "note-sur-le-risque-de-taux-du-portefeuille-bancaire-pour-le-regulateur",
          "label": "Note sur le risque de taux du portefeuille bancaire pour le régulateur",
          "norme": "11.3 Communication des résultats",
          "styleKind": "document",
          "command": "[Commande no] = 189\n[Logiciel] = E-risk management\n[Phase] = 29. Reporting prudentiel et restitution\n[Etape de mission] = Note sur le risque de taux du portefeuille bancaire pour le régulateur\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Note de réponse aux observations du régulateur (projet)\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Hypothèses sur dépôts documentées (n° 86)\n[Modele] : Chapitre, Méthode, Hypothèses sur les dépôts, Résultats, Conclusion\n[Document etape sequentiel] = Quantification du risque de taux\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Quantification du risque de taux\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 11.3 Communication des résultats\n[Documents [Contexte data]] = Quantification du risque de taux, Hypothèses sur les dépôts, Stress test de taux, Instructions du régulateur, Rapport ICAAP, Tableau de bord des ratios, Exigences du régulateur"
        },
        {
          "id": "reporting-mensuel-des-ratios-au-comite-de-direction",
          "label": "Reporting mensuel des ratios au comité de direction",
          "norme": "11.3 Communication des résultats",
          "styleKind": "design",
          "command": "[Commande no] = 190\n[Logiciel] = E-risk management\n[Phase] = 29. Reporting prudentiel et restitution\n[Etape de mission] = Reporting mensuel des ratios au comité de direction\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Note sur le risque de taux du portefeuille bancaire pour le régulateur\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Écarts aux seuils et tendance (n° 19, 77)\n[Modele] : Ratio, Valeur, Seuil, Écart, Tendance, Commentaire\n[Document etape sequentiel] = Tableau de bord des ratios\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Tableau de bord des ratios\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 11.3 Communication des résultats\n[Documents [Contexte data]] = Tableau de bord des ratios, Rapprochement comptable, Reporting du mois précédent, Alertes en cours, Rapport ICAAP, Exigences du régulateur"
        },
        {
          "id": "reporting-trimestriel-ratios-et-stress-tests-au-conseil",
          "label": "Reporting trimestriel ratios et stress tests au conseil",
          "norme": "8.1 Relation avec le Conseil",
          "styleKind": "document",
          "command": "[Commande no] = 191\n[Logiciel] = E-risk management\n[Phase] = 29. Reporting prudentiel et restitution\n[Etape de mission] = Reporting trimestriel ratios et stress tests au conseil\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Reporting mensuel des ratios au comité de direction\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Écarts à l'appétence et décisions attendues (n° 51, 42)\n[Modele] : Chapitre, Ratios, Stress tests, Écart à l'appétence, Décision attendue\n[Document etape sequentiel] = Tableau de bord des ratios, Résultats des stress tests\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Tableau de bord des ratios\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 20\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 8.1 Relation avec le Conseil\n[Documents [Contexte data]] = Tableau de bord des ratios, Résultats des stress tests, Tableau de bord d'appétence, PV du conseil précédent, Rapport ICAAP, Exigences du régulateur"
        },
        {
          "id": "glossaire-prudentiel-et-guide-de-lecture-des-ratios",
          "label": "Glossaire prudentiel et guide de lecture des ratios",
          "norme": "3.2 Formation professionnelle continue",
          "styleKind": "document",
          "command": "[Commande no] = 192\n[Logiciel] = E-risk management\n[Phase] = 29. Reporting prudentiel et restitution\n[Etape de mission] = Glossaire prudentiel et guide de lecture des ratios\n[Nature de [Etape de mission]] = [Modele document]\n[Style de [Etape de mission]] = Modele document\n[Etape précédente] = Reporting trimestriel ratios et stress tests au conseil\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Formation des équipes (n° 69)\n[Modele] : Terme, Définition, Formule, Seuil, Exemple\n[Document etape sequentiel] = Textes prudentiels\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Textes prudentiels\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 40\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 3.2 Formation professionnelle continue\n[Documents [Contexte data]] = Textes prudentiels, Instructions du régulateur, Tableau des ratios, Supports de formation, Rapport ICAAP, Tableau de bord des ratios, Exigences du régulateur"
        },
        {
          "id": "calendrier-consolide-des-echeances-prudentielles-et-alertes",
          "label": "Calendrier consolidé des échéances prudentielles et alertes",
          "norme": "9.4 Plan d'audit interne",
          "styleKind": "simple",
          "command": "[Commande no] = 193\n[Logiciel] = E-risk management\n[Phase] = 29. Reporting prudentiel et restitution\n[Etape de mission] = Calendrier consolidé des échéances prudentielles et alertes\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modele simple\n[Etape précédente] = Glossaire prudentiel et guide de lecture des ratios\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Rappels automatiques avant chaque échéance (n° 76 à 80)\n[Modele] : Échéance, Obligation, Date limite, Rappel, Responsable, Statut\n[Document etape sequentiel] = Calendrier prudentiel\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Calendrier prudentiel\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 35\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 9.4 Plan d'audit interne\n[Documents [Contexte data]] = Calendrier prudentiel, Instructions du régulateur, Organigramme, Historique des retards, Rapport ICAAP, Tableau de bord des ratios, Exigences du régulateur"
        },
        {
          "id": "veille-reglementaire-prudentielle",
          "label": "Veille réglementaire prudentielle",
          "norme": "9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle",
          "styleKind": "design",
          "command": "[Commande no] = 194\n[Logiciel] = E-risk management\n[Phase] = 29. Reporting prudentiel et restitution\n[Etape de mission] = Veille réglementaire prudentielle\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Calendrier consolidé des échéances prudentielles et alertes\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Nouveaux textes et impacts sur ratios et procédures (n° 16)\n[Modele] : Texte, Date, Contenu, Impact sur les ratios, Impact sur les procédures, Action\n[Document etape sequentiel] = Publications du régulateur\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Publications du régulateur\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 30\n[Nb de colonnes] = 6\n[Norme cripp] = Norme 9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle\n[Documents [Contexte data]] = Publications du régulateur, Circulaires et instructions, Registre réglementaire, Procédures concernées, Rapport ICAAP, Tableau de bord des ratios, Exigences du régulateur"
        },
        {
          "id": "matrice-de-conformite-aux-exigences-prudentielles",
          "label": "Matrice de conformité aux exigences prudentielles",
          "norme": "9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle",
          "styleKind": "design",
          "command": "[Commande no] = 195\n[Logiciel] = E-risk management\n[Phase] = 29. Reporting prudentiel et restitution\n[Etape de mission] = Matrice de conformité aux exigences prudentielles\n[Nature de [Etape de mission]] = [Modélisation]\n[Style de [Etape de mission]] = Modélisation désign\n[Etape précédente] = Veille réglementaire prudentielle\n[Mode] = Normal\n[Command] = Etape de mission\n[Processus] = gestion des risques opérationnels\n[Objectif] = Exigence, texte de référence, preuve et statut\n[Modele] : Exigence, Texte de référence, Contrôle associé, Preuve, Statut\n[Document etape sequentiel] = Registre réglementaire\n[Workflow de [Etape de mission]] = Activate\n[Workflow de [Etape de mission]] = Collecte du contexte documentaire, Extraction des rubriques audit de Registre réglementaire\nNb de [Workflow de [Etape de mission]] = 2\n[Nb de lignes] = 40\n[Nb de colonnes] = 5\n[Norme cripp] = Norme 9.1 Compréhension des processus de gouvernance, de gestion des risques et de contrôle\n[Documents [Contexte data]] = Registre réglementaire, Textes prudentiels, Preuves de conformité, Rapports de conformité, Rapport ICAAP, Tableau de bord des ratios, Exigences du régulateur"
        }
      ]
    }
  ]
};

export function hydrateIntegratedPhases<TIcon>(
  softwareId: IntegratedSoftwareId,
  resolveIcon: (etape: IntegratedEtapeSpec, phase: IntegratedPhaseSpec) => TIcon
): Array<{
  id: string;
  label: string;
  etapes: Array<{
    id: string;
    label: string;
    icon: TIcon;
    norme?: string;
    modes: Array<{ id: string; label: string; command: string }>;
  }>;
}> {
  const phases = INTEGRATED_SOFTWARE_PHASES[softwareId] || [];
  return phases.map((phase) => ({
    id: phase.id,
    label: phase.label,
    etapes: phase.etapes.map((etape) => ({
      id: etape.id,
      label: etape.label,
      icon: resolveIcon(etape, phase),
      ...(etape.norme ? { norme: etape.norme } : {}),
      modes: [
        {
          id: 'normal',
          label: 'Normal',
          command: etape.command,
        },
      ],
    })),
  }));
}
