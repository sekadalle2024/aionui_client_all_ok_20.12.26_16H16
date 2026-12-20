import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  Header,
  ImageRun,
  LevelFormat,
  Packer,
  PageNumber,
  Paragraph,
  TextRun,
} from 'docx';
import type {
  CacAuditBlock,
  CacPartKey,
  CacRecoKind,
  CacRecoKindMeta,
  CacRecoNode,
  CacRecoTemplate,
  CacReportState,
  CacSectionNode,
} from '../types/cacReport';
import { downloadBlob, sanitizeFilenameSegment } from './exportHelpers';

export const CAC_PARTS: Record<CacPartKey, string> = {
  p1: 'Rapport de l’auditeur indépendant sur les états financiers',
  p2: 'États financiers annuels',
  p3: 'Notes aux états financiers annuels',
};

export const CAC_RECO_KIND_META: Record<CacRecoKind, CacRecoKindMeta> = {
  cc: {
    lbl: 'Contrôle des comptes',
    etape: 'Recommandations comptables',
    norme: 'Norme ISA',
    methode: 'Méthode de la régularisation des comptes par les assertions',
    fields: [
      { key: 'titre', label: 'Intitulé' },
      { key: 'description', label: 'Description' },
      { key: 'observation', label: 'Observation' },
      { key: 'ajustement', label: 'Ajustement/Reclassement' },
      { key: 'regul', label: 'Régularisation comptable' },
    ],
  },
  cic: {
    lbl: 'Contrôle interne comptable',
    etape: 'Frap',
    norme: 'Norme ISA 265 — Communication des déficiences du contrôle interne',
    methode: 'Méthode des recommandations par les constats d’audit',
    fields: [
      { key: 'titre', label: 'Intitulé' },
      { key: 'observation', label: 'Observation / Analyse' },
      { key: 'constat', label: 'Constat' },
      { key: 'risque', label: 'Risque(s) / Incidence(s)' },
      { key: 'recommandation', label: 'Recommandation(s)' },
    ],
  },
};

