import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import {
  TextInput,
  Button,
  SegmentedButtons,
  Chip,
} from 'react-native-paper';
import { useMedicationStore } from '../store/medicationStore';
import { theme, spacing, typography } from '../theme/theme';
import { Medication, MedicationCategory } from '../types/medication';
import { searchMedications } from '../services/drugAPI';

export default function AddMedicationScreen({ navigation }: any) {
  const { addMedication } = useMedicationStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // Form state
  const [name, setName] = useState('');
  const [genericName, setGenericName] = useState('');
  const [dosage, setDosage] = useState('');
  const [purpose, setPurpose] = useState('');
  const [frequency, setFrequency] = useState('1');
  const [period, setPeriod] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [category, setCategory] = useState<MedicationCategory>('Other');
  const [notes, setNotes] = useState('');

  const categories: MedicationCategory[] = [
    'Pain Relief',
    'Antibiotic',
    'Heart & Blood Pressure',
    'Diabetes',
    'Mental Health',
    'Allergy',
    'Vitamin & Supplement',
    'Digestive',
    'Respiratory',
    'Other',
  ];

  const handleSearch = async () => {
    if (searchQuery.length < 2) return;

    setIsSearching(true);
    try {
      const results = await searchMedications(searchQuery);
      setSearchResults(results);
    } catch (error) {
      Alert.alert('Error', 'Failed to search medications');
    } finally {
      setIsSearching(false);
    }
  };

  const selectSearchResult = (result: any) => {
    setName(result.name);
    setGenericName(result.genericName || '');
    setSearchResults([]);
    setSearchQuery('');
  };

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter a medication name');
      return;
    }

    if (!dosage.trim()) {
      Alert.alert('Error', 'Please enter the dosage');
      return;
    }

    if (!purpose.trim()) {
      Alert.alert('Error', 'Please enter the purpose');
      return;
    }

    const newMedication: Medication = {
      id: Date.now().toString(),
      name: name.trim(),
      genericName: genericName.trim() || undefined,
      dosage: dosage.trim(),
      frequency: {
        times: parseInt(frequency),
        period,
      },
      purpose: purpose.trim(),
      ingredients: [],
      sideEffects: [],
      precautions: [],
      interactions: [],
      category,
      notes: notes.trim() || undefined,
      startDate: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    addMedication(newMedication);
    Alert.alert('Success', 'Medication added successfully', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Search Medication Database</Text>
        <View style={styles.searchContainer}>
          <TextInput
            label="Search for medication"
            value={searchQuery}
            onChangeText={setSearchQuery}
            mode="outlined"
            style={styles.input}
            right={<TextInput.Icon icon="magnify" onPress={handleSearch} />}
          />
          {isSearching && <Text style={styles.searchingText}>Searching...</Text>}
          {searchResults.length > 0 && (
            <View style={styles.resultsContainer}>
              {searchResults.map((result, index) => (
                <Chip
                  key={index}
                  onPress={() => selectSearchResult(result)}
                  style={styles.resultChip}
                >
                  {result.name}
                </Chip>
              ))}
            </View>
          )}
        </View>

        <Text style={styles.sectionTitle}>Or Enter Manually</Text>
        
        <TextInput
          label="Medication Name *"
          value={name}
          onChangeText={setName}
          mode="outlined"
          style={styles.input}
        />

        <TextInput
          label="Generic Name (optional)"
          value={genericName}
          onChangeText={setGenericName}
          mode="outlined"
          style={styles.input}
        />

        <TextInput
          label="Dosage *"
          value={dosage}
          onChangeText={setDosage}
          mode="outlined"
          style={styles.input}
          placeholder="e.g., 500mg, 10ml, 1 tablet"
        />

        <TextInput
          label="Purpose *"
          value={purpose}
          onChangeText={setPurpose}
          mode="outlined"
          style={styles.input}
          placeholder="What is this medication for?"
          multiline
        />

        <Text style={styles.label}>Frequency *</Text>
        <View style={styles.frequencyContainer}>
          <TextInput
            label="Times per period"
            value={frequency}
            onChangeText={setFrequency}
            mode="outlined"
            keyboardType="numeric"
            style={styles.frequencyInput}
          />
          <SegmentedButtons
            value={period}
            onValueChange={(value) => setPeriod(value as any)}
            buttons={[
              { value: 'daily', label: 'Daily' },
              { value: 'weekly', label: 'Weekly' },
              { value: 'monthly', label: 'Monthly' },
            ]}
            style={styles.segmentedButtons}
          />
        </View>

        <Text style={styles.label}>Category *</Text>
        <View style={styles.categoryContainer}>
          {categories.map((cat) => (
            <Chip
              key={cat}
              selected={category === cat}
              onPress={() => setCategory(cat)}
              style={styles.categoryChip}
            >
              {cat}
            </Chip>
          ))}
        </View>

        <TextInput
          label="Notes (optional)"
          value={notes}
          onChangeText={setNotes}
          mode="outlined"
          style={styles.input}
          multiline
          numberOfLines={3}
        />

        <Button
          mode="contained"
          onPress={handleSave}
          style={styles.saveButton}
          contentStyle={styles.saveButtonContent}
        >
          Save Medication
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
  content: {
    padding: spacing.md,
  },
  sectionTitle: {
    ...typography.h4,
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  searchContainer: {
    marginBottom: spacing.lg,
  },
  searchingText: {
    ...typography.caption,
    marginTop: spacing.sm,
    color: theme.colors.primary,
  },
  resultsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing.md,
  },
  resultChip: {
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  input: {
    marginBottom: spacing.md,
  },
  label: {
    ...typography.h4,
    fontSize: 16,
    marginBottom: spacing.sm,
  },
  frequencyContainer: {
    marginBottom: spacing.lg,
  },
  frequencyInput: {
    marginBottom: spacing.md,
  },
  segmentedButtons: {
    marginBottom: spacing.md,
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: spacing.lg,
  },
  categoryChip: {
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  saveButton: {
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
  },
  saveButtonContent: {
    paddingVertical: spacing.sm,
  },
});
