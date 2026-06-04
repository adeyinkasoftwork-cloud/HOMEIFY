import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { AccountType, User } from '@/core/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  hasOnboarded: boolean;
  accountType: AccountType | null;
  rememberMe: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (data: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    password: string;
    accountType: AccountType;
  }) => Promise<boolean>;
  logout: () => void;
  setAccountType: (type: AccountType) => void;
  completeOnboarding: () => void;
  resetPassword: (email: string) => Promise<boolean>;
  updateProfile: (data: Partial<Pick<User, 'firstName' | 'lastName' | 'phone' | 'username' | 'avatar'>>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      hasOnboarded: false,
      accountType: null,
      rememberMe: false,

      login: async (email, _password) => {
        const type = get().accountType ?? 'seeker';
        const user: User = {
          id: 'user-1',
          firstName: 'Demo',
          lastName: 'User',
          email,
          phone: '+2348012345678',
          accountType: type,
          avatar: 'https://i.pravatar.cc/150?u=demouser',
          createdAt: new Date().toISOString(),
        };
        set({ user, isAuthenticated: true });
        return true;
      },

      signup: async (data) => {
        const user: User = {
          id: `user-${Date.now()}`,
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone,
          accountType: data.accountType,
          createdAt: new Date().toISOString(),
        };
        set({ user, isAuthenticated: true, accountType: data.accountType });
        return true;
      },

      logout: () => set({ user: null, isAuthenticated: false }),
      setAccountType: (type) => set({ accountType: type }),
      completeOnboarding: () => set({ hasOnboarded: true }),
      resetPassword: async () => true,

      updateProfile: (data) =>
        set((s) => (s.user ? { user: { ...s.user, ...data } } : s)),
    }),
    {
      name: 'estate-auth',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({
        user: s.user,
        isAuthenticated: s.isAuthenticated,
        hasOnboarded: s.hasOnboarded,
        accountType: s.accountType,
        rememberMe: s.rememberMe,
      }),
    },
  ),
);
