import AsyncStorage from '@react-native-async-storage/async-storage';

const ENTRIES_KEY = '@food_entries';

export const getTodayKey = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
};

export const formatDateKey = (date) => {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

export const formatDateDisplay = (dateKey) => {
  const [year, month, day] = dateKey.split('-');
  const date = new Date(Number(year), Number(month) - 1, Number(day));
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
};

export const getAllEntries = async () => {
  try {
    const json = await AsyncStorage.getItem(ENTRIES_KEY);
    return json ? JSON.parse(json) : {};
  } catch {
    return {};
  }
};

export const getEntriesForDate = async (dateKey) => {
  const all = await getAllEntries();
  return all[dateKey] || [];
};

export const saveEntry = async (entry) => {
  const all = await getAllEntries();
  const dateKey = entry.dateKey;
  if (!all[dateKey]) all[dateKey] = [];
  all[dateKey].push(entry);
  await AsyncStorage.setItem(ENTRIES_KEY, JSON.stringify(all));
};

export const updateEntry = async (updatedEntry) => {
  const all = await getAllEntries();
  const dateKey = updatedEntry.dateKey;
  if (all[dateKey]) {
    all[dateKey] = all[dateKey].map((e) => (e.id === updatedEntry.id ? updatedEntry : e));
    await AsyncStorage.setItem(ENTRIES_KEY, JSON.stringify(all));
  }
};

export const deleteEntry = async (dateKey, entryId) => {
  const all = await getAllEntries();
  if (all[dateKey]) {
    all[dateKey] = all[dateKey].filter((e) => e.id !== entryId);
    if (all[dateKey].length === 0) delete all[dateKey];
    await AsyncStorage.setItem(ENTRIES_KEY, JSON.stringify(all));
  }
};

export const getAllDates = async () => {
  const all = await getAllEntries();
  return Object.keys(all).sort((a, b) => b.localeCompare(a));
};
