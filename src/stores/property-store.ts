import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { FilterState, PropertyCategory } from '@/core/types';
import { defaultFilters } from '@/core/types';

interface PropertyState {
  category: PropertyCategory;
  filters: FilterState;
  favorites: string[];
  compareList: string[];
  recentlyViewed: string[];
  setCategory: (c: PropertyCategory) => void;
  setFilters: (f: Partial<FilterState>) => void;
  resetFilters: () => void;
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  addToCompare: (id: string) => void;
  removeFromCompare: (id: string) => void;
  addRecentlyViewed: (id: string) => void;
  removeFromRecent: (id: string) => void;
}

export const usePropertyStore = create<PropertyState>()(
  persist(
    (set, get) => ({
      category: 'rent',
      filters: { ...defaultFilters },
      favorites: [],
      compareList: [],
      recentlyViewed: [],

      setCategory: (category) => set({ category }),
      setFilters: (partial) => set((s) => ({ filters: { ...s.filters, ...partial } })),
      resetFilters: () => set({ filters: { ...defaultFilters } }),

      toggleFavorite: (id) =>
        set((s) => ({
          favorites: s.favorites.includes(id)
            ? s.favorites.filter((f) => f !== id)
            : [...s.favorites, id],
        })),

      isFavorite: (id) => get().favorites.includes(id),

      addToCompare: (id) =>
        set((s) => {
          if (s.compareList.includes(id) || s.compareList.length >= 3) return s;
          return { compareList: [...s.compareList, id] };
        }),

      removeFromCompare: (id) =>
        set((s) => ({ compareList: s.compareList.filter((c) => c !== id) })),

      addRecentlyViewed: (id) =>
        set((s) => ({
          recentlyViewed: [id, ...s.recentlyViewed.filter((r) => r !== id)].slice(0, 30),
        })),

      removeFromRecent: (id) =>
        set((s) => ({ recentlyViewed: s.recentlyViewed.filter((r) => r !== id) })),
    }),
    {
      name: 'estate-properties',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({
        favorites: s.favorites,
        compareList: s.compareList,
        recentlyViewed: s.recentlyViewed,
        category: s.category,
      }),
    },
  ),
);
