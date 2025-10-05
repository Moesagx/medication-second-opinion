import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Card, Chip } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Medication } from '../types/medication';
import { theme, spacing, typography } from '../theme/theme';
import { formatFrequency } from '../utils/helpers';

interface MedicationCardProps {
  medication: Medication;
  onPress: () => void;
  showStatus?: boolean;
}

export default function MedicationCard({
  medication,
  onPress,
  showStatus = false,
}: MedicationCardProps) {
  return (
    <Card style={styles.card} onPress={onPress}>
      <Card.Content>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <MaterialCommunityIcons
              name="pill"
              size={24}
              color={theme.colors.primary}
            />
          </View>
          <View style={styles.info}>
            <Text style={styles.name}>{medication.name}</Text>
            {medication.genericName && (
              <Text style={styles.genericName}>{medication.genericName}</Text>
            )}
          </View>
        </View>

        <View style={styles.details}>
          <View style={styles.detailItem}>
            <MaterialCommunityIcons
              name="clock-outline"
              size={16}
              color={theme.colors.onSurface}
            />
            <Text style={styles.detailText}>
              {formatFrequency(medication.frequency)}
            </Text>
          </View>
          <View style={styles.detailItem}>
            <MaterialCommunityIcons
              name="pill"
              size={16}
              color={theme.colors.onSurface}
            />
            <Text style={styles.detailText}>{medication.dosage}</Text>
          </View>
        </View>

        <Chip style={styles.chip} textStyle={styles.chipText}>
          {medication.category}
        </Chip>

        <Text style={styles.purpose} numberOfLines={2}>
          {medication.purpose}
        </Text>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.md,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  info: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    ...typography.h4,
    marginBottom: spacing.xs,
  },
  genericName: {
    ...typography.caption,
    color: theme.colors.onSurface,
    opacity: 0.7,
  },
  details: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: spacing.lg,
  },
  detailText: {
    ...typography.caption,
    marginLeft: spacing.xs,
  },
  chip: {
    alignSelf: 'flex-start',
    marginBottom: spacing.sm,
  },
  chipText: {
    fontSize: 12,
  },
  purpose: {
    ...typography.body,
    color: theme.colors.onSurface,
    opacity: 0.7,
  },
});
