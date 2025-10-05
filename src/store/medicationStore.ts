import { create } from 'zustand';
import { Medication, MedicationLog, MedicationReminder } from '../types/medication';

interface MedicationStore {
  medications: Medication[];
  logs: MedicationLog[];
  reminders: MedicationReminder[];
  addMedication: (medication: Medication) => void;
  updateMedication: (id: string, medication: Partial<Medication>) => void;
  deleteMedication: (id: string) => void;
  addLog: (log: MedicationLog) => void;
  getLogsForMedication: (medicationId: string) => MedicationLog[];
  addReminder: (reminder: MedicationReminder) => void;
  updateReminder: (id: string, reminder: Partial<MedicationReminder>) => void;
  deleteReminder: (id: string) => void;
}

export const useMedicationStore = create<MedicationStore>((set, get) => ({
  medications: [],
  logs: [],
  reminders: [],
  
  addMedication: (medication) =>
    set((state) => ({
      medications: [...state.medications, medication],
    })),
  
  updateMedication: (id, updates) =>
    set((state) => ({
      medications: state.medications.map((med) =>
        med.id === id ? { ...med, ...updates, updatedAt: new Date() } : med
      ),
    })),
  
  deleteMedication: (id) =>
    set((state) => ({
      medications: state.medications.filter((med) => med.id !== id),
      logs: state.logs.filter((log) => log.medicationId !== id),
      reminders: state.reminders.filter((rem) => rem.medicationId !== id),
    })),
  
  addLog: (log) =>
    set((state) => ({
      logs: [...state.logs, log],
    })),
  
  getLogsForMedication: (medicationId) =>
    get().logs.filter((log) => log.medicationId === medicationId),
  
  addReminder: (reminder) =>
    set((state) => ({
      reminders: [...state.reminders, reminder],
    })),
  
  updateReminder: (id, updates) =>
    set((state) => ({
      reminders: state.reminders.map((rem) =>
        rem.id === id ? { ...rem, ...updates } : rem
      ),
    })),
  
  deleteReminder: (id) =>
    set((state) => ({
      reminders: state.reminders.filter((rem) => rem.id !== id),
    })),
}));
