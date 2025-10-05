import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { FAB, Searchbar, Card, Chip } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMedicationStore } from '../store/medicationStore';
import { theme, spacing, typography } from '../theme/theme';
import { Medication } from '../types/medication';

export default function MedicationsScreen({ navigation }: any) {
  const { medications } = useMedicationStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredMedications, setFilteredMedications] = useState<Medication[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    filterMedications();
  }, [searchQuery, medications, selectedCategory]);

  const filterMedications = () => {
    let filtered = medications;

    if (searchQuery) {
      filtered = filtered.filter(med =>
        med.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        med.genericName?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter(med => med.category === selectedCategory);
    }

    setFilteredMedications(filtered);
  };

  const categories = [
    'Pain Relief',
    'Antibiotic',
    'Heart & Blood Pressure',
    'Diabetes',
    'Mental Health',
    'Allergy',
    'Vitamin & Supplement',
  ];

  const renderMedicationCard = ({ item }: { item: Medication }) => (
    <Card
      style={styles.card}
      onPress={() => navigation.navigate('MedicationDetail', { medicationId: item.id })}
    >
      <Card.Content>
        <View style={styles.cardHeader}>
          <View style={styles.iconContainer}>
            <MaterialCommunityIcons name="pill" size={28} color={theme.colors.primary} />
          </View>
          <View style={styles.cardInfo}>
            <Text style={styles.medName}>{item.name}</Text>
            {item.genericName && (
              <Text style={styles.genericName}>{item.genericName}</Text>
            )}
          </View>
        </View>

        <View style={styles.detailsRow}>
          <View style={styles.detailItem}>
            <MaterialCommunityIcons name="clock-outline" size={16} color={theme.colors.onSurface} />
            <Text style={styles.detailText}>
              {item.frequency.times}x {item.frequency.period}
            </Text>
          </View>
          <View style={styles.detailItem}>
            <MaterialCommunityIcons name="pill" size={16} color={theme.colors.onSurface} />
            <Text style={styles.detailText}>{item.dosage}</Text>
          </View>
        </View>

        <View style={styles.categoryContainer}>
          <Chip
            icon="tag"
            style={styles.categoryChip}
            textStyle={styles.categoryText}
          >
            {item.category}
          </Chip>
        </View>

        <Text style={styles.purpose} numberOfLines={2}>
          {item.purpose}
        </Text>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Search medications..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchbar}
      />

      <View style={styles.filterContainer}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={categories}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <Chip
              selected={selectedCategory === item}
              onPress={() => setSelectedCategory(selectedCategory === item ? null : item)}
              style={styles.filterChip}
            >
              {item}
            </Chip>
          )}
        />
      </View>

      {filteredMedications.length > 0 ? (
        <FlatList
          data={filteredMedications}
          renderItem={renderMedicationCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <MaterialCommunityIcons
            name="medication-outline"
            size={64}
            color={theme.colors.onSurface}
            style={{ opacity: 0.3 }}
          />
          <Text style={styles.emptyText}>
            {searchQuery || selectedCategory
              ? 'No medications found'
              : 'No medications added yet'}
          </Text>
          <Text style={styles.emptySubtext}>
            {searchQuery || selectedCategory
              ? 'Try a different search or filter'
              : 'Tap the + button to add your first medication'}
          </Text>
        </View>
      )}

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => navigation.navigate('AddMedication')}
        label="Add Medication"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  searchbar: {
    margin: spacing.md,
    elevation: 2,
  },
  filterContainer: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  filterChip: {
    marginRight: spacing.sm,
  },
  listContent: {
    padding: spacing.md,
    paddingBottom: 80,
  },
  card: {
    marginBottom: spacing.md,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  cardInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  medName: {
    ...typography.h4,
    marginBottom: spacing.xs,
  },
  genericName: {
    ...typography.caption,
    color: theme.colors.onSurface,
    opacity: 0.7,
  },
  detailsRow: {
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
  categoryContainer: {
    marginBottom: spacing.sm,
  },
  categoryChip: {
    alignSelf: 'flex-start',
  },
  categoryText: {
    fontSize: 12,
  },
  purpose: {
    ...typography.body,
    color: theme.colors.onSurface,
    opacity: 0.7,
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
