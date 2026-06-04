# EstateNG — Premium Nigerian Real Estate Marketplace

A production-ready Expo (SDK 56) mobile MVP built to match the uploaded design system.

## Quick Start

```bash
npm install
npm start
```

Press `i` for iOS simulator or scan QR with Expo Go.

## Demo Flow

1. **Splash** → auto-navigates after 2.5s
2. **Onboarding** (3 screens) → Skip or complete
3. **Welcome** → Log In or Create Account
4. **Account type** → Seeker / Agent / Owner
5. **Sign up / Log in** → any valid email + 6+ char password

### Property Seeker
- Bottom tabs: Home, Search, Saved, Messages, Profile
- 520+ mock properties with filters, map, compare, bookings, chat

### Agent / Owner
- Routes to **Agent Dashboard** after auth
- Create listing (7-step), manage listings, leads, analytics

## Architecture

```
src/
  app/              # Expo Router screens
  core/theme/       # Design tokens + ThemeProvider
  core/types/       # Shared TypeScript types
  components/ui/    # Button, Input, SearchBar, Badge, etc.
  components/property/
  data/mock/        # 520 properties, agents, chats, etc.
  services/         # Property service (swap for API later)
  stores/           # Zustand + AsyncStorage persistence
```

## Design System

- **Primary:** `#1A5342` (forest green)
- **Secondary:** `#E8F3F1` (mint)
- **Font:** Inter (Google Fonts)
- **Dark mode:** Premium charcoal/green palette (Settings → Appearance)

## State (Zustand)

| Store | Persists |
|-------|----------|
| auth | Yes |
| settings | Yes |
| property (favorites, compare, recent) | Yes |
| chat, notifications, bookings, agent | Session |

## Backend Integration

Replace `propertyService` methods with API calls — types and stores are ready.
