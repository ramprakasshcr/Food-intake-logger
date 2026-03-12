import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, ScrollView, StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useFood } from '../context/FoodContext';
import { getAllDates, getEntriesForDate as fetchEntries } from '../utils/storage';

export default function StatsScreen() {
  const { getTotalCalories, getTotalWeight } = useFood();
  const [weekStats, setWeekStats] = useState([]);
  const [totals, setTotals] = useState({ calories: 0, weight: 0, days: 0, entries: 0 });

  useFocusEffect(
    useCallback(() => {
      loadStats();
    }, [])
  );

  const loadStats = async () => {
    const allDates = await getAllDates();
    const last7 = allDates.slice(0, 7);

    let totalCal = 0, totalWt = 0, totalEntries = 0;
    const stats = [];

    for (const date of last7) {
      const entries = await fetchEntries(date);
      const cal = getTotalCalories(entries);
      const wt = getTotalWeight(entries);
      totalCal += cal;
      totalWt += wt;
      totalEntries += entries.length;
      stats.push({ date, calories: cal, weight: wt, count: entries.length });
    }

    setWeekStats(stats);
    setTotals({ calories: totalCal, weight: totalWt, days: last7.length, entries: totalEntries });
  };

  const maxCal = Math.max(...weekStats.map((s) => s.calories), 1);

  const formatDate = (dateKey) => {
    const [year, month, day] = dateKey.split('-');
    const d = new Date(Number(year), Number(month) - 1, Number(day));
    return d.toLocaleDateString('en-US', { weekday: 'short' });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F2F2F7" />
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <Text style={styles.headerTitle}>Statistics</Text>
        <Text style={styles.subheader}>Last 7 days overview</Text>

        {/* Summary cards */}
        <View style={styles.cardsRow}>
          <StatCard icon="flame-outline" label="Avg Calories" value={totals.days ? Math.round(totals.calories / totals.days) : 0} unit="kcal/day" color="#FF6B35" />
          <StatCard icon="scale-outline" label="Avg Weight" value={totals.days ? Math.round(totals.weight / totals.days) : 0} unit="g/day" color="#5856D6" />
        </View>
        <View style={styles.cardsRow}>
          <StatCard icon="calendar-outline" label="Days Logged" value={totals.days} unit="days" color="#34C759" />
          <StatCard icon="list-outline" label="Total Entries" value={totals.entries} unit="items" color="#007AFF" />
        </View>

        {/* Weekly bar chart */}
        {weekStats.length > 0 && (
          <View style={styles.chartSection}>
            <Text style={styles.chartTitle}>Calories per Day</Text>
            <View style={styles.chart}>
              {weekStats.map((s) => (
                <View key={s.date} style={styles.bar}>
                  <Text style={styles.barValue}>{s.calories}</Text>
                  <View style={styles.barTrack}>
                    <View
                      style={[
                        styles.barFill,
                        { height: `${(s.calories / maxCal) * 100}%` },
                      ]}
                    />
                  </View>
                  <Text style={styles.barLabel}>{formatDate(s.date)}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {weekStats.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="bar-chart-outline" size={64} color="#C7C7CC" />
            <Text style={styles.emptyTitle}>No data yet</Text>
            <Text style={styles.emptySubtitle}>Start logging to see your stats</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function StatCard({ icon, label, value, unit, color }) {
  return (
    <View style={[styles.card, { borderTopColor: color }]}>
      <Ionicons name={icon} size={24} color={color} />
      <Text style={[styles.cardValue, { color }]}>{value}</Text>
      <Text style={styles.cardUnit}>{unit}</Text>
      <Text style={styles.cardLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F2F7' },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1C1C1E',
    marginHorizontal: 20,
    marginTop: 14,
  },
  subheader: {
    fontSize: 14,
    color: '#8E8E93',
    marginHorizontal: 20,
    marginBottom: 16,
    marginTop: 4,
  },
  cardsRow: {
    flexDirection: 'row',
    marginHorizontal: 12,
    gap: 12,
    marginBottom: 12,
  },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    gap: 4,
    borderTopWidth: 3,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  cardValue: {
    fontSize: 26,
    fontWeight: '800',
  },
  cardUnit: {
    fontSize: 12,
    color: '#8E8E93',
  },
  cardLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#3A3A3C',
  },
  chartSection: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 16,
    marginTop: 4,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  chartTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 16,
  },
  chart: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 140,
  },
  bar: {
    alignItems: 'center',
    flex: 1,
    gap: 4,
  },
  barValue: {
    fontSize: 10,
    color: '#8E8E93',
    fontWeight: '600',
  },
  barTrack: {
    width: 28,
    flex: 1,
    backgroundColor: '#F2F2F7',
    borderRadius: 6,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  barFill: {
    backgroundColor: '#007AFF',
    borderRadius: 6,
    minHeight: 4,
  },
  barLabel: {
    fontSize: 11,
    color: '#8E8E93',
    fontWeight: '500',
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 60,
    gap: 10,
  },
  emptyTitle: { fontSize: 20, fontWeight: '600', color: '#3A3A3C' },
  emptySubtitle: { fontSize: 14, color: '#8E8E93' },
});
