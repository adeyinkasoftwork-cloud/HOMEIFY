import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { Notification, NotificationType } from '@/core/types';
import { mockData } from '@/data/mock';

interface NotificationState {
  notifications: Notification[];
  markRead: (id: string) => void;
  markUnread: (id: string) => void;
  markAllRead: () => void;
  deleteNotification: (id: string) => void;
  addNotification: (n: { type: NotificationType; title: string; body: string; propertyId?: string }) => void;
  unreadCount: () => number;
}

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set, get) => ({
      notifications: [...mockData.notifications],

      markRead: (id) =>
        set((s) => ({
          notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
        })),

      markUnread: (id) =>
        set((s) => ({
          notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: false } : n)),
        })),

      markAllRead: () =>
        set((s) => ({ notifications: s.notifications.map((n) => ({ ...n, read: true })) })),

      deleteNotification: (id) =>
        set((s) => ({ notifications: s.notifications.filter((n) => n.id !== id) })),

      addNotification: (n) => {
        const item: Notification = {
          id: `notif-${Date.now()}`,
          ...n,
          read: false,
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ notifications: [item, ...s.notifications] }));
      },

      unreadCount: () => get().notifications.filter((n) => !n.read).length,
    }),
    { name: 'estate-notifications', storage: createJSONStorage(() => AsyncStorage) },
  ),
);
