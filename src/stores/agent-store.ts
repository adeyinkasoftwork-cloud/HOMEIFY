import { create } from 'zustand';

import type { Lead, ListingStatus, Property } from '@/core/types';
import { mockData } from '@/data/mock';

interface AgentState {
  myListings: Property[];
  leads: Lead[];
  updateListingStatus: (id: string, status: ListingStatus) => void;
  deleteListing: (id: string) => void;
  addListing: (property: Property) => void;
  updateLeadStatus: (id: string, status: Lead['status']) => void;
  addLeadNote: (id: string, note: string) => void;
}

export const useAgentStore = create<AgentState>((set) => ({
  myListings: mockData.properties.slice(0, 12).map((p) => ({ ...p, agentId: 'agent-1' })),
  leads: [...mockData.leads],

  updateListingStatus: (id, status) =>
    set((s) => ({
      myListings: s.myListings.map((l) => (l.id === id ? { ...l, status } : l)),
    })),

  deleteListing: (id) =>
    set((s) => ({ myListings: s.myListings.filter((l) => l.id !== id) })),

  addListing: (property) =>
    set((s) => ({ myListings: [property, ...s.myListings] })),

  updateLeadStatus: (id, status) =>
    set((s) => ({
      leads: s.leads.map((l) => (l.id === id ? { ...l, status } : l)),
    })),

  addLeadNote: (id, note) =>
    set((s) => ({
      leads: s.leads.map((l) =>
        l.id === id
          ? {
              ...l,
              notes: l.notes ? `${l.notes}\n${note}` : note,
              activities: [
                ...l.activities,
                { id: `act-${Date.now()}`, action: note, createdAt: new Date().toISOString() },
              ],
            }
          : l,
      ),
    })),
}));
