import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { Button, Card, Chip, Divider } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMedicationStore } from '../store/medicationStore';
import { theme, spacing, typography } from '../theme/theme';
import { format } from 'date-fns';

export default function MedicationDetailScreen({ route, navigation }: any) {
  const { medicationId } = route.params;
  const { medications, deleteMedication, logs } = useMedicationStore();
  const medication = medications.find(m => m.id === medicationId);

  if (!medication) {
    return (
      <View style={styles.container}>
        <Text>Medication not found</Text>
      </View>
    );
  }

  const medicationLogs = logs.filter(log => log.medicationId === medicationId);
  const takenCount = medicationLogs.filter(log => log.status === 'taken').length;
  const adherenceRate = medicationLogs.length > 0 
    ? (takenCount / medicationLogs.length) * 100 
    : 0;

  const handleDelete = () => {
    Alert.alert(
      'Delete Medication',
      'Are you sure you want to delete this medication?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteMedication(medicationId);
            navigation.goBack();
          },
        },
      ]
    );
  };

  const InfoSection = ({ icon, title, content }: any) => (
    <View style={styles.infoSection}>
      <View style={styles.infoHeader}>
        <MaterialCommunityIcons name={icon} size={24} color={theme.colors.primary} />
        <Text style={styles.infoTitle}>{title}</Text>
      </View>
      <Text style={styles.infoContent}>{content}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.name}>{medication.name}</Text>
        {medication.genericName && (
          <Text style={styles.genericName}>{medication.genericName}</Text>
        )}
        <Chip style={styles.categoryChip}>{medication.category}</Chip>
      </View>

      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.cardTitle}>Dosage Information</Text>
          <View style={styles.dosageRow}>
            <View style={styles.dosageItem}>
              <MaterialCommunityIcons name="pill" size={32} color={theme.colors.primary} />
              <Text style={styles.dosageValue}>{medication.dosage}</Text>
              <Text style={styles.dosageLabel}>Per Dose</Text>
            </View>
            <View style={styles.dosageItem}>
              <MaterialCommunityIcons name="clock-outline" size={32} color={theme.colors.secondary} />
              <Text style={styles.dosageValue}>{medication.frequency.times}x</Text>
              <Text style={styles.dosageLabel}>{medication.frequency.period}</Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.cardTitle}>Adherence</Text>
          <View style={styles.adherenceContainer}>
            <Text style={styles.adherenceRate}>{adherenceRate.toFixed(0)}%</Text>
            <Text style={styles.adherenceLabel}>
              {takenCount} of {medicationLogs.length} doses taken
            </Text>
          </View>
        </Card.Content>
      </Card>

      <InfoSection
        icon="text-box-outline"
        title="Purpose"
        content={medication.purpose}
      />

      {medication.ingredients.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ingredients</Text>
          <View style={styles.chipContainer}>
            {medication.ingredients.map((ingredient, index) => (
              <Chip key={index} style={styles.chip}>{ingredient}</Chip>
            ))}
          </View>
        </View>
      )}

      {medication.sideEffects.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="alert" size={24} color={theme.colors.warning} />
            <Text style={styles.sectionTitle}>Possible Side Effects</Text>
          </View>
          {medication.sideEffects.map((effect, index) => (
            <View key={index} style={styles.listItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.listText}>{effect}</Text>
            </View>
          ))}
        </View>
      )}

      {medication.precautions.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="shield-alert" size={24} color={theme.colors.error} />
            <Text style={styles.sectionTitle}>Precautions</Text>
          </View>
          {medication.precautions.map((precaution, index) => (
            <View key={index} style={styles.listItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.listText}>{precaution}</Text>
            </View>
          ))}
        </View>
      )}

      {medication.notes && (
        <InfoSection
          icon="note-text"
          title="Notes"
          content={medication.notes}
        />
      )}

      <View style={styles.metadata}>
        <Text style={styles.metadataText}>
          Started: {format(new Date(medication.startDate), 'MMM d, yyyy')}
        </Text>
        {medication.endDate && (
          <Text style={styles.metadataText}>
            Ends: {format(new Date(medication.endDate), 'MMM d, yyyy')}
          </Text>
        )}
      </View>

      <View style={styles.actions}>
        <Button
          mode="outlined"
          onPress={() => {/* Edit functionality */}}
          style={styles.actionButton}
          icon="pencil"
        >
          Edit
        </Button>
        <Button
          mode="outlined"
          onPress={handleDelete}
          style={styles.actionButton}
          buttonColor={theme.colors.error}
          textColor="#fff"
          icon="delete"
        >
          Delete
        </Button>
      </View>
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
  name: {
    ...typography.h2,
    color: '#fff',
  },
  genericName: {
    ...typography.body,
    color: '#fff',
    opacity: 0.9,
    marginTop: spacing.xs,
  },
  categoryChip: {
    alignSelf: 'flex-start',
    marginTop: spacing.md,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  card: {
    margin: spacing.md,
    elevation: 2,
  },
  cardTitle: {
    ...typography.h4,
    marginBottom: spacing.md,
  },
  dosageRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  dosageItem: {
    alignItems: 'center',
  },
  dosageValue: {
    ...typography.h3,
    marginTop: spacing.sm,
  },
  dosageLabel: {
    ...typography.caption,
    color: theme.colors.onSurface,
    opacity: 0.7,
  },
  adherenceContainer: {
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  adherenceRate: {
    ...typography.h1,
    color: theme.colors.success,
  },
  adherenceLabel: {
    ...typography.body,
    color: theme.colors.onSurface,
    opacity: 0.7,
    marginTop: spacing.sm,
  },
  infoSection: {
    margin: spacing.md,
    padding: spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    elevation: 1,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  infoTitle: {
    ...typography.h4,
    marginLeft: spacing.md,
  },
  infoContent: {
    ...typography.body,
    lineHeight: 22,
    color: theme.colors.onSurface,
    opacity: 0.8,
  },
  section: {
    margin: spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.h4,
    marginLeft: spacing.sm,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chip: {
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  listItem: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
  },
  bullet: {
    ...typography.body,
    marginRight: spacing.sm,
    color: theme.colors.primary,
  },
  listText: {
    ...typography.body,
    flex: 1,
    lineHeight: 22,
  },
  metadata: {
    margin: spacing.md,
    padding: spacing.md,
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
  },
  metadataText: {
    ...typography.caption,
    color: theme.colors.onSurface,
    opacity: 0.7,
    marginBottom: spacing.xs,
  },
  actions: {
    flexDirection: 'row',
    padding: spacing.md,
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  actionButton: {
    flex: 1,
  },
});
