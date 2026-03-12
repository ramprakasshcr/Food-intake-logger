import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const MEAL_ICONS = {
  Breakfast: 'sunny-outline',
  Lunch: 'restaurant-outline',
  Dinner: 'moon-outline',
  Snack: 'nutrition-outline',
  Drink: 'water-outline',
};

const MEAL_COLORS = {
  Breakfast: '#FF9500',
  Lunch: '#34C759',
  Dinner: '#5856D6',
  Snack: '#FF3B30',
  Drink: '#007AFF',
};

export default function EntryCard({ entry, onEdit, onDelete, readonly }) {
  const color = MEAL_COLORS[entry.mealType] || '#8E8E93';
  const icon = MEAL_ICONS[entry.mealType] || 'fast-food-outline';

  const handleDelete = () => {
    Alert.alert('Delete Entry', `Remove "${entry.foodName}"?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => onDelete(entry.dateKey, entry.id) },
    ]);
  };

  return (
    <View style={[styles.card, { borderLeftColor: color }]}>
      <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon} size={22} color={color} />
      </View>

      <View style={styles.info}>
        <Text style={styles.foodName} numberOfLines={1}>{entry.foodName}</Text>
        <Text style={styles.mealType}>{entry.mealType}</Text>
        {entry.notes ? <Text style={styles.notes} numberOfLines={1}>{entry.notes}</Text> : null}
      </View>

      <View style={styles.stats}>
        <Text style={styles.calories}>{entry.calories} kcal</Text>
        {entry.weight ? (
          <Text style={styles.weight}>{entry.weight}{entry.weightUnit || 'g'}</Text>
        ) : null}
      </View>

      {!readonly && (
        <View style={styles.actions}>
          <TouchableOpacity onPress={() => onEdit(entry)} style={styles.actionBtn}>
            <Ionicons name="pencil-outline" size={18} color="#007AFF" />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleDelete} style={styles.actionBtn}>
            <Ionicons name="trash-outline" size={18} color="#FF3B30" />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginVertical: 5,
    marginHorizontal: 16,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  foodName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  mealType: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 2,
  },
  notes: {
    fontSize: 12,
    color: '#AEAEB2',
    marginTop: 2,
    fontStyle: 'italic',
  },
  stats: {
    alignItems: 'flex-end',
    marginRight: 8,
  },
  calories: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FF6B35',
  },
  weight: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    gap: 4,
  },
  actionBtn: {
    padding: 6,
  },
});
