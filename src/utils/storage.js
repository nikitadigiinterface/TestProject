import AsyncStorage from '@react-native-async-storage/async-storage';
import {STORAGE_KEYS} from '../config/constants';

export const storage = {
  getTasks: async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEYS.TASKS);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error reading from AsyncStorage:', error);
      return [];
    }
  },

  saveTasks: async tasks => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
    } catch (error) {
      console.error('Error saving to AsyncStorage:', error);
    }
  },

  clearTasks: async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.TASKS);
    } catch (error) {
      console.error('Error clearing AsyncStorage:', error);
    }
  },
};

