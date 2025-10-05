import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Card, Button, ProgressBar } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMedicationStore } from '../store/medicationStore';
import { theme, spacing, typography } from '../theme/theme';
import { format, startOfDay, isToday } from 'date-fns';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }: any) {
  const { medications, logs } = useMedicationStore();
  const [todayStats, setTodayStats] = useState({ taken: 0, total: 0, adherence: 0 });

  useEffect(() => {
    calculateTodayStats();
  }, [logs, medications]);

  const calculateTodayStats = () => {
    const todayLogs = logs.filter(log => 
      isToday(new Date(log.scheduledFor))
    );
    
    const taken = todayLogs.filter(log => log.status === 'taken').length;
    const total = todayLogs.length;
    const adherence = total > 0 ? (taken / total) * 100 : 0;
    
    setTodayStats({ taken, total, adherence });
  };

  const upcomingMedications = medications
    .filter(med => !med.endDate || new Date(med.endDate) >= new Date())
    .slice(0, 3);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Welcome Back!</Text>
        <Text style={styles.headerSubtitle}>{format(new Date(), 'EEEE, MMMM d')}</Text>
      </View>

      {/* Today's Overview */}
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.statsHeader}>
            <MaterialCommunityIcons name="calendar-today" size={32} color={theme.colors.primary} />
            <View style={styles.statsText}>
              <Text style={styles.cardTitle}>Today's Progress</Text>
              <Text style={styles.statsNumbers}>
                {todayStats.taken} of {todayStats.total} doses taken
              </Text>
            </View>
          </View>
          <ProgressBar 
            progress={todayStats.adherence / 100} 
            color={theme.colors.success}
            style={styles.progressBar}
          />
          <Text style={styles.adherenceText}>
            {todayStats.adherence.toFixed(0)}% adherence today
          </Text>
        </Card.Content>
      </Card>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Medications', { screen: 'AddMedication' })}
          >
            <MaterialCommunityIcons name="pill" size={32} color={theme.colors.primary} />
            <Text style={styles.actionText}>Add Medication</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Medications', { screen: 'Interactions' })}
          >
            <MaterialCommunityIcons name="alert-circle" size={32} color={theme.colors.warning} />
            <Text style={styles.actionText}>Check Interactions</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('AI Assistant')}
          >
            <MaterialCommunityIcons name="robot" size={32} color={theme.colors.secondary} />
            <Text style={styles.actionText}>Ask AI</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Upcoming Medications */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Your Medications</Text>
        {upcomingMedications.length > 0 ? (
          upcomingMedications.map((med) => (
            <Card 
              key={med.id} 
              style={styles.medCard}
              onPress={() => navigation.navigate('Medications', {
                screen: 'MedicationDetail',
                params: { medicationId: med.id }
              })}
            >
              <Card.Content>
                <View style={styles.medRow}>
                  <View style={styles.medIcon}>
                    <MaterialCommunityIcons name="pill" size={24} color={theme.colors.primary} />
                  </View>
                  <View style={styles.medInfo}>
                    <Text style={styles.medName}>{med.name}</Text>
                    <Text style={styles.medDosage}>
                      {med.dosage} • {med.frequency.times}x {med.frequency.period}
                    </Text>
                    <Text style={styles.medPurpose}>{med.purpose}</Text>
                  </View>
                </View>
              </Card.Content>
            </Card>
          ))
        ) : (
          <Card style={styles.emptyCard}>
            <Card.Content>
              <Text style={styles.emptyText}>
                No medications added yet. Tap "Add Medication" to get started!
              </Text>
            </Card.Content>
          </Card>
        )}
        
        {medications.length > 3 && (
          <Button 
            mode="text" 
            onPress={() => navigation.navigate('Medications')}
            style={styles.viewAllButton}
          >
            View All Medications
          </Button>
        )}
      </View>

      {/* Health Tips */}
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.tipHeader}>
            <MaterialCommunityIcons name="lightbulb" size={24} color={theme.colors.warning} />
            <Text style={styles.cardTitle}>Daily Tip</Text>
          </View>
          <Text style={styles.tipText}>
            Taking medications at the same time each day helps maintain consistent levels in your body and improves treatment effectiveness.
          </Text>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    padding: spacing.lg,
    backgroundColor: theme.colors.primary,
  },
  headerTitle: {
    ...typography.h2,
    color: '#fff',
  },
  headerSubtitle: {
    ...typography.body,
    color: '#fff',
    opacity: 0.9,
    marginTop: spacing.xs,
  },
  card: {
    margin: spacing.md,
    elevation: 2,
  },
  statsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  statsText: {
    marginLeft: spacing.md,
    flex: 1,
  },
  cardTitle: {
    ...typography.h4,
    marginBottom: spacing.xs,
  },
  statsNumbers: {
    ...typography.body,
    color: theme.colors.onSurface,
    opacity: 0.7,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    marginVertical: spacing.md,
  },
  adherenceText: {
    ...typography.caption,
    color: theme.colors.success,
    fontWeight: '600',
  },
  section: {
    padding: spacing.md,
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: spacing.md,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    padding: spacing.md,
    borderRadius: 12,
    width: width / 3 - spacing.lg,
    elevation: 2,
  },
  actionText: {
    ...typography.caption,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  medCard: {
    marginBottom: spacing.md,
    elevation: 2,
  },
  medRow: {
    flexDirection: 'row',
  },
  medIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  medInfo: {
    flex: 1,
  },
  medName: {
    ...typography.h4,
    marginBottom: spacing.xs,
  },
  medDosage: {
    ...typography.caption,
    color: theme.colors.primary,
    marginBottom: spacing.xs,
  },
  medPurpose: {
    ...typography.small,
    color: theme.colors.onSurface,
    opacity: 0.7,
  },
  emptyCard: {
    marginBottom: spacing.md,
    elevation: 1,
  },
  emptyText: {
    ...typography.body,
    textAlign: 'center',
    color: theme.colors.onSurface,
    opacity: 0.6,
  },
  viewAllButton: {
    marginTop: spacing.sm,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  tipText: {
    ...typography.body,
    lineHeight: 22,
    color: theme.colors.onSurface,
    opacity: 0.8,
  },
});
