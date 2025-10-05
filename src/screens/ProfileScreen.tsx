import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  Switch,
} from 'react-native';
import { Card, Button, List, Divider } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMedicationStore } from '../store/medicationStore';
import { clearAllData } from '../services/database';
import { aiService } from '../services/aiService';
import { theme, spacing, typography } from '../theme/theme';

export default function ProfileScreen() {
  const { medications, logs } = useMedicationStore();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);
  const [aiEnabled, setAiEnabled] = useState(true);

  const handleClearData = () => {
    Alert.alert(
      'Clear All Data',
      'This will delete all your medications, logs, and settings. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear Data',
          style: 'destructive',
          onPress: async () => {
            await clearAllData();
            aiService.clearHistory();
            Alert.alert('Success', 'All data has been cleared');
          },
        },
      ]
    );
  };

  const handleExportData = () => {
    Alert.alert(
      'Export Data',
      'Your data would be exported as a JSON file. This feature is coming soon!',
      [{ text: 'OK' }]
    );
  };

  const adherenceRate = logs.length > 0
    ? (logs.filter(l => l.status === 'taken').length / logs.length) * 100
    : 0;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <MaterialCommunityIcons name="account" size={48} color="#fff" />
        </View>
        <Text style={styles.headerTitle}>My Profile</Text>
        <Text style={styles.headerSubtitle}>Manage your account and settings</Text>
      </View>

      {/* Statistics */}
      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.cardTitle}>Your Statistics</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statBox}>
              <MaterialCommunityIcons name="pill" size={32} color={theme.colors.primary} />
              <Text style={styles.statValue}>{medications.length}</Text>
              <Text style={styles.statLabel}>Medications</Text>
            </View>
            <View style={styles.statBox}>
              <MaterialCommunityIcons name="chart-line" size={32} color={theme.colors.success} />
              <Text style={styles.statValue}>{adherenceRate.toFixed(0)}%</Text>
              <Text style={styles.statLabel}>Adherence</Text>
            </View>
            <View style={styles.statBox}>
              <MaterialCommunityIcons name="book-check" size={32} color={theme.colors.info} />
              <Text style={styles.statValue}>{logs.length}</Text>
              <Text style={styles.statLabel}>Total Logs</Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Settings */}
      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.cardTitle}>Settings</Text>
        </Card.Content>
        <List.Item
          title="Notifications"
          description="Enable medication reminders"
          left={props => <List.Icon {...props} icon="bell" />}
          right={() => (
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              color={theme.colors.primary}
            />
          )}
        />
        <Divider />
        <List.Item
          title="Dark Mode"
          description="Switch to dark theme"
          left={props => <List.Icon {...props} icon="theme-light-dark" />}
          right={() => (
            <Switch
              value={darkModeEnabled}
              onValueChange={setDarkModeEnabled}
              color={theme.colors.primary}
            />
          )}
        />
        <Divider />
        <List.Item
          title="AI Assistant"
          description="Enable AI-powered features"
          left={props => <List.Icon {...props} icon="robot" />}
          right={() => (
            <Switch
              value={aiEnabled}
              onValueChange={setAiEnabled}
              color={theme.colors.primary}
            />
          )}
        />
      </Card>

      {/* Data Management */}
      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.cardTitle}>Data Management</Text>
        </Card.Content>
        <List.Item
          title="Export Data"
          description="Download your medication data"
          left={props => <List.Icon {...props} icon="download" />}
          onPress={handleExportData}
        />
        <Divider />
        <List.Item
          title="Clear All Data"
          description="Delete all medications and logs"
          left={props => <List.Icon {...props} icon="delete" color={theme.colors.error} />}
          onPress={handleClearData}
        />
      </Card>

      {/* Privacy & Security */}
      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.cardTitle}>Privacy & Security</Text>
          <View style={styles.privacyInfo}>
            <MaterialCommunityIcons name="shield-check" size={24} color={theme.colors.success} />
            <View style={styles.privacyText}>
              <Text style={styles.privacyTitle}>Your data is secure</Text>
              <Text style={styles.privacyDescription}>
                All your health data is stored locally on your device and encrypted for your privacy.
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* About */}
      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.cardTitle}>About</Text>
        </Card.Content>
        <List.Item
          title="Version"
          description="1.0.0"
          left={props => <List.Icon {...props} icon="information" />}
        />
        <Divider />
        <List.Item
          title="Privacy Policy"
          left={props => <List.Icon {...props} icon="file-document" />}
          onPress={() => Alert.alert('Privacy Policy', 'Opens privacy policy')}
        />
        <Divider />
        <List.Item
          title="Terms of Service"
          left={props => <List.Icon {...props} icon="file-document" />}
          onPress={() => Alert.alert('Terms of Service', 'Opens terms of service')}
        />
        <Divider />
        <List.Item
          title="Contact Support"
          left={props => <List.Icon {...props} icon="email" />}
          onPress={() => Alert.alert('Contact Support', 'support@medicare.app')}
        />
      </Card>

      {/* Health Disclaimer */}
      <Card style={[styles.card, styles.disclaimerCard]}>
        <Card.Content>
          <View style={styles.disclaimer}>
            <MaterialCommunityIcons name="alert-circle" size={24} color={theme.colors.warning} />
            <Text style={styles.disclaimerText}>
              Medical Disclaimer: This app is for informational purposes only and does not replace 
              professional medical advice, diagnosis, or treatment. Always seek the advice of your 
              physician or other qualified health provider.
            </Text>
          </View>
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
    padding: spacing.xl,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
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
    marginBottom: 0,
    marginTop: spacing.md,
    elevation: 2,
  },
  cardTitle: {
    ...typography.h4,
    marginBottom: spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statBox: {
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
  privacyInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  privacyText: {
    flex: 1,
    marginLeft: spacing.md,
  },
  privacyTitle: {
    ...typography.h4,
    fontSize: 16,
    marginBottom: spacing.xs,
  },
  privacyDescription: {
    ...typography.body,
    color: theme.colors.onSurface,
    opacity: 0.7,
    lineHeight: 20,
  },
  disclaimerCard: {
    marginBottom: spacing.xxl,
    backgroundColor: theme.colors.warning + '10',
  },
  disclaimer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  disclaimerText: {
    ...typography.caption,
    flex: 1,
    marginLeft: spacing.md,
    lineHeight: 18,
    color: theme.colors.onSurface,
  },
});
