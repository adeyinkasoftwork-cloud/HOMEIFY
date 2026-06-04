import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { useTheme } from '@/core/theme/ThemeContext';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Input } from '@/components/ui/Input';
import { searchLocations } from '@/data/nigeria-locations';
import { useSettingsStore } from '@/stores/settings-store';

export default function LocationScreen() {
  const { colors, spacing } = useTheme();
  const selected = useSettingsStore((s) => s.selectedLocation);
  const setLocation = useSettingsStore((s) => s.setLocation);
  const [query, setQuery] = useState('');

  const results = useMemo(() => searchLocations(query), [query]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Select Location" />
      <View style={{ padding: spacing.lg, paddingBottom: 0 }}>
        <Input label="Search state or city" value={query} onChangeText={setQuery} placeholder="e.g. Lagos, Lekki, Abuja" />
      </View>
      <FlatList
        data={results}
        keyExtractor={(item) => `${item.state}-${item.city}`}
        contentContainerStyle={{ padding: spacing.lg }}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => { setLocation(item.city); router.back(); }}
            style={{ paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colors.border }}>
            <Text style={{ color: selected === item.city ? colors.primary : colors.text, fontFamily: 'Inter_600SemiBold' }}>{item.city}</Text>
            <Text style={{ color: colors.textMuted, fontSize: 12, marginTop: 2 }}>{item.state}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1 } });
