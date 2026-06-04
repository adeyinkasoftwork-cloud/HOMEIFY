import { useMemo, useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { PropertyCard } from '@/components/property/PropertyCard';
import { useTheme } from '@/core/theme/ThemeContext';
import { mockData } from '@/data/mock';
import { useSettingsStore } from '@/stores/settings-store';

const LAGOS = { latitude: 6.5244, longitude: 3.3792, latitudeDelta: 0.15, longitudeDelta: 0.15 };

export default function MapScreen() {
  const { colors, spacing } = useTheme();
  const insets = useSafeAreaInsets();
  const location = useSettingsStore((s) => s.selectedLocation);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const mapProperties = useMemo(() => mockData.properties.slice(0, 40), []);
  const selected = mapProperties.find((p) => p.id === selectedId);

  const MapView = Platform.OS !== 'web' ? require('react-native-maps').default : null;
  const Marker = Platform.OS !== 'web' ? require('react-native-maps').Marker : null;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Map" />
      <View style={styles.mapWrap}>
        {MapView && Marker ? (
          <MapView style={StyleSheet.absoluteFill} initialRegion={LAGOS}>
            {mapProperties.map((p) => (
              <Marker
                key={p.id}
                coordinate={{ latitude: p.latitude, longitude: p.longitude }}
                onPress={() => setSelectedId(p.id)}>
                <View style={[styles.marker, { backgroundColor: selectedId === p.id ? colors.primary : colors.surface }]}>
                  <Text style={{ color: selectedId === p.id ? colors.textInverse : colors.primary, fontSize: 10, fontFamily: 'Inter_700Bold' }}>
                    {p.priceLabel.split('/')[0]}
                  </Text>
                </View>
              </Marker>
            ))}
          </MapView>
        ) : (
          <View style={[styles.fallback, { backgroundColor: colors.secondary }]}>
            <Text style={{ color: colors.primary }}>Map available on iOS/Android — open on device for Google Maps</Text>
          </View>
        )}
      </View>
      {selected && (
        <View style={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.sm }}>
          <PropertyCard property={selected} variant="horizontal" />
          <Pressable onPress={() => router.push(`/property/${selected.id}`)}>
            <Text style={{ color: colors.primary, textAlign: 'center', fontFamily: 'Inter_600SemiBold', marginTop: 8 }}>View Details</Text>
          </Pressable>
        </View>
      )}
      <ScrollView horizontal style={{ maxHeight: 100 }} contentContainerStyle={{ padding: spacing.lg, paddingBottom: insets.bottom + 16 }}>
        {mapProperties.slice(0, 8).map((p) => (
          <Pressable key={p.id} onPress={() => setSelectedId(p.id)} style={[styles.chip, { backgroundColor: colors.surface, borderColor: selectedId === p.id ? colors.primary : colors.border }]}>
            <Text style={{ color: colors.text, fontSize: 11, fontFamily: 'Inter_600SemiBold' }} numberOfLines={1}>{p.title}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  mapWrap: { flex: 1, marginHorizontal: 16, marginBottom: 8, borderRadius: 24, overflow: 'hidden' },
  fallback: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  marker: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20, elevation: 4 },
  chip: { padding: 10, marginRight: 8, borderRadius: 12, borderWidth: 1, width: 140 },
});
