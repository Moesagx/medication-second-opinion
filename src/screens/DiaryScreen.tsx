import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Card, Button, FAB, SegmentedButtons } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMedicationStore } from '../store/medicationStore';
import { theme, spacing, typography } from '../theme/theme';
import { format, startOfWeek, startOfMonth, isWithinInterval } from 'date-fns';
import { MedicationLog } from '../types/medication';

export default function DiaryScreen() {
  const { logs, medications, addLog } = useMedicationStore();
  const [timeRange, setTimeRange] = useState('week');
  const [filteredLogs, setFilteredLogs] = useState<MedicationLog[]>([]);
  const [stats, setStats] = useState({ taken: 0, missed: 0, skipped: 0, total: 0 });

  useEffect(() => {
    filterLogs();
  }, [logs, timeRange]);

  const filterLogs = () => {
    const now = new Date();
    let startDate: Date;

    switch (timeRange) {
      case 'week':
        startDate = startOfWeek(now);
        break;
      case 'month':
        startDate = startOfMonth(now);
        break;
      default:
        startDate = new Date(0);
    }

    const filtered = logs.filter(log =>
      isWithinInterval(new Date(log.takenAt || log.scheduledFor), {
        start: startDate,
        end: now,
      })
    );

    setFilteredLogs(filtered.sort((a, b) => 
      new Date(b.takenAt || b.scheduledFor).getTime() - 
      new Date(a.takenAt || a.scheduledFor).getTime()
    ));

    // Calculate stats
    const taken = filtered.filter(l => l.status === 'taken').length;
    const missed = filtered.filter(l => l.status === 'missed').length;
    const skipped = filtered.filter(l => l.status === 'skipped').length;

    setStats({ taken, missed, skipped, total: filtered.length });
  };

  const getMedicationName = (medicationId: string) => {
    const med = medications.find(m => m.id === medicationId);
    return med?.name || 'Unknown';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'taken':
        return 'check-circle';
      case 'missed':
        return 'close-circle';
      case 'skipped':
        return 'minus-circle';
      default:
        return 'help-circle';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'taken':
        return theme.colors.success;
      case 'missed':
        return theme.colors.error;
      case 'skipped':
        return theme.colors.warning;
      default:
        return theme.colors.onSurface;
    }
  };

  const logMedication = (medicationId: string) => {
    const newLog: MedicationLog = {
      id: Date.now().toString(),
      medicationId,
      takenAt: new Date(),
      scheduledFor: new Date(),
      status: 'taken',
    };
    addLog(newLog);
  };

  const renderLogItem = ({ item }: { item: MedicationLog }) => (
    <Card style={styles.logCard}>
      <Card.Content>
        <View style={styles.logHeader}>
          <View style={styles.logInfo}>
            <Text style={styles.medicationName}>{getMedicationName(item.medicationId)}</Text>
            <Text style={styles.logTime}>
              {format(new Date(item.takenAt || item.scheduledFor), 'MMM d, yyyy • h:mm a')}
            </Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + '20' }]}>
            <MaterialCommunityIcons
              name={getStatusIcon(item.status)}
              size={24}
              color={getStatusColor(item.status)}
            />
            <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
              {item.status.toUpperCase()}
            </Text>
          </View>
        </View>
        {item.notes && (
          <Text style={styles.notes}>{item.notes}</Text>
        )}
        {item.sideEffectsReported && item.sideEffectsReported.length > 0 && (
          <View style={styles.sideEffects}>
            <MaterialCommunityIcons name="alert" size={16} color={theme.colors.warning} />
            <Text style={styles.sideEffectsText}>
              Side effects: {item.sideEffectsReported.join(', ')}
            </Text>
          </View>
        )}
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Medication Diary</Text>
        <Text style={styles.headerSubtitle}>Track your medication history</Text>
      </View>

      {/* Stats Card */}
      <Card style={styles.statsCard}>
        <Card.Content>
          <SegmentedButtons
            value={timeRange}
            onValueChange={setTimeRange}
            buttons={[
              { value: 'week', label: 'Week' },
              { value: 'month', label: 'Month' },
              { value: 'all', label: 'All' },
            ]}
            style={styles.segmentedButtons}
          />

          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <MaterialCommunityIcons name="check-circle" size={32} color={theme.colors.success} />
              <Text style={styles.statValue}>{stats.taken}</Text>
              <Text style={styles.statLabel}>Taken</Text>
            </View>
            <View style={styles.statItem}>
              <MaterialCommunityIcons name="close-circle" size={32} color={theme.colors.error} />
              <Text style={styles.statValue}>{stats.missed}</Text>
              <Text style={styles.statLabel}>Missed</Text>
            </View>
            <View style={styles.statItem}>
              <MaterialCommunityIcons name="minus-circle" size={32} color={theme.colors.warning} />
              <Text style={styles.statValue}>{stats.skipped}</Text>
              <Text style={styles.statLabel}>Skipped</Text>
            </View>
          </View>

          {stats.total > 0 && (
            <View style={styles.adherenceContainer}>
              <Text style={styles.adherenceText}>
                Adherence Rate: {((stats.taken / stats.total) * 100).toFixed(1)}%
              </Text>
            </View>
          )}
        </Card.Content>
      </Card>

      {/* Logs List */}
      {filteredLogs.length > 0 ? (
        <FlatList
          data={filteredLogs}
          renderItem={renderLogItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <MaterialCommunityIcons
            name="book-open-outline"
            size={64}
            color={theme.colors.onSurface}
            style={{ opacity: 0.3 }}
          />
          <Text style={styles.emptyText}>No medication logs yet</Text>
          <Text style={styles.emptySubtext}>
            Start tracking your medications to see your history here
          </Text>
        </View>
      )}

      <FAB
        icon="plus"
        label="Log Medication"
        style={styles.fab}
        onPress={() => {/* Quick log modal */}}
      />
    </View>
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
  statsCard: {
    margin: spacing.md,
    elevation: 2,
  },
  segmentedButtons: {
    marginBottom: spacing.lg,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    ...typography.h3,
    marginTop: spacing.sm,
  },
  statLabel: {
    ...typography.caption,
    color: theme.colors.onSurface,
    opacity: 0.7,
  },
  adherenceContainer: {
    marginTop: spacing.lg,
    padding: spacing.md,
    backgroundColor: theme.colors.success + '10',
    borderRadius: 8,
    alignItems: 'center',
  },
  adherenceText: {
    ...typography.h4,
    color: theme.colors.success,
  },
  listContent: {
    padding: spacing.md,
    paddingBottom: 80,
  },
  logCard: {
    marginBottom: spacing.md,
    elevation: 2,
  },
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  logInfo: {
    flex: 1,
    marginRight: spacing.md,
  },
  medicationName: {
    ...typography.h4,
    marginBottom: spacing.xs,
  },
  logTime: {
    ...typography.caption,
    color: theme.colors.onSurface,
    opacity: 0.7,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.sm,
    borderRadius: 8,
    gap: spacing.xs,
  },
  statusText: {
    ...typography.caption,
    fontWeight: '600',
  },
  notes: {
    ...typography.body,
    marginTop: spacing.md,
    padding: spacing.md,
    backgroundColor: theme.colors.background,
    borderRadius: 8,
  },
  sideEffects: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
    padding: spacing.sm,
    backgroundColor: theme.colors.warning + '10',
    borderRadius: 8,
  },
  sideEffectsText: {
    ...typography.caption,
    marginLeft: spacing.sm,
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  emptyText: {
    ...typography.h4,
    marginTop: spacing.lg,
    textAlign: 'center',
    color: theme.colors.onSurface,
    opacity: 0.6,
  },
  emptySubtext: {
    ...typography.body,
    marginTop: spacing.sm,
    textAlign: 'center',
    color: theme.colors.onSurface,
    opacity: 0.4,
  },
  fab: {
    position: 'absolute',
    right: spacing.md,
    bottom: spacing.md,
    backgroundColor: theme.colors.primary,
  },
});
