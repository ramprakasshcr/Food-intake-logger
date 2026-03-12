import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SummaryBar({ totalCalories, totalWeight, entryCount, goalCalories = 2000 }) {
  const progress = Math.min((totalCalories / goalCalories) * 100, 100);
  const progressColor = progress > 90 ? '#FF3B30' : progress > 70 ? '#FF9500' : '#34C759';

  return (
    <View style={styles.container}>
      <View style={styles.statsRow}>
        <StatItem icon="flame-outline" value={`${totalCalories}`} label="kcal" color="#FF6B35" />
        <StatItem icon="scale-outline" value={`${totalWeight}`} label="grams" color="#5856D6" />
        <StatItem icon="list-outline" value={`${entryCount}`} label="entries" color="#007AFF" />
        <StatItem icon="flag-outline" value={`${goalCalories}`} label="goal" color="#8E8E93" />
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressBg}>
          <View style={[styles.progressFill, { width: `${progress}%`, backgroundColor: progressColor }]} />
        </View>
        <Text style={styles.progressLabel}>{Math.round(progress)}% of daily goal</Text>
      </View>
    </View>
  );
}

function StatItem({ icon, value, label, color }) {
  return (
    <View style={styles.statItem}>
      <Ionicons name={icon} size={18} color={color} />
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 4,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 14,
  },
  statItem: {
    alignItems: 'center',
    gap: 3,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 11,
    color: '#8E8E93',
  },
  progressContainer: {
    gap: 4,
  },
  progressBg: {
    height: 8,
    backgroundColor: '#F2F2F7',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressLabel: {
    fontSize: 11,
    color: '#8E8E93',
    textAlign: 'right',
  },
});