export const CAC_DEFAULT_RECOS: CacRecoTemplate[] = [
  {
    id: 'CC1',
    kind: 'cc',
    sec: 'n5',
    ref: 'Recos revision-001',
    titre: 'Acquisitions de matériel informatique non enregistrées en comptabilité générale (compte 245)',
    description:
      "Nous avons mis en œuvre une procédure de cadrage des mouvements des immobilisations corporelles (référence feuille de travail : C100), consistant à reporter les soldes d'ouverture au 01/01/N, à y ajouter les acquisitions et à en retrancher les cessions issues du fichier centralisé des immobilisations, puis à rapprocher le solde final théorique ainsi obtenu avec le solde de la balance générale de clôture au 31.12.N, pour l'ensemble des comptes de la classe 2 relatifs aux immobilisations corporelles. Cette procédure vise à s'assurer que toutes les acquisitions de l'exercice, appuyées par des factures et des bons de réception, sont enregistrées à l'actif du bilan, notamment au compte 245 — Matériel de bureau et matériel informatique, sous-compte 2453 — Ordinateurs individuels et stations de travail. Elle permet d'établir l'exhaustivité des immobilisations comptabilisées, conformément aux exigences du SYSCOHADA Révisé et aux principes de régularité et de sincérité des états financiers.",
    observation:
      "Le rapprochement effectué entre le solde final théorique du compte 245 — Matériel de bureau et matériel informatique (66 100 000 FCFA) et le solde de la balance générale de clôture (61 500 000 FCFA) fait ressortir un écart de 4 600 000 FCFA au 31.12.N. En effet, l'acquisition de 4 ordinateurs, d'un montant de 4 600 000 FCFA (facture INF-2025-102), est recensée dans le fichier centralisé des immobilisations mais n'a fait l'objet d'aucune écriture en comptabilité générale. Le contrôle de l'exhaustivité (CTR 4) est de ce fait négatif pour ce compte. Cette anomalie entraîne une sous-évaluation des immobilisations corporelles, des dettes fournisseurs d'investissements et des amortissements de l'exercice.",
    ajustement:
      "Nous proposons un ajustement pour sous-évaluation des immobilisations corporelles d'un montant de 4 600 000 FCFA, correspondant à l'enregistrement de l'acquisition des 4 ordinateurs omise en comptabilité, ainsi qu'un ajustement complémentaire pour sous-évaluation de la dotation aux amortissements de l'exercice d'un montant de 383 332 FCFA. Conformément au SYSCOHADA Révisé, un bien est inscrit à l'actif lorsqu'il est identifiable, contrôlé par l'entité et générateur d'avantages économiques futurs, et que son coût peut être évalué de façon fiable. Ces critères étant remplis pour les 4 ordinateurs acquis en N, leur omission au bilan ne permet pas de satisfaire au critère d'exhaustivité. Le bien acquis doit en outre être amorti sur sa durée d'utilité à compter de sa date de mise en service.",
    regul:
      "Nous proposons le débit du compte 245 300 — Ordinateurs individuels et stations de travail pour un montant de 4 600 000 FCFA, par le crédit du compte 481 200 — Fournisseurs d'investissements, immobilisations corporelles pour 4 600 000 FCFA, au 31.12.N. Nous proposons également le débit du compte 681 200 — Dotations aux amortissements des immobilisations corporelles pour un montant de 383 332 FCFA, par le crédit du compte 284 500 — Amortissements du matériel de bureau et informatique pour 383 332 FCFA, au 31.12.N.",
    montant: 4600000,
    impact: -383332,
    adj: false,
  },
  {
    id: 'CC2',
    kind: 'cc',
    sec: 'n7',
    ref: 'Recos revision-002',
    titre: 'Virement client reçu en banque le 29.12.2025 et non enregistré en comptabilité (compte 521)',
    description:
      "Nous avons mis en œuvre une procédure de rapprochement bancaire (référence feuille de travail : D200), consistant à rapprocher, pour chacun des comptes bancaires de la société, le solde de la balance générale de clôture au 31.12.2025 avec le solde du relevé bancaire à cette date, après prise en compte des chèques émis non encore débités et des remises non encore créditées, puis à justifier chaque écart par une pièce probante. Cette procédure vise à s'assurer de l'exhaustivité et de la réalité des soldes de trésorerie, conformément aux exigences du SYSCOHADA Révisé.",
    observation:
      "Le rapprochement du compte 521 — Banques locales (compte principal) fait ressortir un solde du relevé bancaire de 298 120 300 FCFA au 31.12.2025 qui, après prise en compte des remises en cours de crédit (6 500 000 FCFA) et des chèques émis non encore débités (9 830 500 FCFA), s'établit à 294 789 800 FCFA. Le solde de la balance générale ressort à 280 589 300 FCFA, soit un écart de 14 200 500 FCFA. Cet écart correspond à un virement reçu le 29.12.2025 du client Distributeur Savane SARL (avis de crédit VIR-2025-1187), crédité en banque mais non enregistré en comptabilité générale. Le contrôle de l'exhaustivité (CTR 4) est de ce fait négatif pour ce compte. Cette anomalie entraîne une sous-évaluation de la trésorerie et une surévaluation des créances clients du même montant.",
    ajustement:
      "Nous proposons un ajustement pour sous-évaluation de la trésorerie-actif d'un montant de 14 200 500 FCFA, correspondant à l'enregistrement du virement reçu, avec pour contrepartie la diminution de la créance du client concerné. Cet ajustement est sans incidence sur le résultat de l'exercice.",
    regul:
      'Nous proposons le débit du compte 521 100 — Banques locales (compte principal) pour un montant de 14 200 500 FCFA, par le crédit du compte 411 100 — Clients (Distributeur Savane SARL) pour 14 200 500 FCFA, au 31.12.2025.',
    montant: 14200500,
    impact: 0,
    adj: false,
  },
  {
    id: 'CC3',
    kind: 'cc',
    sec: 'n4',
    ref: 'Recos revision-003',
    titre: 'Dépréciation non constatée des titres de participation de la filiale Choco Distribution SARL (compte 261)',
    description:
      "Nous avons mis en œuvre une procédure d'évaluation des titres de participation (référence feuille de travail : B300), consistant à comparer la valeur comptable de chaque titre inscrit au compte 261 — Titres de participation avec sa valeur d'utilité, appréciée à partir de la quote-part de situation nette de la filiale au 31.12.2025 d'après ses états financiers arrêtés. Cette procédure vise à s'assurer de l'évaluation des immobilisations financières, conformément au principe de prudence du SYSCOHADA Révisé.",
    observation:
      "La participation détenue à 100 % dans Choco Distribution SARL est inscrite pour 150 000 000 FCFA. La situation nette de la filiale au 31.12.2025, ressortant de ses états financiers arrêtés, s'établit à 62 000 000 FCFA, soit une valeur d'utilité inférieure de 88 000 000 FCFA à la valeur comptable. Aucune dépréciation n'a été constatée au 31.12.2025 et aucun élément prévisionnel documenté ne justifie le maintien de la valeur d'inscription. Le contrôle de l'évaluation (CTR 6) est de ce fait négatif pour ce compte. Cette anomalie entraîne une surévaluation des immobilisations financières et du résultat de l'exercice.",
    ajustement:
      "Nous proposons un ajustement pour surévaluation des immobilisations financières d'un montant de 88 000 000 FCFA, correspondant à la dépréciation de la participation dans Choco Distribution SARL à hauteur de l'écart entre sa valeur comptable et sa valeur d'utilité. Conformément au SYSCOHADA Révisé, lorsque la valeur d'inventaire d'un titre est inférieure à sa valeur d'entrée, une dépréciation doit être constatée.",
    regul:
      'Nous proposons le débit du compte 697 — Dotations aux provisions et dépréciations financières pour un montant de 88 000 000 FCFA, par le crédit du compte 296 — Dépréciations des titres de participation pour 88 000 000 FCFA, au 31.12.2025.',
    montant: 88000000,
    impact: -88000000,
    adj: false,
  },
  {
    id: 'CC4',
    kind: 'cc',
    sec: 'n6',
    ref: 'Recos revision-004',
    titre: 'Avances versées à un fournisseur de fèves non imputées sur les livraisons facturées (compte 409)',
    description:
      "Nous avons mis en œuvre une procédure d'analyse de l'ancienneté et de la justification des soldes des comptes de tiers débiteurs (référence feuille de travail : E150), consistant à rapprocher chaque avance ou acompte versé à un fournisseur avec les factures et les bons de réception correspondants, afin de s'assurer que les avances sont imputées dès la livraison. Cette procédure vise à établir la réalité et la bonne présentation des créances inscrites au compte 409 — Fournisseurs débiteurs, conformément aux exigences du SYSCOHADA Révisé.",
    observation:
      "Le solde du compte 409 — Fournisseurs débiteurs s'élève à 86 400 000 FCFA au 31.12.2025. Il comprend une avance de 31 250 000 FCFA versée le 12.03.2025 à un fournisseur de fèves de cacao (coopérative de la région de Daloa). Les livraisons correspondantes ont été réceptionnées et facturées le 30.06.2025 (facture FA-2025-0412 de 31 250 000 FCFA), la facture étant comptabilisée au crédit du compte 401 — Fournisseurs sans que l'avance n'ait été imputée. Le contrôle de la réalité (CTR 2) est de ce fait négatif pour cette avance. Cette anomalie entraîne une surévaluation des autres créances et des dettes fournisseurs d'un même montant, et un risque de double règlement.",
    ajustement:
      "Nous proposons un reclassement pour surévaluation des autres créances et des dettes fournisseurs d'un montant de 31 250 000 FCFA, correspondant à l'imputation de l'avance sur la facture livrée. Ce reclassement est sans incidence sur le résultat de l'exercice.",
    regul:
      'Nous proposons le débit du compte 401 100 — Fournisseurs (coopérative de fèves) pour un montant de 31 250 000 FCFA, par le crédit du compte 409 100 — Fournisseurs, avances et acomptes versés pour 31 250 000 FCFA, au 31.12.2025.',
    montant: 31250000,
    impact: 0,
    adj: false,
  },
  {
    id: 'CC5',
    kind: 'cc',
    sec: 'n9',
    ref: 'Recos revision-005',
    titre: "Dotation à la réserve légale insuffisante lors de l'affectation du résultat de l'exercice 2024 (compte 111)",
    description:
      "Nous avons mis en œuvre une procédure de vérification de l'affectation du résultat de l'exercice précédent (référence feuille de travail : H100), consistant à rapprocher la résolution de l'Assemblée Générale approuvant les comptes 2024 avec les écritures d'affectation passées dans les comptes de capitaux propres, et à contrôler le respect du prélèvement obligatoire au profit de la réserve légale. Cette procédure vise à s'assurer de l'exactitude des capitaux propres, conformément à l'Acte uniforme OHADA relatif au droit des sociétés commerciales et du GIE (article 346).",
    observation:
      "Le résultat bénéficiaire de l'exercice 2024 s'établit à 340 000 000 FCFA. Le capital social est de 1 000 000 000 FCFA et la réserve légale avant affectation s'élève à 120 000 000 FCFA, soit un montant inférieur au cinquième du capital (200 000 000 FCFA). Le prélèvement obligatoire d'un dixième du bénéfice représentait 34 000 000 FCFA, alors que la dotation comptabilisée n'est que de 20 000 000 FCFA, soit une insuffisance de 14 000 000 FCFA, imputée à tort au report à nouveau. Le contrôle de l'exactitude (CTR 3) est de ce fait négatif pour ce compte. Cette anomalie entraîne une sous-évaluation de la réserve légale et une surévaluation du report à nouveau.",
    ajustement:
      "Nous proposons un reclassement au sein des capitaux propres d'un montant de 14 000 000 FCFA, correspondant à la dotation complémentaire à la réserve légale. Conformément à l'Acte uniforme OHADA, ce prélèvement cesse d'être obligatoire lorsque la réserve légale atteint le cinquième du capital, seuil qui n'est pas atteint après cette dotation (154 000 000 FCFA). Ce reclassement est sans incidence sur le résultat de l'exercice ni sur le total des capitaux propres.",
    regul:
      'Nous proposons le débit du compte 121 100 — Report à nouveau créditeur pour un montant de 14 000 000 FCFA, par le crédit du compte 111 100 — Réserve légale pour 14 000 000 FCFA, au 31.12.2025.',
    montant: 14000000,
    impact: 0,
    adj: false,
  },
  {
    id: 'CC6',
    kind: 'cc',
    sec: 'n11',
    ref: 'Recos revision-006',
    titre: "Factures de transport de janvier 2026 relatives à des prestations de décembre 2025 non rattachées à l'exercice (compte 408)",
    description:
      "Nous avons mis en œuvre une procédure de séparation des exercices (référence feuille de travail : G200), consistant à examiner les factures de charges parvenues et les règlements intervenus entre le 01.01.2026 et le 31.03.2026, afin de vérifier que les prestations rendues avant la clôture sont rattachées à l'exercice 2025. Cette procédure vise à s'assurer de l'exhaustivité des dettes et des charges de l'exercice, conformément au principe de rattachement des charges à l'exercice du SYSCOHADA Révisé.",
    observation:
      "L'examen des factures parvenues en janvier 2026 fait ressortir deux factures du transporteur de produits finis (TR-2026-0011 et TR-2026-0019), d'un montant cumulé de 12 840 000 FCFA hors taxes, relatives à des acheminements réalisés entre le 15.12.2025 et le 31.12.2025 (bons de transport joints). Ces prestations n'ont fait l'objet d'aucune charge à payer au 31.12.2025. Le contrôle de la séparation des exercices (CTR 5) est de ce fait négatif pour ce compte. Cette anomalie entraîne une sous-évaluation des charges de l'exercice et des dettes fournisseurs.",
    ajustement:
      "Nous proposons un ajustement pour sous-évaluation des charges de transport et des dettes fournisseurs d'un montant de 12 840 000 FCFA hors taxes, correspondant à la comptabilisation de la charge à payer relative aux prestations de décembre 2025. Conformément au SYSCOHADA Révisé, les charges sont rattachées à l'exercice au cours duquel la prestation a été rendue.",
    regul:
      'Nous proposons le débit du compte 612 100 — Transports sur ventes pour un montant de 12 840 000 FCFA, par le crédit du compte 408 100 — Fournisseurs, factures non parvenues pour 12 840 000 FCFA, au 31.12.2025.',
    montant: 12840000,
    impact: -12840000,
    adj: false,
  },
  {
    id: 'CC7',
    kind: 'cc',
    sec: 'n12',
    ref: 'Recos revision-007',
    titre: 'Vente de produits résiduels (coques de cacao) comptabilisée en 2025 pour un enlèvement intervenu en 2026 (compte 704)',
    description:
      "Nous avons mis en œuvre une procédure de séparation des exercices sur les ventes (référence feuille de travail : F300), consistant à rapprocher les factures émises entre le 15.12.2025 et le 31.12.2025 avec les bons de livraison et les bons d'enlèvement signés, afin de vérifier que le transfert des risques et avantages au client est intervenu avant la clôture. Cette procédure vise à s'assurer de la réalité des produits de l'exercice, conformément aux exigences du SYSCOHADA Révisé.",
    observation:
      "La facture VR-2025-0098 du 29.12.2025, d'un montant de 8 750 000 FCFA hors taxes, relative à la vente de coques de cacao, est comptabilisée au compte 704 — Ventes de produits résiduels de l'exercice 2025. Le bon d'enlèvement signé par le client (BL-2026-0003) est daté du 06.01.2026, date à laquelle les risques et avantages ont été transférés. Le contrôle de la réalité (CTR 2) est de ce fait négatif pour cette vente. Cette anomalie entraîne une surévaluation des autres produits et du résultat de l'exercice.",
    ajustement:
      "Nous proposons un ajustement pour surévaluation des produits de l'exercice d'un montant de 8 750 000 FCFA hors taxes, correspondant au report de la vente sur l'exercice 2026. Conformément au SYSCOHADA Révisé, les produits sont rattachés à l'exercice au cours duquel les risques et avantages sont transférés. L'incidence éventuelle sur la TVA collectée est à examiner avec la direction financière.",
    regul:
      'Nous proposons le débit du compte 704 100 — Ventes de produits résiduels pour un montant de 8 750 000 FCFA, par le crédit du compte 477 100 — Produits constatés d\'avance pour 8 750 000 FCFA, au 31.12.2025.',
    montant: 8750000,
    impact: -8750000,
    adj: false,
  },
  {
    id: 'CI1',
    kind: 'cic',
    sec: 'n5',
    ref: 'FRAP-CIC-001',
    titre: "Absence d'inventaire physique des immobilisations et de rapprochement périodique entre le fichier des immobilisations et la comptabilité générale",
    observation:
      "Les normes ISA 315 (révisée) et ISA 265 imposent à l'auditeur de communiquer à la direction les déficiences du contrôle interne identifiées. Le manuel de procédures de la société prévoit l'enregistrement de toute acquisition, mise au rebut ou cession dans le fichier des immobilisations et en comptabilité dans le mois de l'opération, ainsi qu'un inventaire physique annuel.\nDans le cadre de notre examen du processus de gestion des immobilisations, nos travaux ont consisté à rapprocher le fichier centralisé des immobilisations avec la balance générale (feuille de travail C100) et à tester l'existence d'un échantillon de vingt-cinq biens, en vérifiant spécifiquement les assertions d'exhaustivité, d'existence et d'exactitude.",
    constat:
      "Aucun inventaire physique des immobilisations n'a été réalisé depuis l'exercice 2022, alors que le manuel de procédures en prévoit un par an. Le fichier centralisé des immobilisations n'est pas rapproché de la comptabilité générale (dernier rapprochement documenté : 31.12.2023) et les mises au rebut ne font l'objet d'aucune autorisation formalisée. Ce défaut de rapprochement a permis que l'acquisition de 4 ordinateurs (facture INF-2025-102, 4 600 000 FCFA) soit recensée dans le fichier sans être enregistrée en comptabilité générale (cf. Recos revision-001). Sur l'échantillon de vingt-cinq biens testés, trois équipements, d'une valeur d'acquisition cumulée de 9 400 000 FCFA, n'ont pu être localisés, leur incidence sur les comptes restant à apprécier après inventaire. Déficience significative du contrôle de la fonction comptable sur l'exhaustivité et l'existence des immobilisations.",
    risque:
      "Risque d'omission d'acquisitions et de maintien à l'actif de biens cédés, détruits ou hors service, entraînant une mauvaise évaluation des immobilisations et des dotations aux amortissements. Risque de détournement ou de perte de biens non détecté, en l'absence de suivi physique et d'étiquetage.",
    recommandation:
      "Afin de fiabiliser le processus de gestion des immobilisations, nous recommandons la mise en œuvre des actions suivantes : Réaliser un inventaire physique exhaustif des immobilisations avant la clôture de l'exercice 2026, contradictoire et signé par le comptable et un représentant de la direction (responsable : Directeur Administratif et Financier ; échéance : 31 décembre 2026). Étiqueter chaque bien d'un numéro d'identification unique reporté dans le fichier des immobilisations (échéance : 30 juin 2026). Formaliser un rapprochement mensuel entre le fichier des immobilisations et la balance générale, revu et signé par le Directeur Administratif et Financier (échéance : dès le mois de mai 2026). Mettre en place une procédure d'autorisation préalable des mises au rebut et des cessions, avec information immédiate de la comptabilité (responsable : Directeur Général ; échéance : 30 juin 2026). Exiger la transmission de toute facture d'investissement à la comptabilité dans un délai de cinq jours ouvrés (responsable : Directeur Administratif et Financier ; échéance : 31 mai 2026).",
    montant: 0,
    impact: 0,
    adj: false,
  },
  {
    id: 'CI2',
    kind: 'cic',
    sec: 'n7',
    ref: 'FRAP-CIC-002',
    titre: 'Rapprochements bancaires non formalisés, réalisés avec retard et non revus par la hiérarchie',
    observation:
      "Les procédures de la société prévoient un rapprochement bancaire mensuel de chaque compte, revu par le Directeur Administratif et Financier, et l'apurement des éléments en suspens sous trente jours. Les normes ISA 315 (révisée) et ISA 265 imposent à l'auditeur de communiquer les déficiences identifiées.\nNos contrôles ont consisté à examiner les états de rapprochement des douze mois de l'exercice pour les quatre comptes bancaires, à vérifier leur périodicité, leur signature et l'apurement des éléments en suspens, puis à tester les encaissements des quinze derniers jours de l'exercice (feuille de travail D200), en vérifiant spécifiquement les assertions d'exhaustivité, de réalité et de séparation des exercices.",
    constat:
      "Les rapprochements bancaires sont établis trimestriellement et non mensuellement, avec un retard moyen de trente-cinq jours après la fin de chaque trimestre. Les états de rapprochement ne sont ni revus ni signés par le Directeur Administratif et Financier et ne portent que la signature de leur préparateur. Trois éléments en suspens, d'un montant cumulé de 9 830 500 FCFA (chèques émis non débités), ont une ancienneté supérieure à quatre-vingt-dix jours sans justification ni demande de régularisation auprès de la banque. Le virement de 14 200 500 FCFA du client Distributeur Savane SARL, reçu le 29.12.2025, n'a pas été détecté avant notre intervention (cf. Recos revision-002). Déficience du contrôle de rapprochement des comptes de trésorerie, de nature à affecter l'exhaustivité des encaissements.",
    risque:
      "Risque d'erreurs et d'omissions non détectées dans l'enregistrement des mouvements bancaires. Risque de détournement de fonds ou de fraude par encaissement non comptabilisé ou par paiement irrégulier. Risque de présentation d'une trésorerie et de créances clients erronées dans les états financiers.",
    recommandation:
      "Afin de sécuriser le suivi de la trésorerie, nous recommandons la mise en œuvre des actions suivantes : Établir un rapprochement bancaire mensuel de chaque compte, dans les dix jours suivant la réception du relevé (responsable : chef comptable ; échéance : dès le mois de mai 2026). Faire valider chaque état de rapprochement par le Directeur Administratif et Financier, avec signature et date (échéance : dès le mois de mai 2026). Justifier et apurer tout élément en suspens de plus de trente jours, avec escalade à la direction au-delà de quatre-vingt-dix jours. Séparer les fonctions d'encaissement, de comptabilisation, de rapprochement et d'accès aux ordres de virement (responsable : Directeur Général ; échéance : 30 juin 2026). Régulariser sans délai l'écriture relative au virement du 29.12.2025 (cf. Recos revision-002).",
    montant: 0,
    impact: 0,
    adj: false,
  },
  {
    id: 'CI3',
    kind: 'cic',
    sec: 'n11',
    ref: 'FRAP-CIC-003',
    titre: 'Absence de rapprochement à trois points (commande, réception, facture) et de contrôle de rattachement avant la comptabilisation des factures fournisseurs',
    observation:
      "Les procédures d'achat de la société prévoient qu'une facture fournisseur ne soit comptabilisée et réglée qu'après rapprochement de la commande, du bon de réception et de la facture, et qu'un recensement des charges à payer soit réalisé à chaque clôture. Les normes ISA 315 (révisée) et ISA 265 imposent à l'auditeur de communiquer les déficiences identifiées.\nNos contrôles ont consisté à suivre un échantillon de quarante factures depuis la commande jusqu'au règlement, à examiner les factures et règlements postérieurs à la clôture jusqu'au 31.03.2026 (feuille de travail G200) et à revoir les paramètres de validation du logiciel comptable, en vérifiant spécifiquement les assertions d'exhaustivité, d'exactitude et de séparation des exercices.",
    constat:
      "Les factures fournisseurs sont comptabilisées à réception sur la seule base de la facture et du visa du demandeur, sans rapprochement systématique avec le bon de commande et le bon de réception. Sur l'échantillon testé, onze factures sur quarante ne comportent pas de bon de réception et six ne portent pas de référence de commande. Le logiciel comptable permet la validation d'une facture et son règlement sans bon de réception rattaché. Aucune procédure de recensement des charges à payer n'est mise en œuvre à la clôture, ce qui explique l'omission des factures de transport de janvier 2026 relatives à décembre 2025, d'un montant de 12 840 000 FCFA hors taxes (cf. Recos revision-006). Le comptable fournisseurs, qui saisit les factures, prépare également les propositions de règlement. Déficience significative du contrôle sur l'exhaustivité des dettes et sur l'exactitude des achats comptabilisés.",
    risque:
      "Risque de comptabilisation de factures fictives, non conformes ou en double, et de règlements indus. Risque d'omission de charges et de dettes à la clôture, entraînant une surévaluation du résultat. Risque de paiement de prestations non reçues ou non conformes à la commande.",
    recommandation:
      "Afin de fiabiliser le processus d'enregistrement des dettes fournisseurs, nous recommandons la mise en œuvre des actions suivantes : Instaurer un rapprochement à trois points obligatoire (commande, réception, facture) avant toute comptabilisation et tout règlement (responsable : Directeur Administratif et Financier ; échéance : 30 juin 2026). Paramétrer dans le logiciel comptable un blocage de la validation des factures dépourvues de bon de réception (responsable : responsable informatique ; échéance : 31 juillet 2026). Formaliser une procédure de clôture prévoyant le recensement des charges à payer sur la base des bons de réception et de transport non facturés, signée par le Directeur Administratif et Financier. Examiner systématiquement les factures parvenues jusqu'à la date d'arrêté des comptes. Séparer les fonctions de saisie des factures et de préparation des règlements. Mettre en place un tableau de bord mensuel des factures sans bon de réception, suivi par la direction.",
    montant: 0,
    impact: 0,
    adj: false,
  },
  {
    id: 'CI4',
    kind: 'cic',
    sec: 'n14',
    ref: 'FRAP-CIC-004',
    titre: 'Défaut de séparation des tâches dans le processus de paie et absence de rapprochement entre la paie et la comptabilité',
    observation:
      "Le manuel de procédures de la société prévoit que la création et la modification des fiches des salariés soient autorisées par la Direction des Ressources Humaines et que l'état de paie soit validé de manière indépendante avant le virement. Les normes ISA 315 (révisée) et ISA 265 imposent à l'auditeur de communiquer les déficiences identifiées.\nNos contrôles ont consisté à examiner les droits d'accès au logiciel de paie, à suivre vingt-cinq bulletins de salaire de la création du salarié au virement, à analyser les modifications de coordonnées bancaires et à rapprocher la masse salariale du journal de paie avec la classe 66, en vérifiant spécifiquement les assertions de réalité et d'exactitude.",
    constat:
      "Le gestionnaire de paie dispose de l'ensemble des droits dans le logiciel : il crée et modifie les fiches des salariés, saisit les éléments variables et valide l'état de paie avant la transmission du fichier de virement. Aucune revue indépendante des variations de paie d'un mois sur l'autre n'est réalisée. Sur douze modifications de coordonnées bancaires analysées, trois ne sont appuyées d'aucune demande écrite du salarié. Aucun rapprochement mensuel n'est réalisé entre le journal de paie, les déclarations sociales et la comptabilité générale. Déficience significative du contrôle sur la réalité et l'exactitude des charges de personnel.",
    risque:
      "Risque de création de salariés fictifs et de détournement de fonds par modification non autorisée de rémunérations ou de coordonnées bancaires. Risque d'erreurs de calcul des cotisations sociales et de redressement par les organismes sociaux. Risque d'écarts entre la masse salariale et les charges de personnel comptabilisées dans les états financiers.",
    recommandation:
      "Afin de sécuriser le processus de paie, nous recommandons la mise en œuvre des actions suivantes : Séparer les droits de création et de modification des fiches salariés de ceux de validation de la paie, la validation étant confiée au Directeur des Ressources Humaines (échéance : 30 juin 2026). Exiger une demande écrite et signée du salarié pour toute modification de coordonnées bancaires, avec contre-appel de vérification. Instituer une revue mensuelle des variations de paie, avec justification des écarts supérieurs à 5 %. Formaliser un rapprochement mensuel entre le journal de paie, les déclarations sociales et la comptabilité générale (responsable : chef comptable). Confronter chaque semestre la liste des salariés actifs aux effectifs réels et aux coordonnées bancaires.",
    montant: 0,
    impact: 0,
    adj: false,
  },
  {
    id: 'CI5',
    kind: 'cic',
    sec: 'n10',
    ref: 'FRAP-CIC-005',
    titre: "Tableaux d'amortissement des emprunts non rapprochés de la comptabilité et absence de suivi des engagements bancaires",
    observation:
      "Les contrats de crédit de la société prévoient le respect d'échéances de remboursement et d'engagements contractuels (ratios de couverture, délais de communication des états financiers). Les normes ISA 315 (révisée) et ISA 265 imposent à l'auditeur d'évaluer les contrôles relatifs au suivi de la dette financière et de communiquer les déficiences identifiées.\nDans le cadre de l'évaluation du processus de financement, nos contrôles ont consisté à rapprocher les tableaux d'amortissement des emprunts avec les soldes des comptes de la classe 16, à recalculer les intérêts courus à la clôture, à examiner les contrats de crédit et à vérifier le suivi des engagements contractuels (feuille de travail K100), en vérifiant spécifiquement les assertions d'exhaustivité et d'évaluation des dettes financières.",
    constat:
      "Les tableaux d'amortissement des emprunts bancaires ne sont pas rapprochés des soldes du compte 162 — Emprunts auprès des établissements de crédit et des intérêts courus à la clôture. Aucun responsable n'est désigné pour suivre les échéances et les engagements contractuels des contrats de crédit. Le calcul des intérêts courus à la clôture est réalisé de manière approximative, sans pièce justificative ni revue par le Directeur Administratif et Financier. La société ne dispose pas d'un échéancier consolidé de la dette ni d'un tableau de bord des ratios exigés par les prêteurs. La part des emprunts remboursable à moins d'un an n'est pas identifiée dans le dossier de clôture. Déficience du contrôle sur le suivi et l'évaluation des dettes financières.",
    risque:
      "Risque d'omission ou d'erreur dans l'évaluation des dettes financières et des charges d'intérêts de l'exercice. Risque de non-respect d'engagements contractuels pouvant entraîner l'exigibilité anticipée des concours. Risque de présentation inexacte des dettes à court et à long terme dans les états financiers. Risque de dégradation de la relation avec les établissements financiers.",
    recommandation:
      "Afin de sécuriser le suivi de la dette financière, nous recommandons la mise en œuvre des actions suivantes : Établir un échéancier consolidé de la dette et le rapprocher chaque trimestre des soldes comptables, y compris les intérêts courus (responsable : chef comptable ; échéance : 30 juin 2026). Désigner un responsable du suivi des engagements contractuels et formaliser un tableau de bord des ratios et des échéances de communication (responsable : Directeur Administratif et Financier). Faire valider par le Directeur Administratif et Financier le calcul des intérêts courus et de la part à moins d'un an à chaque clôture. Archiver dans le dossier de clôture les tableaux d'amortissement et les confirmations bancaires. Présenter chaque semestre à la direction générale la situation de la dette et le respect des engagements contractuels.",
    montant: 0,
    impact: 0,
    adj: false,
  },
];

