import { useMemo, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { PropertyCard } from '@/components/property/PropertyCard';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/core/theme/ThemeContext';
import { propertyService } from '@/services/property-service';
import { usePropertyStore } from '@/stores/property-store';
import { useSettingsStore } from '@/stores/settings-store';
import { defaultFilters } from '@/core/types';
import type { PropertyCategory } from '@/core/types';

const PAGE_SIZE = 10;

type Section = 'featured' | 'popular' | 'nearby' | 'recent' | 'luxury';

export default function ListingsSectionScreen() {
  const { section } = useLocalSearchParams<{ section: Section }>();
  const { colors, spacing } = useTheme();
  const category = usePropertyStore((s) => s.category);
  const selectedLocation = useSettingsStore((s) => s.selectedLocation);
  const [page, setPage] = useState(1);

  const all = useMemo(() => {
    const cat = category as PropertyCategory;
    switch (section) {
      case 'featured':
        return propertyService.getFeatured(cat);
      case 'popular':
        return propertyService.getPopular(cat);
      case 'recent':
        return propertyService.getRecent(cat);
      case 'luxury':
        return propertyService.getLuxury(cat);
      case 'nearby':
      default:
        return propertyService.search({ ...defaultFilters, city: selectedLocation }, cat);
    }
  }, [section, category, selectedLocation]);

  const totalPages = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
  const pageData = all.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const title = section ? section.charAt(0).toUpperCase() + section.slice(1) : 'Properties';

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title={title} />
      <FlatList
        data={pageData}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.lg, paddingBottom: 40 }}
        renderItem={({ item }) => (
          <View style={{ marginBottom: spacing.lg }}>
            <PropertyCard property={item} variant="featured" />
          </View>
        )}
      />
      <View style={[styles.pagination, { padding: spacing.lg, borderTopColor: colors.border }]}>
        <Button title="Prev" variant="outline" size="sm" disabled={page <= 1} onPress={() => setPage((p) => Math.max(1, p - 1))} />
        <View style={{ flex: 1, alignItems: 'center' }}>
          <Button title={`Page ${page} / ${totalPages}`} variant="ghost" size="sm" onPress={() => {}} />
        </View>
        <Button title="Next" variant="outline" size="sm" disabled={page >= totalPages} onPress={() => setPage((p) => Math.min(totalPages, p + 1))} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  pagination: { flexDirection: 'row', alignItems: 'center', borderTopWidth: 1 },
});
