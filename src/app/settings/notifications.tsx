import { StyleSheet, Switch, Text, View } from 'react-native';

import { useTheme } from '@/core/theme/ThemeContext';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { useSettingsStore } from '@/stores/settings-store';

export default function NotificationSettingsScreen() {
  const { colors, spacing } = useTheme();
  const enabled = useSettingsStore((s) => s.notificationsEnabled);
  const setNotifications = useSettingsStore((s) => s.setNotifications);
  return (
    <View style={[styles.container, { backgroundColor: colors.background, padding: spacing.lg }]}>
      <ScreenHeader title="Notifications" />
      <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 24 }}>
        <Text style={{ color: colors.text, flex: 1 }}>Enable notifications</Text>
        <Switch value={enabled} onValueChange={setNotifications} trackColor={{ true: colors.primary }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1 } });
