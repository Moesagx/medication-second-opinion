import { Medication, MedicationLog } from '../types/medication';
import { format, parseISO, differenceInDays } from 'date-fns';

/**
 * Format medication frequency for display
 */
export const formatFrequency = (frequency: Medication['frequency']): string => {
  const { times, period } = frequency;
  return `${times} time${times > 1 ? 's' : ''} ${period}`;
};

/**
 * Calculate adherence rate for a medication
 */
export const calculateAdherence = (
  logs: MedicationLog[],
  medicationId?: string
): number => {
  const relevantLogs = medicationId
    ? logs.filter(log => log.medicationId === medicationId)
    : logs;

  if (relevantLogs.length === 0) return 0;

  const takenCount = relevantLogs.filter(log => log.status === 'taken').length;
  return (takenCount / relevantLogs.length) * 100;
};

/**
 * Get adherence status color
 */
export const getAdherenceColor = (adherenceRate: number): string => {
  if (adherenceRate >= 90) return '#10B981'; // Success
  if (adherenceRate >= 75) return '#F59E0B'; // Warning
  return '#EF4444'; // Error
};

/**
 * Get adherence status text
 */
export const getAdherenceStatus = (adherenceRate: number): string => {
  if (adherenceRate >= 90) return 'Excellent';
  if (adherenceRate >= 75) return 'Good';
  if (adherenceRate >= 50) return 'Fair';
  return 'Needs Improvement';
};

/**
 * Check if medication needs refill soon
 */
export const needsRefillSoon = (medication: Medication, daysThreshold = 7): boolean => {
  if (!medication.refillDate) return false;
  
  const daysUntilRefill = differenceInDays(
    new Date(medication.refillDate),
    new Date()
  );
  
  return daysUntilRefill <= daysThreshold && daysUntilRefill >= 0;
};

/**
 * Format date for display
 */
export const formatDate = (date: Date | string, formatStr = 'MMM d, yyyy'): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, formatStr);
};

/**
 * Generate unique ID
 */
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Group logs by date
 */
export const groupLogsByDate = (logs: MedicationLog[]): Record<string, MedicationLog[]> => {
  return logs.reduce((groups, log) => {
    const date = format(new Date(log.takenAt || log.scheduledFor), 'yyyy-MM-dd');
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(log);
    return groups;
  }, {} as Record<string, MedicationLog[]>);
};

/**
 * Calculate streak of consecutive days taking medications
 */
export const calculateStreak = (logs: MedicationLog[]): number => {
  if (logs.length === 0) return 0;

  const sortedLogs = [...logs].sort((a, b) => 
    new Date(b.takenAt || b.scheduledFor).getTime() - 
    new Date(a.takenAt || a.scheduledFor).getTime()
  );

  let streak = 0;
  let currentDate = new Date();
  
  for (const log of sortedLogs) {
    const logDate = new Date(log.takenAt || log.scheduledFor);
    const daysDiff = differenceInDays(currentDate, logDate);
    
    if (daysDiff <= 1 && log.status === 'taken') {
      streak++;
      currentDate = logDate;
    } else {
      break;
    }
  }
  
  return streak;
};

/**
 * Validate medication data
 */
export const validateMedication = (medication: Partial<Medication>): string[] => {
  const errors: string[] = [];

  if (!medication.name?.trim()) {
    errors.push('Medication name is required');
  }

  if (!medication.dosage?.trim()) {
    errors.push('Dosage is required');
  }

  if (!medication.purpose?.trim()) {
    errors.push('Purpose is required');
  }

  if (!medication.frequency?.times || medication.frequency.times < 1) {
    errors.push('Frequency must be at least 1');
  }

  return errors;
};

/**
 * Search medications by query
 */
export const searchMedications = (
  medications: Medication[],
  query: string
): Medication[] => {
  const lowerQuery = query.toLowerCase().trim();
  
  if (!lowerQuery) return medications;

  return medications.filter(med =>
    med.name.toLowerCase().includes(lowerQuery) ||
    med.genericName?.toLowerCase().includes(lowerQuery) ||
    med.purpose.toLowerCase().includes(lowerQuery) ||
    med.category.toLowerCase().includes(lowerQuery)
  );
};

/**
 * Sort medications by various criteria
 */
export const sortMedications = (
  medications: Medication[],
  sortBy: 'name' | 'date' | 'frequency' = 'name'
): Medication[] => {
  return [...medications].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'date':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case 'frequency':
        return b.frequency.times - a.frequency.times;
      default:
        return 0;
    }
  });
};

/**
 * Get time of day greeting
 */
export const getGreeting = (): string => {
  const hour = new Date().getHours();
  
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
};

/**
 * Format time for reminders
 */
export const formatReminderTime = (time: string): string => {
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours, 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minutes} ${ampm}`;
};

/**
 * Check if time string is valid
 */
export const isValidTime = (time: string): boolean => {
  const timeRegex = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/;
  return timeRegex.test(time);
};

/**
 * Get medication icon based on category
 */
export const getMedicationIcon = (category: string): string => {
  const iconMap: Record<string, string> = {
    'Pain Relief': 'pill',
    'Antibiotic': 'bacteria',
    'Heart & Blood Pressure': 'heart-pulse',
    'Diabetes': 'blood-bag',
    'Mental Health': 'brain',
    'Allergy': 'flower-pollen',
    'Vitamin & Supplement': 'leaf',
    'Digestive': 'stomach',
    'Respiratory': 'lungs',
    'Other': 'medication',
  };
  
  return iconMap[category] || 'pill';
};

/**
 * Truncate text with ellipsis
 */
export const truncate = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - 3) + '...';
};
