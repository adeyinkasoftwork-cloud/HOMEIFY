import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/core/theme/ThemeContext';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { PropertyCard } from '@/components/property/PropertyCard';
import { useRecentProperties } from '@/hooks/use-property-data';
import { usePropertyStore } from '@/stores/property-store';
import { EmptyState } from '@/components/ui/EmptyState';

export default function RecentScreen() {
  const { colors, spacing } = useTheme();
  const properties = useRecentProperties();
  const removeFromRecent = usePropertyStore((s) => s.removeFromRecent);

  const remove = (id: string) => {
    Alert.alert('Remove', 'Remove from recently viewed?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => removeFromRecent(id) },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Recently Viewed" />
      <FlatList
        data={properties}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.lg, flexGrow: 1 }}
        ListEmptyComponent={<EmptyState title="No recently viewed" description="Properties you open will appear here instantly" />}
        renderItem={({ item }) => (
          <Pressable onLongPress={() => remove(item.id)} style={{ marginBottom: spacing.md }}>
            <PropertyCard property={item} variant="horizontal" />
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1 } });
