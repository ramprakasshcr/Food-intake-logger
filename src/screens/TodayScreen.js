import React, { useEffect, useState, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet,
  SafeAreaView, RefreshControl, StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useFood } from '../context/FoodContext';
import EntryCard from '../components/EntryCard';
import SummaryBar from '../components/SummaryBar';
import { formatDateDisplay, getTodayKey } from '../utils/storage';

const MEAL_ORDER = ['Breakfast', 'Lunch', 'Dinner', 'Snack', 'Drink'];

export default function TodayScreen({ navigation }) {
  const { todayEntries, loading, loadTodayEntries, removeEntry, getTotalCalories, getTotalWeight } = useFood();
  const [goalCalories, setGoalCalories] = useState(2000);

  useFocusEffect(
    useCallback(() => {
      loadTodayEntries();
    }, [loadTodayEntries])
  );

  const groupedEntries = MEAL_ORDER.reduce((acc, type) => {
    const items = todayEntries.filter((e) => e.mealType === type);
    if (items.length > 0) acc.push({ type, items });
    return acc;
  }, []);

  const sections = groupedEntries.map((g) => [{ type: 'header', mealType: g.type }, ...g.items]).flat();

  const renderItem = ({ item }) => {
    if (item.type === 'header') {
      return <Text style={styles.sectionHeader}>{item.mealType}</Text>;
    }
    return (
      <EntryCard
        entry={item}
        onEdit={(entry) => navigation.navigate('AddEntry', { entry })}
        onDelete={removeEntry}
      />
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F2F2F7" />

      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Today</Text>
          <Text style={styles.headerDate}>{formatDateDisplay(getTodayKey())}</Text>
        </View>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('AddEntry', {})}
        >
          <Ionicons name="add" size={28} color="#fff" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={sections}
        keyExtractor={(item, index) => item.id || `header-${index}`}
        renderItem={renderItem}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={loadTodayEntries} />}
        ListHeaderComponent={
          <SummaryBar
            totalCalories={getTotalCalories(todayEntries)}
            totalWeight={getTotalWeight(todayEntries)}
            entryCount={todayEntries.length}
            goalCalories={goalCalories}
          />
        }
        ListEmptyComponent={
          !loading && (
            <View style={styles.emptyState}>
              <Ionicons name="restaurant-outline" size={64} color="#C7C7CC" />
              <Text style={styles.emptyTitle}>No entries yet</Text>
              <Text style={styles.emptySubtitle}>Tap + to log your first meal</Text>
            </View>
          )
        }
        contentContainerStyle={{ paddingBottom: 32 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: '#F2F2F7',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1C1C1E',
  },
  headerDate: {
    fontSize: 13,
    color: '#8E8E93',
    marginTop: 2,
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#007AFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#007AFF',
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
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
  emptyState: {
    alignItems: 'center',
    marginTop: 80,
    gap: 10,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#3A3A3C',
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#8E8E93',
  },
});
