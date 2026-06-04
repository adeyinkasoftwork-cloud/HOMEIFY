import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { ChatMessage } from '@/core/types';
import { mockData } from '@/data/mock';

interface ChatState {
  conversations: typeof mockData.conversations;
  messages: ChatMessage[];
  typingConversationId: string | null;
  bookmarkedIds: string[];
  blockedAgentIds: string[];
  sendMessage: (conversationId: string, text: string, senderId: string, type?: ChatMessage['type']) => void;
  editMessage: (messageId: string, text: string) => void;
  deleteMessage: (messageId: string) => void;
  toggleBookmark: (messageId: string) => void;
  blockAgent: (agentId: string) => void;
  clearChat: (conversationId: string) => void;
  setTyping: (conversationId: string | null) => void;
  getMessages: (conversationId: string) => ChatMessage[];
}

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      conversations: mockData.conversations,
      messages: mockData.messages,
      typingConversationId: null,
      bookmarkedIds: [],
      blockedAgentIds: [],

      sendMessage: (conversationId, text, senderId, type = 'text') => {
        const msg: ChatMessage = {
          id: `msg-${Date.now()}`,
          conversationId,
          senderId,
          text,
          createdAt: new Date().toISOString(),
          status: 'sent',
          type,
        };
        set((s) => ({
          messages: [...s.messages, msg],
          conversations: s.conversations.map((c) =>
            c.id === conversationId ? { ...c, lastMessage: text, lastMessageAt: msg.createdAt } : c,
          ),
        }));
        set({ typingConversationId: conversationId });
        setTimeout(() => {
          const conv = get().conversations.find((c) => c.id === conversationId);
          if (!conv || get().blockedAgentIds.includes(conv.agentId)) return;
          const reply: ChatMessage = {
            id: `msg-reply-${Date.now()}`,
            conversationId,
            senderId: conv.agentId,
            text: 'Thank you for your message. I will respond shortly.',
            createdAt: new Date().toISOString(),
            status: 'delivered',
            type: 'text',
          };
          set((s) => ({ messages: [...s.messages, reply], typingConversationId: null }));
        }, 1200);
      },

      editMessage: (messageId, text) =>
        set((s) => ({
          messages: s.messages.map((m) => (m.id === messageId ? { ...m, text } : m)),
        })),

      deleteMessage: (messageId) =>
        set((s) => ({ messages: s.messages.filter((m) => m.id !== messageId) })),

      toggleBookmark: (messageId) =>
        set((s) => ({
          bookmarkedIds: s.bookmarkedIds.includes(messageId)
            ? s.bookmarkedIds.filter((id) => id !== messageId)
            : [...s.bookmarkedIds, messageId],
        })),

      blockAgent: (agentId) =>
        set((s) => ({ blockedAgentIds: [...s.blockedAgentIds, agentId] })),

      clearChat: (conversationId) =>
        set((s) => ({ messages: s.messages.filter((m) => m.conversationId !== conversationId) })),

      setTyping: (typingConversationId) => set({ typingConversationId }),
      getMessages: (conversationId) =>
        get().messages.filter((m) => m.conversationId === conversationId),
    }),
    {
      name: 'estate-chat',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({
        messages: s.messages,
        bookmarkedIds: s.bookmarkedIds,
        blockedAgentIds: s.blockedAgentIds,
      }),
    },
  ),
);
