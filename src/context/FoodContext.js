import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  getEntriesForDate,
  saveEntry,
  updateEntry,
  deleteEntry,
  getAllDates,
  getTodayKey,
} from '../utils/storage';

const FoodContext = createContext();

export const FoodProvider = ({ children }) => {
  const [todayEntries, setTodayEntries] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadTodayEntries = useCallback(async () => {
    setLoading(true);
    const entries = await getEntriesForDate(getTodayKey());
    setTodayEntries(entries);
    setLoading(false);
  }, []);

  const addEntry = useCallback(async (entry) => {
    await saveEntry({ ...entry, dateKey: getTodayKey() });
    await loadTodayEntries();
  }, [loadTodayEntries]);

  const editEntry = useCallback(async (entry) => {
    await updateEntry(entry);
    await loadTodayEntries();
  }, [loadTodayEntries]);

  const removeEntry = useCallback(async (dateKey, entryId) => {
    await deleteEntry(dateKey, entryId);
    await loadTodayEntries();
  }, [loadTodayEntries]);

  const getTotalCalories = (entries) =>
    entries.reduce((sum, e) => sum + (Number(e.calories) || 0), 0);

  const getTotalWeight = (entries) =>
    entries.reduce((sum, e) => sum + (Number(e.weight) || 0), 0);

  return (
    <FoodContext.Provider
      value={{
        todayEntries,
        loading,
        loadTodayEntries,
        addEntry,
        editEntry,
        removeEntry,
        getTotalCalories,
        getTotalWeight,
        getAllDates,
        getEntriesForDate,
      }}
    >
      {children}
    </FoodContext.Provider>
  );
};

export const useFood = () => useContext(FoodContext);