export const TXT_INTRO =
  'Nous avons effectué l’audit des états financiers ci-joints de {{client}} comprenant le bilan au {{date_cloture}} ainsi que le compte de résultat et le tableau des ressources et emplois pour l’exercice clos à cette date, et des notes contenant un résumé des principales méthodes comptables et d’autres notes explicatives. Les états financiers ont été arrêtés par le Conseil d’Administration et font apparaître un total bilan de {{total_bilan}}, des produits de {{produits}}, un résultat net de {{resultat}}, des ressources et emplois de {{re}}.';

export const TXT_DIR =
  'La direction est responsable de l’établissement et de la présentation sincère de ces états financiers, conformément au {{referentiel}}. Cette responsabilité comprend : la conception, la mise en place et le suivi d’un contrôle interne relatif à l’établissement et la présentation sincère d’états financiers ne comportant pas d’anomalies significatives, que celles-ci résultent de fraudes ou d’erreurs ; le choix et l’application de méthodes comptables appropriées, ainsi que la détermination d’estimations comptables raisonnables au regard des circonstances.';

export const TXT_AUD =
  'Notre responsabilité est d’exprimer une opinion sur ces états financiers sur la base de notre audit. Nous avons effectué notre audit selon les Normes Internationales d’Audit. Ces normes requièrent de notre part de nous conformer aux règles d’éthique et de planifier et de réaliser l’audit pour obtenir une assurance raisonnable que les états financiers ne comportent pas d’anomalies significatives.\nUn audit implique la mise en œuvre de procédures en vue de recueillir des éléments probants concernant les montants et les informations fournis dans les états financiers. Le choix des procédures relève du jugement de l’auditeur, de même que l’évaluation du risque que les états financiers contiennent des anomalies significatives, que celles-ci résultent de fraudes ou d’erreurs. En procédant à ces évaluations du risque, l’auditeur prend en compte le contrôle interne en vigueur dans l’entité relatif à l’établissement et la présentation sincère des états financiers afin de définir des procédures d’audit appropriées en la circonstance, et non dans le but d’exprimer une opinion sur l’efficacité de celui-ci. Un audit comporte également l’appréciation du caractère approprié des méthodes comptables retenues et le caractère raisonnable des estimations comptables faites par la direction, de même que l’appréciation de la présentation d’ensemble des états financiers.\nNous estimons que les éléments probants recueillis sont suffisants et appropriés pour fonder notre opinion.';

