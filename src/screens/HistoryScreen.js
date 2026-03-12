import React, { useState, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet,
  SafeAreaView, StatusBar, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useFood } from '../context/FoodContext';
import { formatDateDisplay, getTodayKey } from '../utils/storage';

export default function HistoryScreen({ navigation }) {
  const { getAllDates, getEntriesForDate, getTotalCalories, getTotalWeight } = useFood();
  const [dates, setDates] = useState([]);
  const [summaries, setSummaries] = useState({});
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, [])
  );

  const loadHistory = async () => {
    setLoading(true);
    const allDates = await getAllDates();
    const todayKey = getTodayKey();
    const pastDates = allDates.filter((d) => d !== todayKey);
    setDates(pastDates);

    const sums = {};
    for (const date of pastDates) {
      const entries = await getEntriesForDate(date);
      sums[date] = {
        calories: getTotalCalories(entries),
        weight: getTotalWeight(entries),
        count: entries.length,
      };
    }
    setSummaries(sums);
    setLoading(false);
  };

  const renderDate = ({ item: dateKey }) => {
    const summary = summaries[dateKey] || {};
    return (
      <TouchableOpacity
        style={styles.dayCard}
        onPress={() => navigation.navigate('DayDetail', { dateKey })}
      >
        <View style={styles.dayLeft}>
          <Text style={styles.dayDate}>{formatDateDisplay(dateKey)}</Text>
          <Text style={styles.dayEntries}>{summary.count} {summary.count === 1 ? 'entry' : 'entries'}</Text>
        </View>
        <View style={styles.dayRight}>
          <View style={styles.dayStatItem}>
            <Ionicons name="flame-outline" size={14} color="#FF6B35" />
            <Text style={styles.dayStatText}>{summary.calories || 0} kcal</Text>
          </View>
          <View style={styles.dayStatItem}>
            <Ionicons name="scale-outline" size={14} color="#5856D6" />
            <Text style={styles.dayStatText}>{summary.weight || 0}g</Text>
          </View>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F2F2F7" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>History</Text>
      </View>

      {loading ? (
        <ActivityIndicator style={{ marginTop: 60 }} size="large" color="#007AFF" />
      ) : (
        <FlatList
          data={dates}
          keyExtractor={(item) => item}
          renderItem={renderDate}
          contentContainerStyle={{ paddingBottom: 32 }}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons name="calendar-outline" size={64} color="#C7C7CC" />
              <Text style={styles.emptyTitle}>No history yet</Text>
              <Text style={styles.emptySubtitle}>Past days will appear here</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F2F7' },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1C1C1E',
  },
  dayCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 5,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  dayLeft: { flex: 1 },
  dayDate: { fontSize: 15, fontWeight: '600', color: '#1C1C1E' },
  dayEntries: { fontSize: 12, color: '#8E8E93', marginTop: 3 },
  dayRight: {
    gap: 6,
    marginRight: 12,
    alignItems: 'flex-end',
  },
  dayStatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dayStatText: { fontSize: 13, color: '#3A3A3C', fontWeight: '500' },
  emptyState: {
    alignItems: 'center',
    marginTop: 80,
    gap: 10,
  },
  emptyTitle: { fontSize: 20, fontWeight: '600', color: '#3A3A3C' },
  emptySubtitle: { fontSize: 14, color: '#8E8E93' },
});
