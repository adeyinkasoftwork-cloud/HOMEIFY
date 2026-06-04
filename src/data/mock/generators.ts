import type {
  Agent,
  Booking,
  ChatMessage,
  Conversation,
  Lead,
  Notification,
  Property,
  PropertyCategory,
  PropertyType,
} from '@/core/types';
import { getPropertyImages } from '@/data/real-estate-images';

const CITIES = [
  'Lagos', 'Abuja', 'Port Harcourt', 'Ibadan', 'Kano', 'Enugu',
  'Benin City', 'Kaduna', 'Jos', 'Warri', 'Calabar', 'Abeokuta',
];

const AREAS: Record<string, string[]> = {
  Lagos: ['Lekki', 'Victoria Island', 'Ikoyi', 'Yaba', 'Surulere', 'Ajah', 'Banana Island', 'Magodo'],
  Abuja: ['Maitama', 'Asokoro', 'Wuse 2', 'Gwarinpa', 'Jabi', 'Garki'],
  'Port Harcourt': ['GRA', 'Trans Amadi', 'Woji', 'Rumuokoro'],
  Ibadan: ['Bodija', 'Jericho', 'Ring Road', 'UI Road'],
};

const TYPES: PropertyType[] = ['flat', 'house', 'land', 'duplex', 'penthouse', 'studio', 'commercial'];
const CATEGORIES: PropertyCategory[] = ['buy', 'rent', 'lease', 'shortlet'];

const AMENITIES = [
  'Air Conditioning', 'Backup Power', 'CCTV', 'Elevator', 'Garden',
  'Gym', 'Internet', 'Laundry', 'Parking', 'Pool', 'Security', 'Water Supply',
];

const FEATURES = ['Balcony', 'Ensuite', 'Fitted Kitchen', 'POP Ceiling', 'Tiled Floor', 'Walk-in Closet'];

