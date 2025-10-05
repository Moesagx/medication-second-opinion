import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { Card, Button } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMedicationStore } from '../store/medicationStore';
import { checkDrugInteractions } from '../services/drugAPI';
import { theme, spacing, typography } from '../theme/theme';
import { DrugInteraction } from '../types/medication';

export default function InteractionsScreen() {
  const { medications } = useMedicationStore();
  const [interactions, setInteractions] = useState<DrugInteraction[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    checkInteractions();
  }, [medications]);

  const checkInteractions = async () => {
    if (medications.length < 2) {
      setInteractions([]);
      return;
    }

    setLoading(true);
    try {
      const drugNames = medications.map(m => m.name);
      const results = await checkDrugInteractions(drugNames);
      setInteractions(results);
    } catch (error) {
      console.error('Error checking interactions:', error);
    } finally {
      setLoading(false);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'severe':
        return theme.colors.error;
      case 'moderate':
        return theme.colors.warning;
      case 'mild':
        return theme.colors.info;
      default:
        return theme.colors.onSurface;
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'severe':
        return 'alert-octagon';
      case 'moderate':
        return 'alert';
      case 'mild':
        return 'information';
      default:
        return 'information';
    }
  };

  if (medications.length < 2) {
    return (
      <View style={styles.emptyContainer}>
        <MaterialCommunityIcons
          name="medication-outline"
          size={64}
          color={theme.colors.onSurface}
          style={{ opacity: 0.3 }}
        />
        <Text style={styles.emptyText}>
          Add at least 2 medications to check for interactions
        </Text>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={styles.loadingText}>Checking for interactions...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.headerCard}>
        <Card.Content>
          <View style={styles.headerContent}>
            <MaterialCommunityIcons
              name="shield-check"
              size={48}
              color={theme.colors.primary}
            />
            <View style={styles.headerText}>
              <Text style={styles.headerTitle}>Interaction Check</Text>
              <Text style={styles.headerSubtitle}>
                Analyzing {medications.length} medications
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {interactions.length === 0 ? (
        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.safeContainer}>
              <MaterialCommunityIcons
                name="check-circle"
                size={64}
                color={theme.colors.success}
              />
              <Text style={styles.safeTitle}>No Interactions Detected</Text>
              <Text style={styles.safeText}>
                Based on available data, your current medications don't have known
                interactions. However, always consult your healthcare provider.
              </Text>
            </View>
          </Card.Content>
        </Card>
      ) : (
        <>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              {interactions.length} Interaction{interactions.length > 1 ? 's' : ''} Found
            </Text>
          </View>

          {interactions.map((interaction, index) => (
            <Card key={index} style={styles.interactionCard}>
              <Card.Content>
                <View style={styles.interactionHeader}>
                  <MaterialCommunityIcons
                    name={getSeverityIcon(interaction.severity)}
                    size={32}
                    color={getSeverityColor(interaction.severity)}
                  />
                  <View style={styles.interactionHeaderText}>
                    <Text
                      style={[
                        styles.severityText,
                        { color: getSeverityColor(interaction.severity) },
                      ]}
                    >
                      {interaction.severity.toUpperCase()} SEVERITY
                    </Text>
                    <Text style={styles.medicationsText}>
                      {interaction.medications.join(' + ')}
                    </Text>
                  </View>
                </View>

                <View style={styles.divider} />

                <View style={styles.interactionSection}>
                  <Text style={styles.interactionLabel}>Description</Text>
                  <Text style={styles.interactionText}>
                    {interaction.description}
                  </Text>
                </View>

                <View style={styles.interactionSection}>
                  <Text style={styles.interactionLabel}>Recommendation</Text>
                  <Text style={styles.recommendationText}>
                    {interaction.recommendation}
                  </Text>
                </View>
              </Card.Content>
            </Card>
          ))}
        </>
      )}

      <Card style={styles.infoCard}>
        <Card.Content>
          <Text style={styles.infoTitle}>Important Information</Text>
          <View style={styles.infoItem}>
            <MaterialCommunityIcons name="information" size={20} color={theme.colors.info} />
            <Text style={styles.infoText}>
              This tool checks for known drug interactions based on available databases
            </Text>
          </View>
          <View style={styles.infoItem}>
            <MaterialCommunityIcons name="doctor" size={20} color={theme.colors.info} />
            <Text style={styles.infoText}>
              Always consult your healthcare provider before making changes to your medications
            </Text>
          </View>
          <View style={styles.infoItem}>
            <MaterialCommunityIcons name="alert" size={20} color={theme.colors.info} />
            <Text style={styles.infoText}>
              Report any unusual symptoms or side effects to your doctor immediately
            </Text>
          </View>
        </Card.Content>
      </Card>

      <Button
        mode="contained"
        onPress={checkInteractions}
        style={styles.refreshButton}
        icon="refresh"
      >
        Re-check Interactions
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    ...typography.body,
    marginTop: spacing.md,
    color: theme.colors.onSurface,
  },
  headerCard: {
    margin: spacing.md,
    elevation: 2,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerText: {
    marginLeft: spacing.md,
    flex: 1,
  },
  headerTitle: {
    ...typography.h3,
  },
  headerSubtitle: {
    ...typography.body,
    color: theme.colors.onSurface,
    opacity: 0.7,
    marginTop: spacing.xs,
  },
  card: {
    margin: spacing.md,
    elevation: 2,
  },
  safeContainer: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  safeTitle: {
    ...typography.h3,
    color: theme.colors.success,
    marginTop: spacing.md,
  },
  safeText: {
    ...typography.body,
    textAlign: 'center',
    marginTop: spacing.md,
    color: theme.colors.onSurface,
    opacity: 0.7,
    lineHeight: 22,
  },
  section: {
    padding: spacing.md,
  },
  sectionTitle: {
    ...typography.h4,
  },
  interactionCard: {
    margin: spacing.md,
    marginTop: 0,
    elevation: 3,
  },
  interactionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  interactionHeaderText: {
    marginLeft: spacing.md,
    flex: 1,
  },
  severityText: {
    ...typography.caption,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  medicationsText: {
    ...typography.h4,
    marginTop: spacing.xs,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.onSurface,
    opacity: 0.1,
    marginVertical: spacing.md,
  },
  interactionSection: {
    marginBottom: spacing.md,
  },
  interactionLabel: {
    ...typography.caption,
    fontWeight: '600',
    color: theme.colors.onSurface,
    opacity: 0.7,
    marginBottom: spacing.xs,
  },
  interactionText: {
    ...typography.body,
    lineHeight: 22,
  },
  recommendationText: {
    ...typography.body,
    lineHeight: 22,
    color: theme.colors.error,
    fontWeight: '500',
  },
  infoCard: {
    margin: spacing.md,
    backgroundColor: theme.colors.info + '10',
  },
  infoTitle: {
    ...typography.h4,
    marginBottom: spacing.md,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  infoText: {
    ...typography.body,
    marginLeft: spacing.sm,
    flex: 1,
    lineHeight: 20,
  },
  refreshButton: {
    margin: spacing.md,
    marginBottom: spacing.xl,
  },
});
