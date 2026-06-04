import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/core/theme/ThemeContext';
import { PropertyCard } from '@/components/property/PropertyCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { useFavoriteProperties } from '@/hooks/use-property-data';

export default function FavoritesScreen() {
  const { colors, spacing } = useTheme();
  const insets = useSafeAreaInsets();
  const favorites = useFavoriteProperties();

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top + 16 }]}>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.lg, paddingBottom: 120, flexGrow: 1 }}
        ListHeaderComponent={
          <Text style={[styles.title, { color: colors.text, marginBottom: spacing.lg }]}>Saved Properties</Text>
        }
        ListEmptyComponent={
          <EmptyState
            icon="heart-outline"
            title="No saved properties"
            description="Tap the heart on any property to save it here"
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