export const TXT_OP =
  'A notre avis, les états financiers ci-joints présentent sincèrement dans tous leurs aspects significatifs, la situation financière de {{client}} au {{date_cloture}}, ainsi que du résultat de ses opérations et des variations de trésorerie à la fin de cet exercice, en conformité avec le {{referentiel}}.';

export const TXT_OPR =
  '# Fondement de l’opinion avec réserve\nNotre audit a mis en évidence des anomalies non corrigées par la direction, d’un montant cumulé de {{reserve}} sur le résultat de l’exercice, décrites dans les recommandations de la partie « Notes aux états financiers annuels » (références : {{refs}}). Ces anomalies sont significatives au regard du seuil de signification retenu ({{seuil}}) mais ne sont pas diffuses.\n# Opinion avec réserve\nA notre avis, à l’exception des effets des points décrits dans le paragraphe « Fondement de l’opinion avec réserve », les états financiers ci-joints présentent sincèrement, dans tous leurs aspects significatifs, la situation financière de {{client}} au {{date_cloture}}, ainsi que du résultat de ses opérations et des variations de trésorerie à la fin de cet exercice, en conformité avec le {{referentiel}}.';

export const TXT_NOTE = 'Ce poste se décompose comme suit au {{date_cloture}} : [tableau à insérer]';

