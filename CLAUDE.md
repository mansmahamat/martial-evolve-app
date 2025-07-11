# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Core Development
```bash
# Start development server
npm start
npx expo start

# Run on platforms
npm run ios           # iOS simulator/device
npm run android       # Android emulator/device

# Lint code
npm run lint
```

### Database (Supabase)
```bash
# Generate TypeScript types from database schema
npm run supabase:db-types

# Push schema changes
npm run supabase:db-push          # Local
npm run supabase:db-push-remote   # Remote

# Reset database
npm run supabase:db-reset         # Local
npm run supabase:db-reset-remote  # Remote
```

### Build & Deploy
```bash
# EAS builds
eas build --profile development --platform ios/android
eas build --profile preview --platform ios/android  
eas build --profile production --platform ios/android

# Submit to app stores
eas submit --profile production --platform ios/android

# Install iOS dependencies
npm run pod:install
```

## Architecture Overview

**NativeExpress** is a React Native/Expo boilerplate with comprehensive service integrations.

### Core Technologies
- **React Native 0.79.2** with **React 19.0.0**
- **Expo SDK 53** with typed routes
- **TypeScript** with strict typing
- **Expo Router** for file-based navigation
- **NativeWind 4.1.23** (Tailwind CSS for React Native)
- **GlueStack UI** components

### Navigation Structure
```
src/app/
├── _layout.tsx              # Root layout with providers
├── (public)/               # Unauthenticated routes
│   ├── welcome.tsx
│   ├── sign-in.tsx
│   ├── sign-up.tsx
│   └── forgot-password.tsx
└── (protected)/            # Authenticated routes
    └── (tabs)/             # Tab navigation
        ├── home.tsx        # Main dashboard
        ├── ai.tsx          # AI features
        └── profile.tsx     # User profile
```

Route groups:
- **(public)**: No authentication required
- **(protected)**: Automatic authentication check and redirect
- **(tabs)**: Tab-based navigation within protected area

### Service Integrations

**Backend & Auth:**
- **Supabase** for backend-as-a-service (auth, database, edge functions)
- **React Query** for data fetching and caching
- **Google Sign-In** and **Apple Authentication**

**Analytics & Monitoring:**
- **PostHog** for analytics and feature flags
- **Sentry** for error tracking and performance monitoring
- **OneSignal** for push notifications
- **RevenueCat** for in-app purchases and subscriptions

**AI Integration:**
- **OpenAI GPT-4** via Supabase Edge Functions
- Custom LLM calling hooks in `src/hooks/`

### Provider Architecture
The app uses nested providers in root layout:
```typescript
RevenueCatProvider > ConditionalPostHogProvider > SessionProvider > 
QueryClientProvider > KeyboardProvider > ThemeProvider
```

### Key Directories
- `src/app/` - Expo Router file-based routing
- `src/components/` - Reusable UI components
- `src/hooks/` - Custom React hooks for business logic
- `src/lib/` - Utility libraries and configurations
- `src/provider/` - Context providers
- `src/i18n/` - Internationalization files
- `supabase/` - Database migrations and edge functions

### Configuration Files
- `config.js` - Central app configuration (bundle IDs, OAuth, URLs)
- `app.config.js` - Expo configuration with dynamic plugins
- `eas.json` - EAS build profiles
- `tailwind.config.js` - Styling with custom color system
- `supabase/config.toml` - Supabase local development config

### Development Patterns

**Authentication Flow:**
- Session-based auth with automatic route protection
- Social providers (Google, Apple) integrated
- Forgot password flow implemented

**Type Safety:**
- Database types generated from Supabase schema
- Zod validation for runtime type checking
- Full TypeScript coverage

**Component Structure:**
- GlueStack UI base components
- Custom components extend base components
- Consistent theming with light/dark mode support

**Data Management:**
- React Query for server state
- Context providers for client state
- Supabase real-time subscriptions

### Testing Commands
No test commands are currently configured. Use Jest or React Native Testing Library if adding tests.

### Environment Setup
1. Copy `.env.local.example` to `.env.local`
2. Configure Supabase, OneSignal, PostHog, Sentry variables
3. Set up OAuth credentials for Google/Apple sign-in
4. Configure RevenueCat for in-app purchases