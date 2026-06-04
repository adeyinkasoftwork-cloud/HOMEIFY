export type AccountType = 'seeker' | 'agent' | 'owner';
export type PropertyCategory = 'buy' | 'rent' | 'lease' | 'shortlet';
export type PropertyType = 'flat' | 'house' | 'land' | 'duplex' | 'penthouse' | 'studio' | 'commercial';
export type ListingStatus = 'active' | 'paused' | 'draft' | 'pending';
export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'converted' | 'lost';
export type BookingType = 'inspection' | 'virtual_tour';
export type NotificationType = 'new_property' | 'agent_reply' | 'booking' | 'saved_search' | 'price_drop';
export type MessageStatus = 'sent' | 'delivered' | 'read';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  username?: string;
  accountType: AccountType;
  avatar?: string;
  createdAt: string;
}

export interface Agent {
  id: string;
  name: string;
  title: string;
  avatar: string;
  phone: string;
  email: string;
  verified: boolean;
  rating: number;
  reviewCount: number;
  listingsCount: number;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  category: PropertyCategory;
  type: PropertyType;
  price: number;
  priceLabel: string;
  currency: string;
  location: string;
  city: string;
  state: string;
  address: string;
  latitude: number;
  longitude: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  areaUnit: string;
  images: string[];
  amenities: string[];
  features: string[];
  furnished: boolean;
  petFriendly: boolean;
  parking: boolean;
  swimmingPool: boolean;
  gym: boolean;
  security: boolean;
  verified: boolean;
  featured: boolean;
  isNew: boolean;
  rating: number;
  reviewCount: number;
  agentId: string;
  status: ListingStatus;
  createdAt: string;
  views: number;
}

export interface Conversation {
  id: string;
  agentId: string;
  propertyId?: string;
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
  isOnline: boolean;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  createdAt: string;
  status: MessageStatus;
  type: 'text' | 'image' | 'voice' | 'property';
  propertyId?: string;
}

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
  propertyId?: string;
}

export interface Booking {
  id: string;
  propertyId: string;
  type: BookingType;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'rejected';
  createdAt: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  propertyId: string;
  status: LeadStatus;
  notes: string;
  createdAt: string;
  activities: { id: string; action: string; createdAt: string }[];
}

export interface FilterState {
  category?: PropertyCategory;
  types: PropertyType[];
  priceMin: number;
  priceMax: number;
  bedrooms: number | null;
  bathrooms: number | null;
  areaMin: number;
  areaMax: number;
  amenities: string[];
  furnished: boolean | null;
  petFriendly: boolean | null;
  parking: boolean | null;
  swimmingPool: boolean | null;
  gym: boolean | null;
  security: boolean | null;
  sortBy: 'newest' | 'oldest' | 'price_high' | 'price_low' | 'distance';
  distance: number;
  query: string;
  city: string;
}

export const defaultFilters: FilterState = {
  types: [],
  priceMin: 0,
  priceMax: 500_000_000,
  bedrooms: null,
  bathrooms: null,
  areaMin: 0,
  areaMax: 10000,
  amenities: [],
  furnished: null,
  petFriendly: null,
  parking: null,
  swimmingPool: null,
  gym: null,
  security: null,
  sortBy: 'newest',
  distance: 50,
  query: '',
  city: '',
};
