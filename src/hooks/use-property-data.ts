import { useMemo } from 'react';

import { propertyService } from '@/services/property-service';
import { usePropertyStore } from '@/stores/property-store';

/** Stable selectors — never return new arrays from zustand getSnapshot */
export function useFilteredProperties() {
  const category = usePropertyStore((s) => s.category);
  const filters = usePropertyStore((s) => s.filters);
  return useMemo(
    () => propertyService.search(filters, category),
    [category, filters],
  );
}

export function useFavoriteProperties() {
  const favorites = usePropertyStore((s) => s.favorites);
  return useMemo(
    () => propertyService.getAll().filter((p) => favorites.includes(p.id)),
    [favorites],
  );
}

export function useCompareProperties() {
  const compareList = usePropertyStore((s) => s.compareList);
  return useMemo(
    () => propertyService.getAll().filter((p) => compareList.includes(p.id)),
    [compareList],
  );
}

export function useRecentProperties() {
  const recentlyViewed = usePropertyStore((s) => s.recentlyViewed);
  return useMemo(
    () =>
      recentlyViewed
        .map((id) => propertyService.getById(id))
        .filter((p): p is NonNullable<typeof p> => !!p),
    [recentlyViewed],
  );
}
