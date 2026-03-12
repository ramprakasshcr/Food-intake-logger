import React, { useState, useCallback } from 'react';
import {
  View, Text, FlatList, StyleSheet, SafeAreaView, StatusBar, ActivityIndicator,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useFood } from '../context/FoodContext';
import EntryCard from '../components/EntryCard';
import SummaryBar from '../components/SummaryBar';
import { formatDateDisplay } from '../utils/storage';

const MEAL_ORDER = ['Breakfast', 'Lunch', 'Dinner', 'Snack', 'Drink'];

export default function DayDetailScreen({ route }) {
  const { dateKey } = route.params;
  const { getEntriesForDate, getTotalCalories, getTotalWeight } = useFood();
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      loadEntries();
    }, [])
  );

  const loadEntries = async () => {
    setLoading(true);
    const data = await getEntriesForDate(dateKey);
    setEntries(data);
    setLoading(false);
  };

  const groupedEntries = MEAL_ORDER.reduce((acc, type) => {
    const items = entries.filter((e) => e.mealType === type);
    if (items.length > 0) acc.push({ type, items });
    return acc;
  }, []);

  const sections = groupedEntries.map((g) => [{ type: 'header', mealType: g.type }, ...g.items]).flat();

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator style={{ marginTop: 60 }} size="large" color="#007AFF" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <FlatList
        data={sections}
        keyExtractor={(item, index) => item.id || `header-${index}`}
        renderItem={({ item }) => {
          if (item.type === 'header') {
            return <Text style={styles.sectionHeader}>{item.mealType}</Text>;
          }
          return <EntryCard entry={item} onEdit={() => {}} onDelete={() => {}} readonly />;
        }}
        ListHeaderComponent={
          <>
            <Text style={styles.pageTitle}>{formatDateDisplay(dateKey)}</Text>
            <SummaryBar
              totalCalories={getTotalCalories(entries)}
              totalWeight={getTotalWeight(entries)}
              entryCount={entries.length}
            />
          </>
        }
        ListEmptyComponent={
          <Text style={styles.empty}>No entries for this day.</Text>
        }
        contentContainerStyle={{ paddingBottom: 32 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F2F7' },
  pageTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1C1C1E',
    marginHorizontal: 20,
    marginTop: 10,
  },
  sectionHeader: {
    fontSize: 13,
    fontWeight: '600',
    color: '#8E8E93',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 4,
  },
  empty: {
    textAlign: 'center',
    marginTop: 60,
    color: '#8E8E93',
    fontSize: 16,
  },
});