const IMAGE_SEEDS = [
  'modern-house', 'luxury-apartment', 'villa-pool', 'penthouse-view',
  'duplex-exterior', 'studio-interior', 'land-plot', 'commercial-building',
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function formatPrice(price: number, category: PropertyCategory): string {
  if (category === 'shortlet') {
    if (price >= 1_000_000) return `₦${(price / 1_000_000).toFixed(1)}M/night`;
    if (price >= 1_000) return `₦${(price / 1_000).toFixed(0)}K/night`;
    return `₦${price}/night`;
  }
  if (category === 'rent' || category === 'lease') {
    if (price >= 1_000_000) return `₦${(price / 1_000_000).toFixed(1)}M/yr`;
    if (price >= 1_000) return `₦${(price / 1_000).toFixed(0)}K/yr`;
    return `₦${price}/yr`;
  }
  if (price >= 1_000_000_000) return `₦${(price / 1_000_000_000).toFixed(1)}B`;
  if (price >= 1_000_000) return `₦${(price / 1_000_000).toFixed(1)}M`;
  if (price >= 1_000) return `₦${(price / 1_000).toFixed(0)}K`;
  return `₦${price}`;
}

export function generateAgents(count = 24): Agent[] {
  const names = [
    'Adaeze Okafor', 'Chidi Nwosu', 'Fatima Bello', 'Emeka Okonkwo',
    'Amina Yusuf', 'Tunde Adeyemi', 'Grace Eze', 'Ibrahim Musa',
    'Ngozi Eze', 'Kunle Bakare', 'Zainab Ali', 'David Ojo',
    'Blessing Akpan', 'Samuel Adeleke', 'Halima Garba', 'Peter Chukwu',
  ];
  return Array.from({ length: count }, (_, i) => ({
    id: `agent-${i + 1}`,
    name: names[i % names.length] + (i >= names.length ? ` ${i}` : ''),
    title: pick(['Senior Agent', 'Property Consultant', 'Licensed Realtor', 'Estate Developer']),
    avatar: `https://i.pravatar.cc/150?u=agent${i}`,
    phone: `+23480${String(10000000 + i).slice(0, 8)}`,
    email: `agent${i + 1}@estate.ng`,
    verified: Math.random() > 0.2,
    rating: 3.5 + Math.random() * 1.5,
    reviewCount: Math.floor(Math.random() * 200) + 5,
    listingsCount: Math.floor(Math.random() * 50) + 1,
  }));
}

export function generateProperties(count: number, agents: Agent[]): Property[] {
  const props: Property[] = [];
  for (let i = 0; i < count; i++) {
    const city = pick(CITIES);
    const areaList = AREAS[city] ?? ['Central'];
    const area = pick(areaList);
    const category = pick(CATEGORIES);
    const type = pick(TYPES);
    let price: number;
    switch (category) {
      case 'buy':
        price = (5 + Math.random() * 500) * 1_000_000;
        break;
      case 'rent':
        price = (200_000 + Math.random() * 15_000_000);
        break;
      case 'lease':
        price = (500_000 + Math.random() * 30_000_000);
        break;
      default:
        price = 25_000 + Math.random() * 500_000;
    }
    const bedrooms = type === 'land' ? 0 : Math.floor(Math.random() * 6) + 1;
    const bathrooms = type === 'land' ? 0 : Math.floor(Math.random() * 5) + 1;
    const sqft = type === 'land' ? 500 + Math.random() * 5000 : 400 + Math.random() * 4000;
    const seed = pick(IMAGE_SEEDS);
    const imgCount = 3 + Math.floor(Math.random() * 4);

    props.push({
      id: `prop-${i + 1}`,
      title: `${bedrooms > 0 ? `${bedrooms} Bed ` : ''}${type.charAt(0).toUpperCase() + type.slice(1)} in ${area}`,
      description: `Premium ${type} located in ${area}, ${city}. This property offers modern amenities and excellent connectivity. Ideal for ${category === 'buy' ? 'investment or personal use' : 'comfortable living'}.`,
      category,
      type,
      price: Math.round(price),
      priceLabel: formatPrice(Math.round(price), category),
      currency: 'NGN',
      location: `${area}, ${city}`,
      city,
      state: city === 'Lagos' ? 'Lagos' : city === 'Abuja' ? 'FCT' : 'Nigeria',
      address: `${Math.floor(Math.random() * 200) + 1} ${area} Road, ${city}`,
      latitude: 6.4 + Math.random() * 3,
      longitude: 3.2 + Math.random() * 4,
      bedrooms,
      bathrooms,
      area: Math.round(sqft),
      areaUnit: 'sqft',
      images: getPropertyImages(i, imgCount),
      amenities: AMENITIES.filter(() => Math.random() > 0.5).slice(0, 6),
      features: FEATURES.filter(() => Math.random() > 0.4).slice(0, 4),
      furnished: Math.random() > 0.4,
      petFriendly: Math.random() > 0.6,
      parking: Math.random() > 0.3,
      swimmingPool: Math.random() > 0.7,
      gym: Math.random() > 0.75,
      security: Math.random() > 0.25,
      verified: Math.random() > 0.35,
      featured: Math.random() > 0.85,
      isNew: Math.random() > 0.8,
      rating: 3.5 + Math.random() * 1.5,
      reviewCount: Math.floor(Math.random() * 80),
      agentId: pick(agents).id,
      status: 'active',
      createdAt: new Date(Date.now() - Math.random() * 90 * 86400000).toISOString(),
      views: Math.floor(Math.random() * 5000),
    });
  }
  return props;
}

export function generateConversations(agents: Agent[]): Conversation[] {
  return agents.slice(0, 12).map((agent, i) => ({
    id: `conv-${i + 1}`,
    agentId: agent.id,
    propertyId: `prop-${i + 1}`,
    lastMessage: pick([
      'Is this property still available?',
      'I would like to schedule a viewing.',
      'What is the best price you can offer?',
      'Thank you for the information!',
    ]),
    lastMessageAt: new Date(Date.now() - i * 3600000).toISOString(),
    unreadCount: i < 3 ? Math.floor(Math.random() * 3) + 1 : 0,
    isOnline: Math.random() > 0.5,
  }));
}

export function generateMessages(conversations: Conversation[]): ChatMessage[] {
  const messages: ChatMessage[] = [];
  conversations.forEach((conv, ci) => {
    for (let i = 0; i < 8; i++) {
      const isAgent = i % 2 === 1;
      messages.push({
        id: `msg-${ci}-${i}`,
        conversationId: conv.id,
        senderId: isAgent ? conv.agentId : 'user-1',
        text: pick([
          'Hello! I am interested in this property.',
          'Yes, it is still available. Would you like to visit?',
          'What are the payment terms?',
          'We accept annual rent with 10% agency fee.',
          'Can I schedule an inspection this weekend?',
          'Saturday at 10 AM works perfectly.',
        ]),
        createdAt: new Date(Date.now() - (8 - i) * 600000 - ci * 86400000).toISOString(),
        status: pick(['sent', 'delivered', 'read'] as const),
        type: 'text',
      });
    }
  });
  return messages;
}

export function generateNotifications(): Notification[] {
  const types = ['new_property', 'agent_reply', 'booking', 'saved_search', 'price_drop'] as const;
  return Array.from({ length: 15 }, (_, i) => ({
    id: `notif-${i + 1}`,
    type: types[i % types.length],
    title: pick([
      'New Property in Lekki',
      'Agent replied to your inquiry',
      'Inspection Confirmed',
      'Price drop on saved property',
      'New matches for your search',
    ]),
    body: pick([
      'A 3-bed flat matching your criteria was just listed.',
      'Adaeze Okafor sent you a message.',
      'Your inspection on Saturday at 10 AM is confirmed.',
      'A saved property dropped by ₦2M.',
    ]),
    read: i > 4,
    createdAt: new Date(Date.now() - i * 7200000).toISOString(),
    propertyId: `prop-${i + 1}`,
  }));
}

export function generateBookings(): Booking[] {
  return Array.from({ length: 5 }, (_, i) => ({
    id: `booking-${i + 1}`,
    propertyId: `prop-${i + 10}`,
    type: i % 2 === 0 ? 'inspection' : 'virtual_tour',
    date: new Date(Date.now() + (i + 1) * 86400000).toISOString().split('T')[0],
    time: pick(['09:00', '10:00', '11:00', '14:00', '15:00']),
    status: pick(['pending', 'confirmed'] as const),
    createdAt: new Date().toISOString(),
  }));
}

export function generateLeads(): Lead[] {
  return Array.from({ length: 20 }, (_, i) => ({
    id: `lead-${i + 1}`,
    name: pick(['John Doe', 'Jane Smith', 'Michael Brown', 'Sarah Johnson']),
    email: `lead${i}@email.com`,
    phone: `+23480${String(20000000 + i).slice(0, 8)}`,
    propertyId: `prop-${i + 5}`,
    status: pick(['new', 'contacted', 'qualified', 'converted', 'lost'] as const),
    notes: 'Interested in viewing this weekend.',
    createdAt: new Date(Date.now() - i * 86400000).toISOString(),
    activities: [
      { id: `act-${i}-1`, action: 'Inquiry received', createdAt: new Date(Date.now() - i * 86400000).toISOString() },
      { id: `act-${i}-2`, action: 'Called lead', createdAt: new Date(Date.now() - (i - 0.5) * 86400000).toISOString() },
    ],
  }));
}

export const LOCATIONS = CITIES.map((city) => ({
  city,
  areas: AREAS[city] ?? ['Central'],
}));
