import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/core/theme/ThemeContext';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { useSettingsStore } from '@/stores/settings-store';
import { themePresets, type ThemePresetId } from '@/core/theme/tokens';
const PRESETS = Object.keys(themePresets) as ThemePresetId[];

export default function AppearanceScreen() {
  const { colors, spacing, radius } = useTheme();
  const appearance = useSettingsStore((s) => s.appearance);
  const themePreset = useSettingsStore((s) => s.themePreset);
  const setAppearance = useSettingsStore((s) => s.setAppearance);
  const setThemePreset = useSettingsStore((s) => s.setThemePreset);

  return (
    <View style={[styles.container, { backgroundColor: colors.background, padding: spacing.lg }]}>
      <ScreenHeader title="Appearance" />
      <Text style={[styles.section, { color: colors.textMuted }]}>MODE</Text>
      {(['system', 'light', 'dark'] as const).map((o) => (
        <Pressable
          key={o}
          onPress={() => setAppearance(o)}
          style={[styles.option, { backgroundColor: colors.surface, borderColor: appearance === o ? colors.primary : colors.border, borderRadius: radius.lg, borderWidth: appearance === o ? 2 : 1, marginTop: spacing.sm, padding: spacing.lg }]}>
          <Text style={{ color: colors.text, fontFamily: 'Inter_600SemiBold', textTransform: 'capitalize' }}>{o}</Text>
        </Pressable>
      ))}
      <Text style={[styles.section, { color: colors.textMuted, marginTop: spacing.xl }]}>THEME</Text>
      {PRESETS.map((p) => (
        <Pressable
          key={p}
          onPress={() => setThemePreset(p)}
          style={[styles.option, { backgroundColor: colors.surface, borderColor: themePreset === p ? colors.primary : colors.border, borderRadius: radius.lg, borderWidth: themePreset === p ? 2 : 1, marginTop: spacing.sm, padding: spacing.lg }]}>
          <Text style={{ color: colors.text, fontFamily: 'Inter_600SemiBold', textTransform: 'capitalize' }}>{p}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  section: { fontSize: 12, fontFamily: 'Inter_600SemiBold', letterSpacing: 0.5, marginBottom: 8 },
  option: {},
});
