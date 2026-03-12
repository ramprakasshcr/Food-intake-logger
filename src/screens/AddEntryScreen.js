import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  SafeAreaView, ScrollView, StatusBar, Alert, KeyboardAvoidingView, Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFood } from '../context/FoodContext';

const MEAL_TYPES = ['Breakfast', 'Lunch', 'Dinner', 'Snack', 'Drink'];
const WEIGHT_UNITS = ['g', 'oz', 'ml', 'cups'];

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

const generateId = () => Math.random().toString(36).substr(2, 9) + Date.now().toString(36);

export default function AddEntryScreen({ navigation, route }) {
  const { addEntry, editEntry } = useFood();
  const editingEntry = route.params?.entry;

  const [foodName, setFoodName] = useState('');
  const [mealType, setMealType] = useState('Breakfast');
  const [calories, setCalories] = useState('');
  const [weight, setWeight] = useState('');
  const [weightUnit, setWeightUnit] = useState('g');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (editingEntry) {
      setFoodName(editingEntry.foodName || '');
      setMealType(editingEntry.mealType || 'Breakfast');
      setCalories(String(editingEntry.calories || ''));
      setWeight(String(editingEntry.weight || ''));
      setWeightUnit(editingEntry.weightUnit || 'g');
      setNotes(editingEntry.notes || '');
      navigation.setOptions({ title: 'Edit Entry' });
    }
  }, [editingEntry]);

  const handleSave = async () => {
    if (!foodName.trim()) {
      Alert.alert('Missing Info', 'Please enter a food name.');
      return;
    }
    if (!calories.trim() || isNaN(Number(calories))) {
      Alert.alert('Missing Info', 'Please enter a valid calorie amount.');
      return;
    }

    setSaving(true);
    const entry = {
      id: editingEntry?.id || generateId(),
      dateKey: editingEntry?.dateKey,
      foodName: foodName.trim(),
      mealType,
      calories: Number(calories),
      weight: weight ? Number(weight) : null,
      weightUnit,
      notes: notes.trim(),
      createdAt: editingEntry?.createdAt || Date.now(),
    };

    if (editingEntry) {
      await editEntry(entry);
    } else {
      await addEntry(entry);
    }
    setSaving(false);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

          {/* Header */}
          <View style={styles.topBar}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.cancelBtn}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.screenTitle}>{editingEntry ? 'Edit Entry' : 'New Entry'}</Text>
            <TouchableOpacity onPress={handleSave} style={styles.saveBtn} disabled={saving}>
              <Text style={styles.saveText}>{saving ? 'Saving...' : 'Save'}</Text>
            </TouchableOpacity>
          </View>

          {/* Food Name */}
          <View style={styles.section}>
            <Text style={styles.label}>Food / Drink Name *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Oatmeal with berries"
              placeholderTextColor="#C7C7CC"
              value={foodName}
              onChangeText={setFoodName}
              autoFocus={!editingEntry}
              returnKeyType="next"
            />
          </View>

          {/* Meal Type */}
          <View style={styles.section}>
            <Text style={styles.label}>Meal Type *</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
              {MEAL_TYPES.map((type) => {
                const active = mealType === type;
                const color = MEAL_COLORS[type];
                return (
                  <TouchableOpacity
                    key={type}
                    onPress={() => setMealType(type)}
                    style={[styles.chip, active && { backgroundColor: color, borderColor: color }]}
                  >
                    <Ionicons name={MEAL_ICONS[type]} size={16} color={active ? '#fff' : color} />
                    <Text style={[styles.chipText, active && { color: '#fff' }]}>{type}</Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          {/* Calories */}
          <View style={styles.section}>
            <Text style={styles.label}>Calories (kcal) *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 350"
              placeholderTextColor="#C7C7CC"
              value={calories}
              onChangeText={setCalories}
              keyboardType="numeric"
              returnKeyType="next"
            />
          </View>

          {/* Weight */}
          <View style={styles.section}>
            <Text style={styles.label}>Weight / Portion Size</Text>
            <View style={styles.weightRow}>
              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder="e.g. 200"
                placeholderTextColor="#C7C7CC"
                value={weight}
                onChangeText={setWeight}
                keyboardType="numeric"
                returnKeyType="next"
              />
              <View style={styles.unitPicker}>
                {WEIGHT_UNITS.map((u) => (
                  <TouchableOpacity
                    key={u}
                    onPress={() => setWeightUnit(u)}
                    style={[styles.unitBtn, weightUnit === u && styles.unitBtnActive]}
                  >
                    <Text style={[styles.unitText, weightUnit === u && styles.unitTextActive]}>{u}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>

          {/* Notes */}
          <View style={styles.section}>
            <Text style={styles.label}>Notes (optional)</Text>
            <TextInput
              style={[styles.input, styles.notesInput]}
              placeholder="e.g. Homemade, with honey"
              placeholderTextColor="#C7C7CC"
              value={notes}
              onChangeText={setNotes}
              multiline
              numberOfLines={3}
              returnKeyType="done"
            />
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F2F7' },
  scroll: { paddingBottom: 48 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#F2F2F7',
  },
  screenTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  cancelBtn: { padding: 4 },
  cancelText: { fontSize: 16, color: '#8E8E93' },
  saveBtn: { padding: 4 },
  saveText: { fontSize: 16, color: '#007AFF', fontWeight: '600' },
  section: {
    marginHorizontal: 16,
    marginTop: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#8E8E93',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: '#1C1C1E',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  notesInput: {
    height: 90,
    textAlignVertical: 'top',
  },
  chipScroll: { flexDirection: 'row' },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: '#E5E5EA',
    backgroundColor: '#fff',
    marginRight: 10,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#3A3A3C',
  },
  weightRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  unitPicker: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
  },
  unitBtn: {
    paddingHorizontal: 12,
    paddingVertical: 14,
  },
  unitBtnActive: {
    backgroundColor: '#007AFF',
  },
  unitText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#8E8E93',
  },
  unitTextActive: {
    color: '#fff',
  },
});
