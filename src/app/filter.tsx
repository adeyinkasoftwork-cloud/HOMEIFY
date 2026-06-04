import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { router } from 'expo-router';

import { useTheme } from '@/core/theme/ThemeContext';
import { Button } from '@/components/ui/Button';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import type { PropertyType } from '@/core/types';
import { usePropertyStore } from '@/stores/property-store';

const PROPERTY_TYPES: PropertyType[] = ['flat', 'house', 'land', 'duplex', 'penthouse', 'studio', 'commercial'];
const SORT_OPTIONS = [
  { label: 'Newest', value: 'newest' as const },
  { label: 'Oldest', value: 'oldest' as const },
  { label: 'Highest Price', value: 'price_high' as const },
  { label: 'Lowest Price', value: 'price_low' as const },
];

export default function FilterScreen() {
  const { colors, radius, spacing } = useTheme();
  const filters = usePropertyStore((s) => s.filters);
  const setFilters = usePropertyStore((s) => s.setFilters);
  const resetFilters = usePropertyStore((s) => s.resetFilters);
  const [local, setLocal] = useState(filters);

  const toggleType = (t: PropertyType) => {
    setLocal((l) => ({
      ...l,
      types: l.types.includes(t) ? l.types.filter((x) => x !== t) : [...l.types, t],
    }));
  };

  const apply = () => {
    setFilters(local);
    router.back();
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Filters" />
      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: 120 }}>
        <Text style={[styles.label, { color: colors.text }]}>Property Type</Text>
        <View style={styles.chips}>
          {PROPERTY_TYPES.map((t) => (
            <Pressable
              key={t}
              onPress={() => toggleType(t)}
              style={[styles.chip, { backgroundColor: local.types.includes(t) ? colors.primary : colors.borderLight, borderRadius: radius.pill }]}>
              <Text style={{ color: local.types.includes(t) ? colors.textInverse : colors.text, fontFamily: 'Inter_500Medium', textTransform: 'capitalize' }}>{t}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={[styles.label, { color: colors.text, marginTop: spacing.xl }]}>Bedrooms (min)</Text>
        <View style={styles.chips}>
          {[1, 2, 3, 4, 5].map((n) => (
            <Pressable key={n} onPress={() => setLocal((l) => ({ ...l, bedrooms: l.bedrooms === n ? null : n }))} style={[styles.chip, { backgroundColor: local.bedrooms === n ? colors.primary : colors.borderLight, borderRadius: radius.pill }]}>
              <Text style={{ color: local.bedrooms === n ? colors.textInverse : colors.text }}>{n}+</Text>
            </Pressable>
          ))}
        </View>

        <Text style={[styles.label, { color: colors.text, marginTop: spacing.xl }]}>Bathrooms (min)</Text>
        <View style={styles.chips}>
          {[1, 2, 3, 4].map((n) => (
            <Pressable key={n} onPress={() => setLocal((l) => ({ ...l, bathrooms: l.bathrooms === n ? null : n }))} style={[styles.chip, { backgroundColor: local.bathrooms === n ? colors.primary : colors.borderLight, borderRadius: radius.pill }]}>
              <Text style={{ color: local.bathrooms === n ? colors.textInverse : colors.text }}>{n}+</Text>
            </Pressable>
          ))}
        </View>

        <Text style={[styles.label, { color: colors.text, marginTop: spacing.xl }]}>Sort By</Text>
        <View style={styles.chips}>
          {SORT_OPTIONS.map((s) => (
            <Pressable key={s.value} onPress={() => setLocal((l) => ({ ...l, sortBy: s.value }))} style={[styles.chip, { backgroundColor: local.sortBy === s.value ? colors.primary : colors.borderLight, borderRadius: radius.pill }]}>
              <Text style={{ color: local.sortBy === s.value ? colors.textInverse : colors.text, fontSize: 13 }}>{s.label}</Text>
            </Pressable>
          ))}
        </View>

        {(['furnished', 'petFriendly', 'parking', 'swimmingPool', 'gym', 'security'] as const).map((key) => (
          <View key={key} style={[styles.switchRow, { borderBottomColor: colors.border }]}>
            <Text style={{ color: colors.text, textTransform: 'capitalize', fontFamily: 'Inter_500Medium' }}>
              {key.replace(/([A-Z])/g, ' $1')}
            </Text>
            <Switch
              value={local[key] === true}
              onValueChange={(v) => setLocal((l) => ({ ...l, [key]: v ? true : null }))}
              trackColor={{ true: colors.primary }}
            />
          </View>
        ))}
      </ScrollView>
      <View style={[styles.footer, { backgroundColor: colors.surface, borderTopColor: colors.border, padding: spacing.lg }]}>
        <Button title="Reset" variant="outline" onPress={() => { resetFilters(); setLocal(usePropertyStore.getState().filters); }} style={{ flex: 1, marginRight: 8 }} />
        <Button title="Apply Filter" onPress={apply} style={{ flex: 2 }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  label: { fontSize: 16, fontFamily: 'Inter_600SemiBold', marginBottom: 12 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 16, paddingVertical: 10 },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1 },
  footer: { flexDirection: 'row', borderTopWidth: 1, position: 'absolute', bottom: 0, left: 0, right: 0 },
});