export const CAC_SECTIONS_DEF: Array<[string, CacPartKey, 1 | 2, string, string]> = [
  ['dest', 'p1', 1, 'Destinataire', '{{destinataire}}'],
  ['intro', 'p1', 1, 'Introduction', TXT_INTRO],
  [
    'dir',
    'p1',
    1,
    'Responsabilité de la direction dans l’établissement et la présentation des états financiers',
    TXT_DIR,
  ],
  ['aud', 'p1', 1, 'Responsabilité de l’auditeur', TXT_AUD],
  ['op', 'p1', 1, 'Opinion', TXT_OP],
  [
    'sig',
    'p1',
    1,
    'Signature',
    '{{lieu}}, le {{date_rapport}}\n{{cabinet}}\n{{associe}}\n{{titre_associe}}\n{{adresse}}',
  ],
  ['bil', 'p2', 1, 'Bilan', '[Bilan au {{date_cloture}} à insérer]'],
  ['cr', 'p2', 1, 'Compte de résultat', '[Compte de résultat de l’exercice à insérer]'],
  ['tre', 'p2', 1, 'Tableau des ressources et emplois', '[Tableau des ressources et emplois à insérer]'],
  [
    'n1',
    'p3',
    1,
    '1. Présentation',
    '{{client}} est une société anonyme de droit ivoirien dont l’activité principale est la transformation de fèves de cacao et la fabrication de produits chocolatés. Son siège est situé à Abidjan, en Côte d’Ivoire. [Présentation à compléter : capital, actionnariat, organes, faits marquants de l’exercice]',
  ],
  [
    'n2',
    'p3',
    1,
    '2. Résumé des principes comptables significatifs',
    'Les comptes annuels, tenus en francs CFA (FCFA), ont été préparés sur la base du principe du coût historique, en application du {{referentiel}}. Les principales méthodes comptables appliquées pour l’établissement des états financiers au {{date_cloture}} sont les suivantes :',
  ],
  ['n2a', 'p3', 2, '2.1 Fiscalité', '[À rédiger]'],
  ['n2b', 'p3', 2, '2.2 Conversion des soldes en devises', '[À rédiger]'],
  ['n2c', 'p3', 2, '2.3 Charges immobilisées', '[À rédiger]'],
  ['n2d', 'p3', 2, '2.4 Immobilisations corporelles et taux d’amortissement', '[À rédiger]'],
  ['n2e', 'p3', 2, '2.5 Fonds de retraite', '[À rédiger]'],
  ['n2f', 'p3', 2, '2.6 Cotisations sociales à la CNPS', '[À rédiger]'],
  ['n3', 'p3', 1, '3. Charges immobilisées et immobilisations incorporelles', TXT_NOTE],
  ['n4', 'p3', 1, '4. Immobilisations financières', TXT_NOTE],
  ['n5', 'p3', 1, '5. Immobilisations corporelles', TXT_NOTE],
  ['n6', 'p3', 1, '6. Autres créances', TXT_NOTE],
  ['n7', 'p3', 1, '7. Trésorerie', TXT_NOTE],
  ['n8', 'p3', 1, '8. Capital', TXT_NOTE],
  ['n9', 'p3', 1, '9. Réserves', TXT_NOTE],
  ['n10', 'p3', 1, '10. Dettes à long terme', TXT_NOTE],
  ['n11', 'p3', 1, '11. Autres dettes', TXT_NOTE],
  ['n12', 'p3', 1, '12. Autres produits', TXT_NOTE],
  ['n13', 'p3', 1, '13. Charges administratives', TXT_NOTE],
  ['n14', 'p3', 1, '14. Charges du personnel', TXT_NOTE],
  ['n15', 'p3', 1, '15. Réduction d’investissement', TXT_NOTE],
];

let cacUid = 0;
export function nextCacRecoId(): string {
  cacUid += 1;
  return `r${cacUid}${Math.random().toString(36).slice(2, 6)}`;
}

export function cloneCacState(state: CacReportState): CacReportState {
  return JSON.parse(JSON.stringify(state)) as CacReportState;
}

