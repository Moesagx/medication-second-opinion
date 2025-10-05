import AsyncStorage from '@react-native-async-storage/async-storage';
import { Medication, MedicationLog, MedicationReminder } from '../types/medication';

const MEDICATIONS_KEY = '@medications';
const LOGS_KEY = '@medication_logs';
const REMINDERS_KEY = '@reminders';

export const initializeDatabase = async () => {
  try {
    const medications = await AsyncStorage.getItem(MEDICATIONS_KEY);
    if (!medications) {
      await AsyncStorage.setItem(MEDICATIONS_KEY, JSON.stringify([]));
    }
    const logs = await AsyncStorage.getItem(LOGS_KEY);
    if (!logs) {
      await AsyncStorage.setItem(LOGS_KEY, JSON.stringify([]));
    }
    const reminders = await AsyncStorage.getItem(REMINDERS_KEY);
    if (!reminders) {
      await AsyncStorage.setItem(REMINDERS_KEY, JSON.stringify([]));
    }
  } catch (error) {
    console.error('Error initializing database:', error);
  }
};

export const saveMedications = async (medications: Medication[]) => {
  try {
    await AsyncStorage.setItem(MEDICATIONS_KEY, JSON.stringify(medications));
  } catch (error) {
    console.error('Error saving medications:', error);
  }
};

export const loadMedications = async (): Promise<Medication[]> => {
  try {
    const data = await AsyncStorage.getItem(MEDICATIONS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading medications:', error);
    return [];
  }
};

export const saveLogs = async (logs: MedicationLog[]) => {
  try {
    await AsyncStorage.setItem(LOGS_KEY, JSON.stringify(logs));
  } catch (error) {
    console.error('Error saving logs:', error);
  }
};

export const loadLogs = async (): Promise<MedicationLog[]> => {
  try {
    const data = await AsyncStorage.getItem(LOGS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading logs:', error);
    return [];
  }
};

export const saveReminders = async (reminders: MedicationReminder[]) => {
  try {
    await AsyncStorage.setItem(REMINDERS_KEY, JSON.stringify(reminders));
  } catch (error) {
    console.error('Error saving reminders:', error);
  }
};

export const loadReminders = async (): Promise<MedicationReminder[]> => {
  try {
    const data = await AsyncStorage.getItem(REMINDERS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading reminders:', error);
    return [];
  }
};

export const clearAllData = async () => {
  try {
    await AsyncStorage.multiRemove([MEDICATIONS_KEY, LOGS_KEY, REMINDERS_KEY]);
    await initializeDatabase();
  } catch (error) {
    console.error('Error clearing data:', error);
  }
};
