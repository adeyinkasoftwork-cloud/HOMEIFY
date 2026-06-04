import { FlatList, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/core/theme/ThemeContext';
import { SearchBar } from '@/components/ui/SearchBar';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { PropertyCard } from '@/components/property/PropertyCard';
import { EmptyState } from '@/components/ui/EmptyState';
import type { PropertyCategory } from '@/core/types';
import { usePropertyStore } from '@/stores/property-store';
import { useFilteredProperties } from '@/hooks/use-property-data';

const CATEGORIES: { label: string; value: PropertyCategory }[] = [
  { label: 'All', value: 'rent' },
  { label: 'Buy', value: 'buy' },
  { label: 'Rent', value: 'rent' },
  { label: 'Lease', value: 'lease' },
  { label: 'Shortlet', value: 'shortlet' },
];

export default function SearchScreen() {
  const { colors, spacing } = useTheme();
  const insets = useSafeAreaInsets();
  const category = usePropertyStore((s) => s.category);
  const setCategory = usePropertyStore((s) => s.setCategory);
  const filters = usePropertyStore((s) => s.filters);
  const setFilters = usePropertyStore((s) => s.setFilters);
  const data = useFilteredProperties();

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]}>
      <Text style={[styles.title, { color: colors.text, paddingHorizontal: spacing.lg }]}>Search</Text>
      <View style={{ padding: spacing.lg, paddingTop: spacing.md }}>
        <SearchBar
          value={filters.query}
          onChangeText={(query) => setFilters({ query })}
          onFilterPress={() => router.push('/filter')}
        />
        <View style={{ marginTop: spacing.md }}>
          <SegmentedControl options={CATEGORIES} value={category} onChange={setCategory} />
        </View>
      </View>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.lg, paddingTop: 0, paddingBottom: 120 }}
        ListEmptyComponent={
          <EmptyState
            icon="search-outline"
            title="No properties found"
            description="Try adjusting your filters or search terms"
            actionLabel="Reset Filters"
            onAction={() => usePropertyStore.getState().resetFilters()}
          />
        }
        renderItem={({ item }) => (
          <View style={{ marginBottom: spacing.md }}>
            <PropertyCard property={item} variant="horizontal" />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  title: { fontSize: 28, fontFamily: 'Inter_700Bold' },
});
