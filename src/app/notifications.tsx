import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { formatDistanceToNow } from 'date-fns';

import { useTheme } from '@/core/theme/ThemeContext';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Button } from '@/components/ui/Button';
import { useNotificationStore } from '@/stores/notification-store';

const ICONS = {
  new_property: 'home',
  agent_reply: 'chatbubble',
  booking: 'calendar',
  saved_search: 'search',
  price_drop: 'trending-down',
} as const;

export default function NotificationsScreen() {
  const { colors, spacing, radius } = useTheme();
  const notifications = useNotificationStore((s) => s.notifications);
  const markRead = useNotificationStore((s) => s.markRead);
  const markUnread = useNotificationStore((s) => s.markUnread);
  const markAllRead = useNotificationStore((s) => s.markAllRead);
  const deleteNotification = useNotificationStore((s) => s.deleteNotification);

  const open = (id: string, read: boolean, propertyId?: string) => {
    if (!read) markRead(id);
    if (propertyId) router.push(`/property/${propertyId}`);
  };

  const onLongPress = (id: string, read: boolean) => {
    Alert.alert('Notification', undefined, [
      { text: read ? 'Mark Unread' : 'Mark Read', onPress: () => (read ? markUnread(id) : markRead(id)) },
      { text: 'Delete', style: 'destructive', onPress: () => deleteNotification(id) },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Notifications" rightAction={<Button title="Mark all" variant="ghost" size="sm" onPress={markAllRead} />} />
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.lg }}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => open(item.id, item.read, item.propertyId)}
            onLongPress={() => onLongPress(item.id, item.read)}
            style={[styles.item, { backgroundColor: item.read ? colors.surface : colors.secondary, borderRadius: radius.lg, marginBottom: spacing.sm, padding: spacing.lg }]}>
            <View style={[styles.iconWrap, { backgroundColor: colors.primary }]}>
              <Ionicons name={ICONS[item.type] as keyof typeof Ionicons.glyphMap} size={20} color={colors.textInverse} />
            </View>
            <View style={{ flex: 1, marginLeft: spacing.md }}>
              <Text style={{ color: colors.text, fontFamily: 'Inter_600SemiBold' }}>{item.title}</Text>
              <Text style={{ color: colors.textSecondary, fontSize: 13, marginTop: 4 }}>{item.body}</Text>
              <Text style={{ color: colors.textMuted, fontSize: 11, marginTop: 6 }}>
                {formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}
              </Text>
            </View>
            <Pressable onPress={() => deleteNotification(item.id)} hitSlop={12}>
              <Ionicons name="trash-outline" size={18} color={colors.textMuted} />
            </Pressable>
            {!item.read && <View style={[styles.unread, { backgroundColor: colors.primary }]} />}
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  item: { flexDirection: 'row', alignItems: 'flex-start' },
  iconWrap: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  unread: { position: 'absolute', top: 16, right: 44, width: 8, height: 8, borderRadius: 4 },
});
