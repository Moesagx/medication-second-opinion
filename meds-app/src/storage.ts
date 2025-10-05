import * as SQLite from 'expo-sqlite';
import * as SecureStore from 'expo-secure-store';
import { randomUUID } from './utils';
import { Medication, MedicationIntakeEvent } from './types';

const DB_NAME = 'meds.db';

function getDb() {
  return SQLite.openDatabaseSync(DB_NAME);
}

export async function initDb(): Promise<void> {
  const db = getDb();
  db.execSync(`PRAGMA journal_mode = WAL;`);
  db.execSync(`
    CREATE TABLE IF NOT EXISTS medications (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      rxCui TEXT,
      strength TEXT,
      form TEXT,
      doseInstructions TEXT,
      schedule TEXT,
      notes TEXT,
      createdAt TEXT NOT NULL
    );
  `);
  db.execSync(`
    CREATE TABLE IF NOT EXISTS intake_events (
      id TEXT PRIMARY KEY NOT NULL,
      medicationId TEXT NOT NULL,
      takenAt TEXT NOT NULL,
      dose TEXT,
      notes TEXT,
      FOREIGN KEY(medicationId) REFERENCES medications(id) ON DELETE CASCADE
    );
  `);
}

export function upsertMedication(med: Omit<Medication, 'id' | 'createdAt'> & { id?: string }): Medication {
  const db = getDb();
  const id = med.id ?? randomUUID();
  const createdAt = new Date().toISOString();
  db.execSync(
    `INSERT OR REPLACE INTO medications (id, name, rxCui, strength, form, doseInstructions, schedule, notes, createdAt)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, COALESCE((SELECT createdAt FROM medications WHERE id = ?), ?))`,
    [
      id,
      med.name,
      med.rxCui ?? null,
      med.strength ?? null,
      med.form ?? null,
      med.doseInstructions ?? null,
      (med as any).schedule ?? null,
      med.notes ?? null,
      id,
      createdAt,
    ]
  );
  return { ...med, id, createdAt } as Medication;
}

export function listMedications(): Medication[] {
  const db = getDb();
  const res = db.getAllSync<Medication>(`SELECT * FROM medications ORDER BY createdAt DESC`);
  return res;
}

export function deleteMedication(id: string): void {
  const db = getDb();
  db.execSync(`DELETE FROM medications WHERE id = ?`, [id]);
}

export function addIntakeEvent(event: Omit<MedicationIntakeEvent, 'id'> & { id?: string }): MedicationIntakeEvent {
  const db = getDb();
  const id = event.id ?? randomUUID();
  db.execSync(
    `INSERT INTO intake_events (id, medicationId, takenAt, dose, notes) VALUES (?, ?, ?, ?, ?)`,
    [id, event.medicationId, event.takenAt, event.dose ?? null, event.notes ?? null]
  );
  return { ...event, id } as MedicationIntakeEvent;
}

export function listIntakeEvents(medicationId?: string): MedicationIntakeEvent[] {
  const db = getDb();
  if (medicationId) {
    return db.getAllSync<MedicationIntakeEvent>(
      `SELECT * FROM intake_events WHERE medicationId = ? ORDER BY takenAt DESC`,
      [medicationId]
    );
  }
  return db.getAllSync<MedicationIntakeEvent>(`SELECT * FROM intake_events ORDER BY takenAt DESC`);
}

export async function setSecure(key: string, value: string) {
  await SecureStore.setItemAsync(key, value, { keychainService: 'meds-app' });
}

export async function getSecure(key: string): Promise<string | null> {
  return SecureStore.getItemAsync(key, { keychainService: 'meds-app' });
}
