import { useState } from 'react';
import { Alert, FlatList, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';

import { useTheme } from '@/core/theme/ThemeContext';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { mockData } from '@/data/mock';
import { useChatStore } from '@/stores/chat-store';
import { useAuthStore } from '@/stores/auth-store';

const EMOJIS = ['😊', '👍', '🏠', '🔑', '✅', '❤️'];

export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors, spacing, radius } = useTheme();
  const [text, setText] = useState('');
  const sendMessage = useChatStore((s) => s.sendMessage);
  const editMessage = useChatStore((s) => s.editMessage);
  const deleteMessage = useChatStore((s) => s.deleteMessage);
  const toggleBookmark = useChatStore((s) => s.toggleBookmark);
  const blockAgent = useChatStore((s) => s.blockAgent);
  const clearChat = useChatStore((s) => s.clearChat);
  const typingId = useChatStore((s) => s.typingConversationId);
  const bookmarkedIds = useChatStore((s) => s.bookmarkedIds);
  const user = useAuthStore((s) => s.user);

  const conversation = useChatStore((s) =>
    s.conversations.find((c) => c.id === id || c.agentId === id),
  );
  const convId = conversation?.id ?? id;
  const messages = useChatStore((s) => s.getMessages(convId));
  const agent = mockData.agents.find((a) => a.id === (conversation?.agentId ?? id));

  const send = (msgText?: string, type: 'text' | 'image' = 'text') => {
    const body = msgText ?? text;
    if (!body.trim()) return;
    sendMessage(convId, body.trim(), user?.id ?? 'user-1', type);
    setText('');
  };

  const pickImage = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'] });
    if (!res.canceled) send('[Image attachment]', 'image');
  };

  const messageActions = (messageId: string, msgText: string, isMe: boolean) => {
    Alert.alert('Message', undefined, [
      ...(isMe ? [{ text: 'Edit', onPress: () => { setText(msgText); } }] : []),
      { text: 'Bookmark', onPress: () => toggleBookmark(messageId) },
      { text: 'Delete', style: 'destructive' as const, onPress: () => deleteMessage(messageId) },
      { text: 'Cancel', style: 'cancel' as const },
    ]);
  };

  const moreActions = () => {
    Alert.alert('Chat options', undefined, [
      { text: 'Clear history', style: 'destructive', onPress: () => clearChat(convId) },
      { text: 'Block user', style: 'destructive', onPress: () => agent && blockAgent(agent.id) },
      { text: 'Report', onPress: () => Alert.alert('Reported', 'Thank you. Our team will review.') },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  return (
    <KeyboardAvoidingView style={[styles.container, { backgroundColor: colors.background }]} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScreenHeader title={agent?.name ?? 'Chat'} rightAction={<Pressable onPress={moreActions}><Ionicons name="ellipsis-horizontal" size={22} color={colors.text} /></Pressable>} />
      {agent && (
        <View style={[styles.agentPreview, { backgroundColor: colors.secondary, marginHorizontal: spacing.lg, borderRadius: radius.lg, padding: spacing.md }]}>
          <Image source={{ uri: agent.avatar }} style={{ width: 40, height: 40, borderRadius: 20 }} />
          <Text style={{ color: colors.primary, marginLeft: 12, fontFamily: 'Inter_500Medium' }}>{agent.title} · ★ {agent.rating.toFixed(1)}</Text>
        </View>
      )}
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.lg, flexGrow: 1 }}
        renderItem={({ item }) => {
          const isMe = item.senderId === (user?.id ?? 'user-1');
          return (
            <Pressable onLongPress={() => messageActions(item.id, item.text, isMe)} style={[styles.bubbleWrap, { alignItems: isMe ? 'flex-end' : 'flex-start' }]}>
              <View style={[styles.bubble, { backgroundColor: isMe ? colors.primary : colors.surface, borderRadius: radius.lg }]}>
                {item.type === 'image' ? <Ionicons name="image" size={20} color={isMe ? colors.textInverse : colors.text} /> : null}
                <Text style={{ color: isMe ? colors.textInverse : colors.text }}>{item.text}</Text>
                <Text style={{ color: isMe ? colors.secondary : colors.textMuted, fontSize: 10, marginTop: 4 }}>
                  {format(new Date(item.createdAt), 'HH:mm')} · {item.status}
                  {bookmarkedIds.includes(item.id) ? ' · ★' : ''}
                </Text>
              </View>
            </Pressable>
          );
        }}
        ListFooterComponent={typingId === convId ? <Text style={{ color: colors.textMuted, fontStyle: 'italic' }}>Agent is typing...</Text> : null}
      />
      <ScrollEmojis colors={colors} onPick={(e) => send(e)} />
      <View style={[styles.inputRow, { backgroundColor: colors.surface, borderTopColor: colors.border, padding: spacing.md }]}>
        <Pressable onPress={pickImage} style={{ padding: 8 }}><Ionicons name="image-outline" size={24} color={colors.textMuted} /></Pressable>
        <Pressable onPress={() => send('[Voice note placeholder]')} style={{ padding: 8 }}><Ionicons name="mic-outline" size={24} color={colors.textMuted} /></Pressable>
        <TextInput value={text} onChangeText={setText} placeholder="Type a message..." placeholderTextColor={colors.textMuted} style={[styles.input, { color: colors.text, backgroundColor: colors.borderLight, borderRadius: radius.pill }]} />
        <Pressable onPress={() => send()} style={[styles.sendBtn, { backgroundColor: colors.primary }]}><Ionicons name="send" size={20} color={colors.textInverse} /></Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

function ScrollEmojis({ colors, onPick }: { colors: { surface: string }; onPick: (e: string) => void }) {
  return (
    <View style={{ flexDirection: 'row', paddingHorizontal: 12, paddingBottom: 4, gap: 8 }}>
      {EMOJIS.map((e) => (
        <Pressable key={e} onPress={() => onPick(e)} style={{ padding: 6, backgroundColor: colors.surface, borderRadius: 8 }}>
          <Text style={{ fontSize: 18 }}>{e}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  agentPreview: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  bubbleWrap: { marginBottom: 8 },
  bubble: { maxWidth: '80%', padding: 12 },
  inputRow: { flexDirection: 'row', alignItems: 'center', borderTopWidth: 1 },
  input: { flex: 1, paddingHorizontal: 16, paddingVertical: 10, marginHorizontal: 4 },
  sendBtn: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
});
