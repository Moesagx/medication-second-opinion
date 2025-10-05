export interface Medication {
  id: string;
  name: string;
  genericName?: string;
  brandName?: string;
  dosage: string;
  frequency: MedicationFrequency;
  purpose: string;
  ingredients: string[];
  sideEffects: string[];
  precautions: string[];
  interactions: string[];
  category: MedicationCategory;
  imageUrl?: string;
  startDate: Date;
  endDate?: Date;
  prescribedBy?: string;
  notes?: string;
  refillReminder?: boolean;
  refillDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface MedicationFrequency {
  times: number;
  period: 'daily' | 'weekly' | 'monthly';
  specificTimes?: string[];
  withFood?: boolean;
}

export type MedicationCategory = 
  | 'Pain Relief'
  | 'Antibiotic'
  | 'Heart & Blood Pressure'
  | 'Diabetes'
  | 'Mental Health'
  | 'Allergy'
  | 'Vitamin & Supplement'
  | 'Digestive'
  | 'Respiratory'
  | 'Other';

export interface MedicationLog {
  id: string;
  medicationId: string;
  takenAt: Date;
  scheduledFor: Date;
  status: 'taken' | 'missed' | 'skipped';
  notes?: string;
  sideEffectsReported?: string[];
}

export interface DrugInteraction {
  severity: 'mild' | 'moderate' | 'severe';
  description: string;
  recommendation: string;
  medications: string[];
}

export interface MedicationReminder {
  id: string;
  medicationId: string;
  time: string;
  enabled: boolean;
  notificationId?: string;
}
