import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { Booking, BookingType } from '@/core/types';
import { mockData } from '@/data/mock';
import { useNotificationStore } from '@/stores/notification-store';

export interface ExtendedBooking extends Booking {
  ownerConfirmed: boolean;
  address?: string;
  notes?: string;
}

interface BookingState {
  bookings: ExtendedBooking[];
  createBooking: (data: {
    propertyId: string;
    type: BookingType;
    date: string;
    time: string;
    address?: string;
    notes?: string;
  }) => ExtendedBooking;
  updateBooking: (id: string, data: Partial<ExtendedBooking>) => void;
  cancelBooking: (id: string) => void;
  confirmBooking: (id: string) => void;
  rejectBooking: (id: string) => void;
}

export const useBookingStore = create<BookingState>()(
  persist(
    (set) => ({
      bookings: mockData.bookings.map((b) => ({
        ...b,
        ownerConfirmed: b.status === 'confirmed',
      })),

      createBooking: (data) => {
        const booking: ExtendedBooking = {
          id: `booking-${Date.now()}`,
          ...data,
          status: 'pending',
          ownerConfirmed: false,
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ bookings: [booking, ...s.bookings] }));
        useNotificationStore.getState().addNotification({
          type: 'booking',
          title: 'Booking Submitted',
          body: `Your ${data.type === 'inspection' ? 'inspection' : 'virtual tour'} request is pending confirmation.`,
        });
        return booking;
      },

      updateBooking: (id, data) =>
        set((s) => ({
          bookings: s.bookings.map((b) => (b.id === id ? { ...b, ...data } : b)),
        })),

      cancelBooking: (id) => {
        set((s) => ({
          bookings: s.bookings.map((b) => (b.id === id ? { ...b, status: 'cancelled' } : b)),
        }));
      },

      confirmBooking: (id) => {
        set((s) => ({
          bookings: s.bookings.map((b) =>
            b.id === id ? { ...b, status: 'confirmed', ownerConfirmed: true } : b,
          ),
        }));
        useNotificationStore.getState().addNotification({
          type: 'booking',
          title: 'Booking Confirmed',
          body: 'The property owner has confirmed your visit.',
        });
      },

      rejectBooking: (id) => {
        set((s) => ({
          bookings: s.bookings.map((b) =>
            b.id === id ? { ...b, status: 'rejected', ownerConfirmed: false } : b,
          ),
        }));
      },
    }),
    { name: 'estate-bookings', storage: createJSONStorage(() => AsyncStorage) },
  ),
);