export function createDefaultCacReportState(): CacReportState {
  const tree: CacSectionNode[] = CAC_SECTIONS_DEF.map(([id, part, lvl, title, body]) => ({
    id,
    type: 'section',
    part,
    lvl,
    title,
    body,
    on: true,
    open: false,
    children: [],
  }));

  for (const tpl of CAC_DEFAULT_RECOS) {
    const sec = tree.find((s) => s.id === tpl.sec);
    if (sec) {
      sec.children.push({
        ...tpl,
        type: 'reco',
        tpl: tpl.id,
      });
      sec.open = true;
    }
  }

  return {
    cab: {
      nom: 'KALAO Audit & Conseil',
      tag: 'Commissaires aux comptes · Audit · Conseil',
      adresse: 'Cocody Deux-Plateaux, rue des Jardins, Immeuble Les Flamboyants, 4ᵉ étage',
      bp: '06 BP 2145 Abidjan 06',
      ville: 'Abidjan',
      pays: 'Côte d’Ivoire',
      tel: '+225 27 22 00 00 00',
      mail: 'contact@kalao-audit.example',
      associe: 'Aminata YAPO-KALAO',
      titre: 'Commissaire aux comptes associée',
      couleur: '#7B1E3A',
      lettre: 'K',
    },
    cli: {
      nom: 'Ivoire Choco S.A.',
      activite: 'Transformation de fèves de cacao et fabrication de produits chocolatés',
      exercice: '31 décembre 2025',
      destinataire: 'A l’attention des membres du Conseil d’Administration',
      lieu: 'Abidjan',
      date_rapport: '24 avril 2026',
      referentiel: 'SYSCOHADA révisé',
      total_bilan: 18742366450,
      produits: 21436580200,
      resultat: 612470380,
      re: 214580320,
      seuil: 5,
    },
    opinion: 'sans',
    aere: 'page',
    aere_v: 2,
    tree,
  };
}

export function normalizeCacState(raw: unknown): CacReportState {
  if (!raw || typeof raw !== 'object') return createDefaultCacReportState();
  const obj = raw as Partial<CacReportState>;
  const def = createDefaultCacReportState();
  const tree = Array.isArray(obj.tree) && obj.tree.length > 0 ? obj.tree : def.tree;
  const aere = obj.aere_v !== 2 ? 'page' : obj.aere || 'page';
  return {
    cab: { ...def.cab, ...(obj.cab || {}) },
    cli: { ...def.cli, ...(obj.cli || {}) },
    opinion: obj.opinion === 'avec' ? 'avec' : 'sans',
    aere,
    aere_v: 2,
    tree,
  };
}

export function allCacRecos(state: CacReportState): Array<{ r: CacRecoNode; s: CacSectionNode }> {
  return state.tree.flatMap((s) => s.children.map((r) => ({ r, s })));
}

export type CacFoundItem =
  | { kind: 'section'; n: CacSectionNode; list: CacSectionNode[]; i: number; parent: null }
  | { kind: 'reco'; n: CacRecoNode; list: CacRecoNode[]; i: number; parent: CacSectionNode };

export function findCacNode(tree: CacSectionNode[], id: string | null): CacFoundItem | null {
  if (!id) return null;
  for (let i = 0; i < tree.length; i += 1) {
    const s = tree[i];
    if (s.id === id) {
      return { kind: 'section', n: s, list: tree, i, parent: null };
    }
    for (let j = 0; j < s.children.length; j += 1) {
      const r = s.children[j];
      if (r.id === id) {
        return { kind: 'reco', n: r, list: s.children, i: j, parent: s };
      }
    }
  }
  return null;
}

export function sectionAcceptsReco(s: CacSectionNode | null | undefined): boolean {
  return Boolean(s && s.type === 'section' && s.part === 'p3');
}

export function formatCacNumber(n: number): string {
  return Number(n || 0)
    .toLocaleString('fr-FR')
    .replace(/[\u202f\u00a0]/g, ' ');
}

export function formatCacMoney(n: number): string {
  return `${formatCacNumber(n)} FCFA`;
}

export function computeSeuilSignification(state: CacReportState): number {
  return Math.round(((state.cli.resultat || 0) * (state.cli.seuil || 0)) / 100);
}

export function computeUnadjustedImpact(state: CacReportState): number {
  return allCacRecos(state)
    .filter(({ r }) => !r.adj && (r.impact || 0) < 0)
    .reduce((acc, { r }) => acc + (r.impact || 0), 0);
}

export function buildCacVarsContext(state: CacReportState): Record<string, string> {
  const c = state.cab;
  const l = state.cli;
  const un = computeUnadjustedImpact(state);
  const refs = allCacRecos(state)
    .filter(({ r }) => !r.adj && (r.impact || 0) < 0)
    .map(({ r }) => r.ref)
    .join(', ');

  return {
    client: l.nom,
    date_cloture: l.exercice,
    destinataire: l.destinataire,
    total_bilan: formatCacMoney(l.total_bilan),
    produits: formatCacMoney(l.produits),
    resultat: formatCacMoney(l.resultat),
    re: formatCacMoney(l.re),
    referentiel: l.referentiel,
    lieu: l.lieu,
    date_rapport: l.date_rapport,
    cabinet: c.nom,
    associe: c.associe,
    titre_associe: c.titre,
    adresse: `${c.adresse}, ${c.bp}, ${c.ville}, ${c.pays}`,
    reserve: formatCacMoney(Math.abs(un)),
    refs: refs || '—',
    seuil: formatCacMoney(computeSeuilSignification(state)),
  };
}

export function interpolateCacVars(text: string, state: CacReportState): string {
  const ctx = buildCacVarsContext(state);
  return String(text || '').replace(/\{\{(\w+)\}\}/g, (match, key: string) =>
    ctx[key] !== undefined ? ctx[key] : match
  );
}

export function getSectionEffectiveBody(section: CacSectionNode, state: CacReportState): string {
  return section.id === 'op' && state.opinion === 'avec' ? TXT_OPR : section.body;
}

export function splitAuditSentences(text: string): string[] {
  return String(text || '')
    .split(/(?<!\b(?:cf|art|S\.A|etc)\.)(?<=[.!?])\s+(?=[A-ZÀ-ÖØ-Þ])/)
    .map((x) => x.trim())
    .filter(Boolean);
}

export function buildRecoAuditBlocks(reco: CacRecoNode): CacAuditBlock[] {
  const out: CacAuditBlock[] = [];
  for (const field of CAC_RECO_KIND_META[reco.kind].fields) {
    if (field.key === 'titre') continue;
    const raw = String(reco[field.key] || '').trim();
    const block: CacAuditBlock = { label: field.label, intro: '', items: [], paras: [] };

    if (!raw) {
      block.paras = ['(à renseigner)'];
    } else if (field.key === 'constat' || field.key === 'risque' || field.key === 'regul') {
      block.items = splitAuditSentences(raw);
    } else if (field.key === 'recommandation') {
      const colonIdx = raw.indexOf(':');
      if (colonIdx > 0 && colonIdx < 320) {
        block.intro = raw.slice(0, colonIdx + 1).trim();
        block.items = splitAuditSentences(raw.slice(colonIdx + 1).trim());
      } else {
        block.items = splitAuditSentences(raw);
      }
    } else {
      block.paras = raw
        .split('\n')
        .map((x) => x.trim())
        .filter(Boolean);
    }
    out.push(block);
  }
  return out;
}

export function computePointNumber(state: CacReportState, recoId: string): number {
  return allCacRecos(state).findIndex(({ r }) => r.id === recoId) + 1;
}

export function nextCacRef(state: CacReportState, kind: CacRecoKind): string {
  const pre = kind === 'cc' ? 'Recos revision-' : 'FRAP-CIC-';
  const maxNum = allCacRecos(state)
    .filter(({ r }) => r.kind === kind)
    .map(({ r }) => {
      const m = r.ref.match(/(\d+)$/);
      return m ? parseInt(m[1], 10) : 0;
    })
    .reduce((a, b) => Math.max(a, b), 0);
  return `${pre}${String(maxNum + 1).padStart(3, '0')}`;
}

export function createBlankCacReco(state: CacReportState, kind: CacRecoKind, defSec = 'n5'): CacRecoNode {
  return {
    id: nextCacRecoId(),
    type: 'reco',
    kind,
    sec: defSec,
    ref: nextCacRef(state, kind),
    titre: 'Nouvelle recommandation',
    description: '',
    observation: '',
    ajustement: '',
    regul: '',
    constat: '',
    risque: '',
    recommandation: '',
    montant: 0,
    impact: 0,
    adj: false,
  };
}

