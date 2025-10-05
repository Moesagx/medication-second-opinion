import {
  formatFrequency,
  calculateAdherence,
  getAdherenceStatus,
  validateMedication,
  searchMedications,
  formatReminderTime,
  isValidTime,
} from '../../utils/helpers';
import { Medication, MedicationLog } from '../../types/medication';

describe('Helpers', () => {
  describe('formatFrequency', () => {
    it('should format frequency correctly', () => {
      expect(formatFrequency({ times: 1, period: 'daily' })).toBe('1 time daily');
      expect(formatFrequency({ times: 3, period: 'daily' })).toBe('3 times daily');
      expect(formatFrequency({ times: 2, period: 'weekly' })).toBe('2 times weekly');
    });
  });

  describe('calculateAdherence', () => {
    const logs: MedicationLog[] = [
      {
        id: '1',
        medicationId: 'med1',
        takenAt: new Date(),
        scheduledFor: new Date(),
        status: 'taken',
      },
      {
        id: '2',
        medicationId: 'med1',
        takenAt: new Date(),
        scheduledFor: new Date(),
        status: 'taken',
      },
      {
        id: '3',
        medicationId: 'med1',
        takenAt: new Date(),
        scheduledFor: new Date(),
        status: 'missed',
      },
    ];

    it('should calculate adherence correctly', () => {
      const adherence = calculateAdherence(logs);
      expect(adherence).toBeCloseTo(66.67, 1);
    });

    it('should return 0 for empty logs', () => {
      expect(calculateAdherence([])).toBe(0);
    });

    it('should filter by medication ID', () => {
      const adherence = calculateAdherence(logs, 'med1');
      expect(adherence).toBeCloseTo(66.67, 1);
    });
  });

  describe('getAdherenceStatus', () => {
    it('should return correct status', () => {
      expect(getAdherenceStatus(95)).toBe('Excellent');
      expect(getAdherenceStatus(80)).toBe('Good');
      expect(getAdherenceStatus(60)).toBe('Fair');
      expect(getAdherenceStatus(40)).toBe('Needs Improvement');
    });
  });

  describe('validateMedication', () => {
    it('should validate complete medication', () => {
      const med: Partial<Medication> = {
        name: 'Aspirin',
        dosage: '100mg',
        purpose: 'Pain relief',
        frequency: { times: 1, period: 'daily' },
      };
      expect(validateMedication(med)).toEqual([]);
    });

    it('should return errors for incomplete medication', () => {
      const med: Partial<Medication> = {
        name: '',
      };
      const errors = validateMedication(med);
      expect(errors.length).toBeGreaterThan(0);
      expect(errors).toContain('Medication name is required');
    });
  });

  describe('searchMedications', () => {
    const medications: Medication[] = [
      {
        id: '1',
        name: 'Aspirin',
        genericName: 'Acetylsalicylic acid',
        dosage: '100mg',
        frequency: { times: 1, period: 'daily' },
        purpose: 'Pain relief',
        category: 'Pain Relief',
        ingredients: [],
        sideEffects: [],
        precautions: [],
        interactions: [],
        startDate: new Date(),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    it('should find medication by name', () => {
      const results = searchMedications(medications, 'aspirin');
      expect(results).toHaveLength(1);
      expect(results[0].name).toBe('Aspirin');
    });

    it('should return all medications for empty query', () => {
      const results = searchMedications(medications, '');
      expect(results).toHaveLength(1);
    });
  });

  describe('formatReminderTime', () => {
    it('should format time correctly', () => {
      expect(formatReminderTime('09:30')).toBe('9:30 AM');
      expect(formatReminderTime('15:45')).toBe('3:45 PM');
      expect(formatReminderTime('00:00')).toBe('12:00 AM');
      expect(formatReminderTime('12:00')).toBe('12:00 PM');
    });
  });

  describe('isValidTime', () => {
    it('should validate time strings', () => {
      expect(isValidTime('09:30')).toBe(true);
      expect(isValidTime('23:59')).toBe(true);
      expect(isValidTime('00:00')).toBe(true);
      expect(isValidTime('25:00')).toBe(false);
      expect(isValidTime('12:60')).toBe(false);
      expect(isValidTime('invalid')).toBe(false);
    });
  });
});
