import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';

import { useTheme } from '@/core/theme/ThemeContext';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { useCompareProperties } from '@/hooks/use-property-data';
import { usePropertyStore } from '@/stores/property-store';

export default function CompareScreen() {
  const { colors, spacing, radius } = useTheme();
  const properties = useCompareProperties();
  const removeFromCompare = usePropertyStore((s) => s.removeFromCompare);

  if (properties.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <ScreenHeader title="Compare" />
        <EmptyState
          icon="git-compare-outline"
          title="No properties to compare"
          description="Add up to 3 properties from property details"
          actionLabel="Browse Properties"
          onAction={() => router.push('/(main)/(tabs)/search')}
        />
      </View>
    );
  }

  const rows = [
    { label: 'Price', get: (p: (typeof properties)[0]) => p.priceLabel },
    { label: 'Beds', get: (p: (typeof properties)[0]) => String(p.bedrooms) },
    { label: 'Baths', get: (p: (typeof properties)[0]) => String(p.bathrooms) },
    { label: 'Area', get: (p: (typeof properties)[0]) => `${p.area} ${p.areaUnit}` },
    { label: 'Location', get: (p: (typeof properties)[0]) => p.location },
    { label: 'Amenities', get: (p: (typeof properties)[0]) => p.amenities.slice(0, 4).join(', ') },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Compare Properties" />
      <ScrollView horizontal contentContainerStyle={{ padding: spacing.lg }}>
        {properties.map((p) => (
          <View key={p.id} style={[styles.col, { backgroundColor: colors.surface, borderRadius: radius.xxl }]}>
            <Image source={{ uri: p.images[0] }} style={styles.img} contentFit="cover" />
            <View style={{ padding: spacing.md }}>
              <Text style={{ color: colors.text, fontFamily: 'Inter_700Bold', fontSize: 14 }} numberOfLines={2}>{p.title}</Text>
              {rows.map((row) => (
                <View key={row.label} style={{ marginTop: 10 }}>
                  <Text style={{ color: colors.textMuted, fontSize: 11 }}>{row.label}</Text>
                  <Text style={{ color: colors.text, fontSize: 13, fontFamily: 'Inter_500Medium' }}>{row.get(p)}</Text>
                </View>
              ))}
              <Button title="Remove" variant="ghost" size="sm" onPress={() => removeFromCompare(p.id)} style={{ marginTop: 12 }} />
              <Button title="View" size="sm" onPress={() => router.push(`/property/${p.id}`)} style={{ marginTop: 4 }} />
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  col: { width: 180, marginRight: 16, overflow: 'hidden' },
  img: { width: '100%', height: 110 },
});