export function createRecoFromTemplate(state: CacReportState, tpl: CacRecoTemplate): CacRecoNode {
  return {
    ...(JSON.parse(JSON.stringify(tpl)) as CacRecoTemplate),
    id: nextCacRecoId(),
    type: 'reco',
    tpl: tpl.id,
    ref: nextCacRef(state, tpl.kind),
  };
}

export function computeCacQualityChecks(state: CacReportState): string[] {
  const warnings: string[] = [];
  for (const { r, s } of allCacRecos(state)) {
    for (const f of CAC_RECO_KIND_META[r.kind].fields) {
      if (!String(r[f.key] || '').trim()) {
        warnings.push(`${r.ref} : « ${f.label} » vide`);
      }
    }
    if (!s.on) {
      warnings.push(`${r.ref} : section « ${s.title.slice(0, 30)} » exclue du rapport`);
    }
  }
  const un = Math.abs(computeUnadjustedImpact(state));
  const threshold = computeSeuilSignification(state);
  if (state.opinion === 'sans' && un > threshold) {
    warnings.push(
      `Anomalies non ajustées (${formatCacMoney(un)}) supérieures au seuil : envisager une opinion avec réserve ou l’ajustement avant arrêté des comptes`
    );
  }
  for (const s of state.tree) {
    if (s.on && /\[(.*?)\]/.test(s.body)) {
      warnings.push(`« ${s.title.slice(0, 40)} » contient un texte à compléter`);
    }
  }
  return warnings;
}

export function exportCacJsonObject(state: CacReportState): Record<string, unknown> {
  return {
    version: 1,
    type: 'rapport-cac',
    cabinet: state.cab,
    client: state.cli,
    opinion: state.opinion === 'avec' ? 'avec réserve' : 'sans réserve',
    seuil_signification: computeSeuilSignification(state),
    syllabus: state.tree.map((s) => ({
      id: s.id,
      partie: CAC_PARTS[s.part],
      titre: s.title,
      niveau: s.lvl,
      inclus: s.on,
      corps: s.body,
      recommandations: s.children.map((r) => {
        const meta = CAC_RECO_KIND_META[r.kind];
        const fieldEntries = meta.fields.map((f) => [f.key, r[f.key]]);
        return {
          reference: r.ref,
          type: r.kind === 'cc' ? 'controle-des-comptes' : 'controle-interne-comptable',
          etape_mission: meta.etape,
          norme: meta.norme,
          methode: meta.methode,
          ...Object.fromEntries(fieldEntries),
          montant: r.montant || undefined,
          impact_resultat: r.impact || undefined,
          ajuste: r.adj,
        };
      }),
    })),
  };
}

export function mixHexWithWhite(hex: string, factor: number): string {
  const clean = String(hex || '#7B1E3A').replace('#', '').padEnd(6, '0').slice(0, 6);
  const parts = [0, 2, 4].map((idx) => {
    const val = parseInt(clean.slice(idx, idx + 2), 16);
    const safe = Number.isNaN(val) ? 123 : val;
    const mixed = Math.round(safe + (255 - safe) * factor);
    return Math.min(255, Math.max(0, mixed)).toString(16).padStart(2, '0');
  });
  return `#${parts.join('').toUpperCase()}`;
}

export function buildCabinetLogoSvg(
  couleur: string,
  lettre: string,
  size: number,
  includeXmlns = false
): string {
  const safeColor = /^#[0-9a-fA-F]{3,6}$/.test(couleur || '') ? couleur : '#7B1E3A';
  const accent = mixHexWithWhite(safeColor, 0.5);
  const ch = (lettre || 'K').toUpperCase().slice(0, 1);
  const escapedCh = ch.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] || c));
  const glyph =
    ch === 'K'
      ? '<path d="M24 18h9v18l17-18h12L42 40l21 22H50L33 44v18h-9z" fill="#fff"/>'
      : `<text x="40" y="58" text-anchor="middle" font-family="Calibri,Arial,sans-serif" font-weight="700" font-size="48" fill="#fff">${escapedCh}</text>`;
  const ns = includeXmlns ? 'xmlns="http://www.w3.org/2000/svg" ' : '';
  return `<svg ${ns}viewBox="0 0 80 80" width="${size}" height="${size}"><rect width="80" height="80" rx="18" fill="${safeColor}"/>${glyph}<circle cx="64" cy="16" r="6.5" fill="${accent}"/></svg>`;
}

export function renderCabinetLogoPngBytes(couleur: string, lettre: string): Promise<Uint8Array | null> {
  return new Promise((resolve) => {
    try {
      const svg = buildCabinetLogoSvg(couleur, lettre, 320, true);
      const im = new Image();
      im.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = 320;
          canvas.height = 320;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(null);
            return;
          }
          ctx.drawImage(im, 0, 0, 320, 320);
          canvas.toBlob((blob) => {
            if (!blob) {
              resolve(null);
              return;
            }
            blob
              .arrayBuffer()
              .then((buf) => resolve(new Uint8Array(buf)))
              .catch(() => resolve(null));
          }, 'image/png');
        } catch {
          resolve(null);
        }
      };
      im.onerror = () => resolve(null);
      im.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    } catch {
      resolve(null);
    }
  });
}

