import {
  generateAgents,
  generateBookings,
  generateConversations,
  generateLeads,
  generateMessages,
  generateNotifications,
  generateProperties,
  LOCATIONS,
} from './generators';

const agents = generateAgents(24);
const properties = generateProperties(520, agents);
const conversations = generateConversations(agents);
const messages = generateMessages(conversations);
const notifications = generateNotifications();
const bookings = generateBookings();
const leads = generateLeads();

export const mockData = {
  agents,
  properties,
  conversations,
  messages,
  notifications,
  bookings,
  leads,
  locations: LOCATIONS,
};

export { agents, properties, conversations, messages, notifications, bookings, leads, LOCATIONS };
