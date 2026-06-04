import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { ColorScheme, ThemePresetId } from '@/core/theme/tokens';

export type AppLanguage = 'en' | 'ha' | 'yo' | 'ig';

interface SettingsState {
  appearance: ColorScheme | 'system';
  themePreset: ThemePresetId;
  language: AppLanguage;
  notificationsEnabled: boolean;
  selectedLocation: string;
  setAppearance: (v: ColorScheme | 'system') => void;
  setThemePreset: (v: ThemePresetId) => void;
  setLanguage: (v: AppLanguage) => void;
  resetLanguage: () => void;
  setNotifications: (v: boolean) => void;
  setLocation: (city: string) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      appearance: 'system',
      themePreset: 'default',
      language: 'en',
      notificationsEnabled: true,
      selectedLocation: 'Lagos',
      setAppearance: (appearance) => set({ appearance }),
      setThemePreset: (themePreset) => set({ themePreset }),
      setLanguage: (language) => set({ language }),
      resetLanguage: () => set({ language: 'en' }),
      setNotifications: (notificationsEnabled) => set({ notificationsEnabled }),
      setLocation: (selectedLocation) => set({ selectedLocation }),
    }),
    { name: 'estate-settings', storage: createJSONStorage(() => AsyncStorage) },
  ),
);
