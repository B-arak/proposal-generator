export type ProjectType =
  | 'residential'
  | 'tama38_2'
  | 'public_building'
  | 'feasibility'
  | 'taba'
  | 'custom';

export interface ArchitectProfile {
  nameHebrew: string;
  titleHebrew: string;
  phone: string;
  email: string;
  hourlyRate: number;
  defaultValidityDays: number;
  footerColor: string;
  bodyFont: string;
  signatureFont: string;
}

export interface Client {
  name: string;
  title: string;
  organization: string;
}

export interface ProjectDetails {
  name: string;
  location: string;
  plotDetails: string;
  gushHelka: string;
  areaSqm: number | null;
  areaDunam: number | null;
  areaUnits: number | null;
  zoningInfo: string;
}

export interface PaymentStage {
  id: string;
  percentage: number;
  description: string;
}

export interface ScopeItem {
  id: string;
  description: string;
  isIncluded: boolean;
}

export interface NoteItem {
  id: string;
  text: string;
  isIncluded: boolean;
}

export interface Pricing {
  totalPrice: number | null;
  includesVAT: boolean;
  perSqmOverage: number | null;
  overageNote: string;
}

export interface Proposal {
  projectType: ProjectType;
  gregorianDate: string;
  hebrewDate: string;

  architect: ArchitectProfile;
  client: Client;
  project: ProjectDetails;

  introText: string;
  scopeItems: ScopeItem[];

  pricing: Pricing;
  paymentStages: PaymentStage[];

  notes: NoteItem[];

  validityDays: number;
  closingText: string;
}

export const PROJECT_TYPE_LABELS: Record<ProjectType, string> = {
  residential: 'מגורים',
  tama38_2: 'תמ"א 38/2',
  public_building: 'מבנה ציבור',
  feasibility: 'בדיקת היתכנות',
  taba: 'תב"ע',
  custom: 'מותאם אישית',
};

export const PROJECT_TYPE_ICONS: Record<ProjectType, string> = {
  residential: '🏠',
  tama38_2: '🏗️',
  public_building: '🏛️',
  feasibility: '🔍',
  taba: '📐',
  custom: '✏️',
};