export async function buildCacReportDocxBlob(state: CacReportState): Promise<{ blob: Blob; filename: string }> {
  const logoBytes = await renderCabinetLogoPngBytes(state.cab.couleur, state.cab.lettre);
  const col = state.cab.couleur.replace('#', '').toUpperCase() || '7B1E3A';
  const line = mixHexWithWhite(col, 0.72).replace('#', '');
  const F = 'Calibri';
  const c = state.cab;
  const l = state.cli;

  const run = (
    t: string,
    o: { size?: number; bold?: boolean; italics?: boolean; color?: string; cs?: number } = {}
  ) =>
    new TextRun({
      text: t,
      font: F,
      size: o.size || 21,
      bold: o.bold,
      italics: o.italics,
      color: o.color || '222222',
      characterSpacing: o.cs,
    });

  const P = (
    t: string,
    o: {
      size?: number;
      bold?: boolean;
      italics?: boolean;
      color?: string;
      cs?: number;
      al?: (typeof AlignmentType)[keyof typeof AlignmentType];
      before?: number;
      after?: number;
      line?: number;
      keep?: boolean;
      pb?: boolean;
      border?: {
        top?: { style: (typeof BorderStyle)[keyof typeof BorderStyle]; size: number; color: string; space: number };
        bottom?: { style: (typeof BorderStyle)[keyof typeof BorderStyle]; size: number; color: string; space: number };
      };
    } = {}
  ) =>
    new Paragraph({
      children: [run(t, o)],
      alignment: o.al || AlignmentType.JUSTIFIED,
      spacing: { before: o.before || 0, after: o.after === undefined ? 100 : o.after, line: o.line },
      keepNext: o.keep,
      pageBreakBefore: o.pb,
      border: o.border,
    });

  const paraList = (t: string) =>
    String(t)
      .split('\n')
      .filter((x) => x.trim())
      .map((x) =>
        x.startsWith('# ')
          ? P(x.slice(2), { bold: true, color: col, size: 22, before: 140, after: 60, keep: true, al: AlignmentType.LEFT })
          : P(x)
      );

  const AE = state.aere || 'page';
  const SP = {
    standard: { t: 300, h: 140, p: 80, i: 50, ln: 260 },
    aere: { t: 640, h: 260, p: 150, i: 100, ln: 312 },
    page: { t: 0, h: 200, p: 100, i: 55, ln: 276 },
  }[AE];

  const recoDocx = (r: CacRecoNode, first: boolean): Paragraph[] => {
    const K = CAC_RECO_KIND_META[r.kind];
    const out: Paragraph[] = [
      P(`${computePointNumber(state, r.id)}. ${r.titre}`, {
        bold: true,
        color: col,
        size: 25,
        before: AE === 'page' ? (first ? 120 : 0) : first ? Math.round(SP.t * 0.6) : SP.t,
        after: 30,
        keep: true,
        pb: AE === 'page' && !first,
        al: AlignmentType.LEFT,
        border:
          AE === 'aere' && !first
            ? { top: { style: BorderStyle.SINGLE, size: 4, color: line, space: 18 } }
            : undefined,
      }),
      P(`Réf. ${r.ref} · ${K.etape} · ${K.norme} · ${K.methode}`, {
        italics: true,
        color: '888888',
        size: 16,
        after: SP.p,
        keep: true,
        al: AlignmentType.LEFT,
      }),
    ];

    for (const b of buildRecoAuditBlocks(r)) {
      out.push(
        P(b.label, {
          bold: true,
          color: col,
          size: 22,
          before: SP.h,
          after: SP.p - 40,
          keep: true,
          al: AlignmentType.LEFT,
        })
      );
      if (b.intro) {
        out.push(P(b.intro, { after: SP.p - 40, keep: true, line: SP.ln }));
      }
      for (const t of b.paras) {
        out.push(P(t, { after: SP.p, line: SP.ln }));
      }
      for (const t of b.items) {
        out.push(
          new Paragraph({
            numbering: { reference: 'pts', level: 0 },
            alignment: AlignmentType.JUSTIFIED,
            spacing: { after: SP.i, line: SP.ln },
            children: [run(t)],
          })
        );
      }
    }
    return out;
  };

  // Page de couverture
  const cov: Paragraph[] = [new Paragraph({ children: [], spacing: { before: 900 } })];
  if (logoBytes) {
    cov.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new ImageRun({ data: logoBytes, type: 'png', transformation: { width: 84, height: 84 } })],
        spacing: { after: 120 },
      })
    );
  }
  cov.push(
    P(c.nom, { bold: true, size: 44, color: col, al: AlignmentType.CENTER, after: 40 }),
    P(c.tag, { size: 19, color: '666666', al: AlignmentType.CENTER, cs: 20, after: 2600 }),
    P(l.nom, { bold: true, size: 60, color: col, al: AlignmentType.CENTER, after: 120 }),
    P(`Exercice clos le ${l.exercice}`, { italics: true, size: 26, al: AlignmentType.CENTER, after: 500 }),
    P('RAPPORT DE L’AUDITEUR INDEPENDANT', {
      bold: true,
      size: 34,
      color: col,
      al: AlignmentType.CENTER,
      after: 0,
      border: { top: { style: BorderStyle.SINGLE, size: 12, color: col, space: 12 } },
    }),
    P('SUR LES ETATS FINANCIERS', { bold: true, size: 34, color: col, al: AlignmentType.CENTER, after: 2400 }),
    P(c.adresse, { size: 18, color: '666666', al: AlignmentType.CENTER, after: 0 }),
    P(`${c.bp} · ${c.ville}, ${c.pays}`, { size: 18, color: '666666', al: AlignmentType.CENTER, after: 0 }),
    P(`${c.tel} · ${c.mail}`, { size: 18, color: '666666', al: AlignmentType.CENTER, after: 0 })
  );

  // Corps du rapport
  const get = (id: string) => state.tree.find((s) => s.id === id);
  const body: Paragraph[] = [];

  body.push(
    P('RAPPORT DE L’AUDITEUR INDEPENDANT', { bold: true, size: 30, color: col, al: AlignmentType.CENTER, after: 0 }),
    P('SUR LES ETATS FINANCIERS', { bold: true, size: 30, color: col, al: AlignmentType.CENTER, after: 80 }),
    P(`Exercice clos le ${l.exercice}`, { italics: true, al: AlignmentType.CENTER, after: 240 })
  );

  const dest = get('dest');
  if (dest && dest.on) {
    body.push(P(interpolateCacVars(dest.body, state), { bold: true, after: 200, al: AlignmentType.LEFT }));
  }

  for (const id of ['intro', 'dir', 'aud', 'op']) {
    const sec = get(id);
    if (!sec || !sec.on) continue;
    body.push(
      P(sec.title, { bold: true, color: col, size: 24, before: 200, after: 80, keep: true, al: AlignmentType.LEFT }),
      ...paraList(interpolateCacVars(getSectionEffectiveBody(sec, state), state))
    );
  }

  const sig = get('sig');
  if (sig && sig.on) {
    const lines = interpolateCacVars(sig.body, state).split('\n');
    lines.forEach((lineTxt, idx) => {
      body.push(
        P(lineTxt, {
          bold: idx === 1,
          after: 0,
          before: idx === 0 ? 360 : 0,
          al: AlignmentType.LEFT,
        })
      );
    });
  }

  body.push(
    P('ÉTATS FINANCIERS ANNUELS', { bold: true, size: 30, color: col, al: AlignmentType.CENTER, after: 80, pb: true }),
    P(`Exercice clos le ${l.exercice}`, { italics: true, al: AlignmentType.CENTER, after: 240 })
  );

  for (const id of ['bil', 'cr', 'tre']) {
    const sec = get(id);
    if (!sec || !sec.on) continue;
    body.push(
      P(sec.title, { bold: true, color: col, size: 24, before: 200, after: 80, al: AlignmentType.LEFT, keep: true }),
      P(interpolateCacVars(sec.body, state), { italics: true, color: '888888', after: 200 })
    );
  }

  body.push(
    P('NOTES AUX ÉTATS FINANCIERS ANNUELS', {
      bold: true,
      size: 30,
      color: col,
      al: AlignmentType.CENTER,
      after: 240,
      pb: true,
    })
  );

  for (const sec of state.tree) {
    if (sec.part !== 'p3' || !sec.on) continue;
    body.push(
      P(sec.title, {
        bold: true,
        color: col,
        size: sec.lvl > 1 ? 22 : 26,
        before: sec.lvl > 1 ? 160 : 260,
        after: 80,
        keep: true,
        pb: AE === 'page' && sec.children.length > 0,
        al: AlignmentType.LEFT,
        border: sec.lvl > 1 ? undefined : { bottom: { style: BorderStyle.SINGLE, size: 6, color: col, space: 2 } },
      }),
      ...paraList(interpolateCacVars(sec.body, state))
    );
    sec.children.forEach((r, idx) => {
      body.push(...recoDocx(r, idx === 0));
    });
  }

  const hdr = new Header({
    children: [
      new Paragraph({
        alignment: AlignmentType.RIGHT,
        children: [
          run(`Rapport de l’auditeur indépendant — ${l.nom} — Exercice clos le ${l.exercice}`, {
            size: 17,
            color: col,
          }),
        ],
        border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: line, space: 4 } },
      }),
    ],
  });

  const ftr = new Footer({
    children: [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [
          run(`${c.nom} — ${c.adresse}, ${c.ville}   |   Page `, { size: 16, color: '777777' }),
          new TextRun({ children: [PageNumber.CURRENT], font: F, size: 16, color: '777777' }),
        ],
      }),
    ],
  });

  const pg = {
    page: {
      size: { width: 11906, height: 16838 },
      margin: { top: 1418, right: 1134, bottom: 1304, left: 1134, header: 567, footer: 567 },
    },
  };

  const doc = new Document({
    creator: c.nom,
    title: `Rapport de l’auditeur indépendant — ${l.nom}`,
    styles: {
      default: {
        document: {
          run: { font: F, size: 21 },
        },
      },
    },
    numbering: {
      config: [
        {
          reference: 'pts',
          levels: [
            {
              level: 0,
              format: LevelFormat.BULLET,
              text: '•',
              alignment: AlignmentType.LEFT,
              style: { paragraph: { indent: { left: 540, hanging: 270 } } },
            },
          ],
        },
      ],
    },
    sections: [
      { properties: pg, children: cov },
      { properties: pg, headers: { default: hdr }, footers: { default: ftr }, children: body },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const safeClient = sanitizeFilenameSegment(state.cli.nom || 'client') || 'client';
  const filename = `Rapport_CAC_${safeClient}.docx`;
  return { blob, filename };
}

export async function downloadCacDocxFile(state: CacReportState): Promise<string> {
  const { blob, filename } = await buildCacReportDocxBlob(state);
  downloadBlob(blob, filename);
  return filename;
}

export function downloadCacJsonFile(state: CacReportState): string {
  const jsonText = JSON.stringify(exportCacJsonObject(state), null, 2);
  const blob = new Blob([jsonText], { type: 'application/json;charset=utf-8' });
  const safeClient = sanitizeFilenameSegment(state.cli.nom || 'client') || 'client';
  const filename = `rapport-cac-${safeClient}.json`;
  downloadBlob(blob, filename);
  return filename;
}
