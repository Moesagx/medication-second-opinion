export type RxCui = string;

export interface Medication {
  id: string; // uuid
  name: string;
  rxCui?: RxCui;
  strength?: string;
  form?: string;
  doseInstructions?: string; // free text or structured
  schedule?: string; // e.g., "Once daily", "BID", etc.
  notes?: string;
  createdAt: string; // ISO timestamp
}

export interface MedicationIntakeEvent {
  id: string; // uuid
  medicationId: string;
  takenAt: string; // ISO timestamp
  dose?: string;
  notes?: string;
}

export interface DrugInfoSummary {
  rxCui?: RxCui;
  brandNames?: string[];
  genericName?: string;
  purpose?: string;
  activeIngredients?: string[];
  sideEffects?: string[];
  precautions?: string[];
  dosageGuidelines?: string; // summarized dosage guidance
}

export interface InteractionWarning {
  severity: 'minor' | 'moderate' | 'major' | 'contraindicated' | 'unknown';
  description: string;
  sources?: string[];
}
