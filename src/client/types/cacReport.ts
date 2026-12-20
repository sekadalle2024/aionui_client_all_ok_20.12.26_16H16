export type CacPartKey = 'p1' | 'p2' | 'p3';

export type CacRecoKind = 'cc' | 'cic';

export type CacOpinion = 'sans' | 'avec';

export type CacSpacingMode = 'standard' | 'aere' | 'page';

export type CacPanelKey = 'A' | 'B' | 'M' | 'D' | 'P' | 'E';

export interface CabinetInfo {
  nom: string;
  tag: string;
  adresse: string;
  bp: string;
  ville: string;
  pays: string;
  tel: string;
  mail: string;
  associe: string;
  titre: string;
  couleur: string;
  lettre: string;
}

export interface ClientInfo {
  nom: string;
  activite: string;
  exercice: string;
  destinataire: string;
  lieu: string;
  date_rapport: string;
  referentiel: string;
  total_bilan: number;
  produits: number;
  resultat: number;
  re: number;
  seuil: number;
}

export interface CacRecoTemplate {
  id: string;
  kind: CacRecoKind;
  sec: string;
  ref: string;
  titre: string;
  description?: string;
  observation: string;
  ajustement?: string;
  regul?: string;
  constat?: string;
  risque?: string;
  recommandation?: string;
  montant: number;
  impact: number;
  adj: boolean;
}

export interface CacRecoNode extends CacRecoTemplate {
  type: 'reco';
  tpl?: string;
}

export interface CacSectionNode {
  id: string;
  type: 'section';
  part: CacPartKey;
  lvl: 1 | 2;
  title: string;
  body: string;
  on: boolean;
  open: boolean;
  children: CacRecoNode[];
}

export interface CacReportState {
  cab: CabinetInfo;
  cli: ClientInfo;
  opinion: CacOpinion;
  aere: CacSpacingMode;
  aere_v: number;
  tree: CacSectionNode[];
}

export interface CacRecoFieldDef {
  key: keyof Pick<
    CacRecoNode,
    'titre' | 'description' | 'observation' | 'ajustement' | 'regul' | 'constat' | 'risque' | 'recommandation'
  >;
  label: string;
}

export interface CacRecoKindMeta {
  lbl: string;
  etape: string;
  norme: string;
  methode: string;
  fields: CacRecoFieldDef[];
}

export interface CacAuditBlock {
  label: string;
  intro: string;
  items: string[];
  paras: string[];
}
