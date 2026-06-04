import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '@/core/theme/ThemeContext';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { useSettingsStore } from '@/stores/settings-store';
const SECTIONS = [
  { title: 'Account', items: [{ label: 'Account', route: '/settings/account' }] },
  { title: 'Preferences', items: [
    { label: 'Notifications', route: '/settings/notifications' },
    { label: 'Language', route: '/settings/language' },
    { label: 'Appearance', route: '/settings/appearance' },
    { label: 'Location', route: '/settings/location' },
  ]},
  { title: 'Support', items: [
    { label: 'Help Center', route: '/settings/help' },
    { label: 'Terms & Privacy', route: '/settings/terms' },
  ]},
];

export default function SettingsScreen() {
  const { colors, spacing, radius } = useTheme();
  const appearance = useSettingsStore((s) => s.appearance);
  const setAppearance = useSettingsStore((s) => s.setAppearance);
  const notificationsEnabled = useSettingsStore((s) => s.notificationsEnabled);
  const setNotifications = useSettingsStore((s) => s.setNotifications);

  const isDark = appearance === 'dark';

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Settings" />
      <View style={{ padding: spacing.lg }}>
        <View style={[styles.darkRow, { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.lg, marginBottom: spacing.lg }]}>
          <Ionicons name="moon-outline" size={22} color={colors.primary} />
          <Text style={{ color: colors.text, flex: 1, marginLeft: spacing.md, fontFamily: 'Inter_500Medium' }}>Dark Mode</Text>
          <Switch
            value={isDark}
            onValueChange={(v) => setAppearance(v ? 'dark' : 'light')}
            trackColor={{ true: colors.primary }}
          />
        </View>
        <View style={[styles.darkRow, { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.lg, marginBottom: spacing.lg }]}>
          <Ionicons name="notifications-outline" size={22} color={colors.primary} />
          <Text style={{ color: colors.text, flex: 1, marginLeft: spacing.md, fontFamily: 'Inter_500Medium' }}>Push Notifications</Text>
          <Switch value={notificationsEnabled} onValueChange={setNotifications} trackColor={{ true: colors.primary }} />
        </View>
        {SECTIONS.map((section) => (
          <View key={section.title} style={{ marginBottom: spacing.xl }}>
            <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>{section.title}</Text>
            {section.items.map((item) => (
              <Pressable key={item.label} onPress={() => router.push(item.route as never)} style={[styles.row, { backgroundColor: colors.surface, borderRadius: radius.md, marginTop: spacing.sm, padding: spacing.lg }]}>
                <Text style={{ color: colors.text, flex: 1, fontFamily: 'Inter_500Medium' }}>{item.label}</Text>
                <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
              </Pressable>
            ))}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  sectionTitle: { fontSize: 12, fontFamily: 'Inter_600SemiBold', textTransform: 'uppercase', letterSpacing: 0.5 },
  row: { flexDirection: 'row', alignItems: 'center' },
  darkRow: { flexDirection: 'row', alignItems: 'center' },
});
