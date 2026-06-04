import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { formatDistanceToNow } from 'date-fns';

import { useTheme } from '@/core/theme/ThemeContext';
import { mockData } from '@/data/mock';
import { useChatStore } from '@/stores/chat-store';

export default function ChatListScreen() {
  const { colors, spacing, radius } = useTheme();
  const insets = useSafeAreaInsets();
  const conversations = useChatStore((s) => s.conversations);

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top + 16 }]}>
      <Text style={[styles.title, { color: colors.text, paddingHorizontal: spacing.lg }]}>Messages</Text>
      <FlatList
        data={conversations}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.lg }}
        renderItem={({ item }) => {
          const agent = mockData.agents.find((a) => a.id === item.agentId);
          return (
            <Pressable
              onPress={() => router.push(`/chat/${item.id}`)}
              style={[styles.row, { backgroundColor: colors.surface, borderRadius: radius.lg, marginBottom: spacing.sm, padding: spacing.lg }]}>
              <View style={{ position: 'relative' }}>
                <Image source={{ uri: agent?.avatar }} style={styles.avatar} />
                {item.isOnline && <View style={[styles.online, { backgroundColor: colors.success, borderColor: colors.surface }]} />}
              </View>
              <View style={{ flex: 1, marginLeft: spacing.md }}>
                <View style={styles.rowTop}>
                  <Text style={[styles.name, { color: colors.text }]}>{agent?.name}</Text>
                  <Text style={{ color: colors.textMuted, fontSize: 11 }}>
                    {formatDistanceToNow(new Date(item.lastMessageAt), { addSuffix: true })}
                  </Text>
                </View>
                <Text style={{ color: colors.textSecondary, fontSize: 14 }} numberOfLines={1}>
                  {item.lastMessage}
                </Text>
              </View>
              {item.unreadCount > 0 && (
                <View style={[styles.unread, { backgroundColor: colors.primary }]}>
                  <Text style={{ color: colors.textInverse, fontSize: 11, fontFamily: 'Inter_600SemiBold' }}>{item.unreadCount}</Text>
                </View>
              )}
            </Pressable>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  title: { fontSize: 28, fontFamily: 'Inter_700Bold', marginBottom: 16 },
  row: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 52, height: 52, borderRadius: 26 },
  online: { position: 'absolute', bottom: 0, right: 0, width: 14, height: 14, borderRadius: 7, borderWidth: 2 },
  rowTop: { flexDirection: 'row', justifyContent: 'space-between' },
  name: { fontSize: 16, fontFamily: 'Inter_600SemiBold' },
  unread: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center', marginLeft: 8 },
});
