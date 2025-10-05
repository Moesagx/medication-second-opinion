import { create } from 'zustand';
import { Medication, MedicationIntakeEvent } from './types';
import { listMedications, upsertMedication, deleteMedication, listIntakeEvents, addIntakeEvent, initDb } from './storage';

interface AppState {
  ready: boolean;
  medications: Medication[];
  intakeEvents: MedicationIntakeEvent[];
  loadAll: () => Promise<void>;
  addMedication: (med: Omit<Medication, 'id' | 'createdAt'>) => Promise<void>;
  removeMedication: (id: string) => Promise<void>;
  addIntake: (e: Omit<MedicationIntakeEvent, 'id'>) => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  ready: false,
  medications: [],
  intakeEvents: [],
  loadAll: async () => {
    await initDb();
    const meds = listMedications();
    const events = listIntakeEvents();
    set({ medications: meds, intakeEvents: events, ready: true });
  },
  addMedication: async (med) => {
    const saved = upsertMedication(med as any);
    set({ medications: [saved, ...get().medications] });
  },
  removeMedication: async (id) => {
    deleteMedication(id);
    set({ medications: get().medications.filter((m) => m.id !== id) });
  },
  addIntake: async (e) => {
    const saved = addIntakeEvent(e as any);
    set({ intakeEvents: [saved, ...get().intakeEvents] });
  },
}));
