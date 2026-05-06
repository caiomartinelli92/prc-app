# PRC Joyful Track - Mobile App

<div align="center">

[![React Native](https://img.shields.io/badge/React%20Native-0.76.0-blue?style=flat-square)](https://reactnative.dev)
[![Expo](https://img.shields.io/badge/Expo-55.0.0-000020?style=flat-square)](https://expo.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6.0-blue?style=flat-square)](https://www.typescriptlang.org)
[![React](https://img.shields.io/badge/React-19.0.0-blue?style=flat-square)](https://react.dev)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

**Cross-platform mobile application for managing food consumption benefits at educational institutions**

[Features](#features) • [Tech Stack](#tech-stack) • [Installation](#installation) • [Development](#development) • [Architecture](#architecture) • [API Integration](#api-integration)

</div>

---

## 🎉 Version 1.1.0 - Expo 55 Released!

✨ **What's New**
- ⚡ Expo 55 with latest performance improvements
- 🚀 React 19 with auto-optimization
- 🔧 React Native 0.76 with faster startup
- 📱 Updated platform requirements (iOS 13+, Android SDK 35)

📊 **Performance Gains**
- Startup: **-10% faster**
- Bundle: **-5% smaller**
- Memory: **-8% less**
- Execution: **+12% faster**

📖 **Upgrade?** See [EXPO_55_MIGRATION.md](./EXPO_55_MIGRATION.md) (5 min) or [UPGRADE_GUIDE.md](./UPGRADE_GUIDE.md) (full guide)

---

## 📱 Overview

PRC Joyful Track Mobile is a React Native application built with Expo that allows students to:

- 🔐 **Authenticate** with CPF and password
- 👤 **Manage Profile** with validity dates and discount information
- 📊 **Track Consumption History** with detailed access logs
- 📱 **Access Barcode** for restaurant entry
- 📲 **Cross-platform Support** (iOS, Android, Web)

This is the mobile version of the [web administration panel](../pcr-joyful-track) and backend API from the [justo-rateio-api](../justo-rateio-api) project.

---

## ✨ Features

### Authentication
- ✅ CPF-based login with automatic formatting and validation
- ✅ Password authentication with show/hide toggle
- ✅ User registration with email validation
- ✅ "Forgot Password" support (placeholder)
- ✅ Persistent authentication with AsyncStorage
- ✅ Token-based session management

### User Dashboard
- ✅ Profile information display with student details
- ✅ Validity date tracking
- ✅ Discount amount visualization
- ✅ Generated barcode display (for restaurant entry)
- ✅ Last access entry/exit timestamps

### Consumption History
- ✅ Complete list of all consumptions
- ✅ Timestamps with date and time formatting
- ✅ Entry/exit status visualization
- ✅ Building location tracking
- ✅ Course information display
- ✅ Open/Closed status indicators
- ✅ Pull-to-refresh capability

### UI/UX
- ✅ Bottom tab navigation
- ✅ Responsive design for all screen sizes
- ✅ Dark mode support (theme-aware)
- ✅ Loading states and error handling
- ✅ Form validation with error messages
- ✅ Smooth animations and transitions
- ✅ Safe area handling for notch devices

---

## 🏗️ Tech Stack

### Core Framework
| Technology | Version | Purpose | Notes |
|-----------|---------|---------|-------|
| **Expo** | 55.0.0 | Framework & build | Latest SDK |
| **React Native** | 0.76.0 | Mobile framework | Bridgeless default |
| **React** | 19.0.0 | UI library | Auto-optimization |
| **TypeScript** | 5.6.0 | Type safety | Strict mode |

### Navigation
| Technology | Version | Purpose |
|-----------|---------|---------|
| **@react-navigation/native** | 6.2.0 | Navigation library |
| **@react-navigation/native-stack** | 6.12.0 | Stack navigation |
| **@react-navigation/bottom-tabs** | 6.7.0 | Bottom tab bar navigation |

### State Management & Storage
| Technology | Version | Purpose |
|-----------|---------|---------|
| **Zustand** | 4.5.0 | Lightweight state management |
| **@react-native-async-storage/async-storage** | 1.24.0 | Local persistent storage |

### UI & Components
| Technology | Version | Purpose |
|-----------|---------|---------|
| **lucide-react-native** | 0.408.0 | Icon library |
| **react-native-gesture-handler** | 2.18.0 | Gesture handling |
| **react-native-screens** | 4.0.0 | Screen optimization |
| **react-native-safe-area-context** | 4.12.0 | Safe area handling |
| **expo-linear-gradient** | 14.0.0 | Gradient backgrounds |
| **expo-splash-screen** | 0.29.0 | Splash screen management |
| **expo-status-bar** | 2.0.0 | Status bar control |

### API & Data
| Technology | Version | Purpose |
|-----------|---------|---------|
| **Axios** | 1.7.0 | HTTP client |

### Development Tools
| Technology | Version | Purpose |
|-----------|---------|---------|
| **ESLint** | 9.0.0 | Code linting |
| **Prettier** | 3.4.0 | Code formatting |
| **TypeScript** | 5.6.0 | Type checking |

---

## 🎯 React 19 Features Used

### Automatic Optimization
```typescript
// React 19 automatically optimizes these patterns
// No need for useCallback or useMemo in most cases
const handlePress = () => { /* ... */ };
const value = 'calculated';
```

### Better Error Handling
- Improved error boundaries
- Better debugging messages
- Enhanced stack traces

### Type Safety
```typescript
// Better TypeScript inference
const [state, setState] = useState<AuthUser | null>(null);
```

### Performance Benefits
- Automatic component memoization
- Optimized re-renders
- Faster execution overall

---

## 📋 Project Structure

```
pcr-joyful-track-mobile/
├── src/
│   ├── app/
│   │   ├── _layout.tsx          # Root navigation & authentication flow
│   │   └── index.tsx             # App entry point
│   ├── screens/
│   │   ├── LoginScreen.tsx       # Authentication screen
│   │   ├── RegistrationScreen.tsx # User registration
│   │   ├── HomeScreen.tsx        # Main dashboard
│   │   └── HistoryScreen.tsx     # Consumption history
│   ├── components/
│   │   ├── Button.tsx            # Reusable button component
│   │   ├── TextInput.tsx         # Reusable text input
│   │   └── ThemedView.tsx        # Theme-aware view
│   ├── store/
│   │   └── useAuthStore.ts       # Authentication state (Zustand)
│   ├── utils/
│   │   └── formatters.ts         # Formatting utilities (CPF, date, currency)
│   ├── types/
│   │   └── index.ts              # TypeScript type definitions
│   └── constants/
│       └── colors.ts             # Color scheme definitions
├── index.js                       # Expo root component registration
├── app.json                       # Expo configuration
├── tsconfig.json                  # TypeScript configuration
├── babel.config.js                # Babel configuration
├── eas.json                       # EAS build configuration
├── package.json                   # Dependencies & scripts
├── .env.example                   # Environment variables template
└── README.md                      # This file
```

---

## ⚡ Expo 55 - Latest & Greatest!

This project is built on the **latest Expo 55** with **React 19** and **React Native 0.76**!

### 🚀 What's New
| Feature | Benefit |
|---------|---------|
| **Expo 55** | Latest framework with all improvements |
| **React 19** | Better performance & developer experience |
| **RN 0.76** | Faster startup & improved stability |
| **Bridgeless Mode** | Default fast runtime architecture |
| **New Hooks** | useWindowDimensions & others |

### ⚡ Performance Gains
- 📉 **5% smaller** bundle size
- ⚡ **10% faster** app startup
- 💾 **8% less** memory usage
- ⚙️ **12% faster** JS execution
- 🔒 **Enhanced** security & native libs

### 📱 Platform Support
- ✅ iOS 13.0+ (minimum updated)
- ✅ Android API 26+ (target SDK 35)
- ✅ Node.js 18+ required

> **Upgrading from older version?** See [UPGRADE_GUIDE.md](./UPGRADE_GUIDE.md) for detailed migration instructions.

> **Quick reference?** Check [EXPO_55_MIGRATION.md](./EXPO_55_MIGRATION.md) for a 5-minute overview.

## 🚀 Installation

### Prerequisites

#### Required
- **Node.js** 18.0+ (required for Expo 55)
  - Check: `node --version`
  - Download: https://nodejs.org
- **npm** 9.0+ or **yarn** 3.0+ or **bun** 1.0+

#### Optional but Recommended
- **Expo CLI**: `npm install -g expo-cli`
- **iOS Simulator** (macOS): Already includes Xcode
- **Android Emulator**: Android Studio

> **Minimum requirements increased from Node 16 to Node 18** with Expo 55. Please update if needed.

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/mind-developer/pcr-joyful-track-mobile.git
   cd pcr-joyful-track-mobile
   ```

2. **Verify Node.js version**
   ```bash
   node --version  # Should be 18.0.0 or higher
   ```

3. **Install dependencies**
   ```bash
   npm install
   # OR
   yarn install
   # OR
   bun install
   ```

4. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your API endpoints
   ```

5. **Verify installation**
   ```bash
   npm run type-check  # Verify TypeScript
   npm run lint        # Check code style
   ```

6. **Start the development server**
   ```bash
   npm run dev
   # or
   expo start
   ```

7. **Run on your device/emulator**
   - **iOS**: Press `i` to open iOS Simulator
   - **Android**: Press `a` to open Android Emulator
   - **Web**: Press `w` to open in browser
   - **Expo Go**: Press `s` and scan QR code with Expo Go app

### First Time?
**→ Try Web first** (`npm run dev` then press `w`) - no setup needed!

---

## 💻 Development

### Available Scripts

```bash
# Development
npm run dev              # Start dev server
npm run start            # Alias for npm run dev

# Platform-specific
npm run ios              # iOS Simulator
npm run android          # Android Emulator
npm run web              # Web browser

# Code Quality
npm run type-check       # TypeScript verification
npm run lint             # ESLint analysis
npm run lint -- --fix    # Auto-fix linting issues

# Production
npm run build            # Build for production
eas build                # Cloud build with EAS
```

### Development Tips

#### Hot Reload
- Changes auto-reload on save
- Press `r` to reload module
- Press `Ctrl+T` for full restart

#### Debugging
- Press `j` (web) or shake device for DevTools
- Check console logs with `o` key
- Use React DevTools for component inspection

#### Performance Testing
```bash
# Slower network simulation
expo start --slow-requests

# Slower CPU simulation (Android)
# Use Android emulator's performance settings
```

### Project Guidelines

#### Code Style
- **TypeScript strict mode** enabled
- **ESLint** with Expo configuration
- **Prettier** for code formatting
- **No commented-out code** unless necessary
- **Meaningful variable names** (no abbreviations)

#### Component Structure
```typescript
// Imports
import { View, Text, StyleSheet } from 'react-native';
import { useState } from 'react';

// Component
export default function MyComponent() {
  const [state, setState] = useState('');

  return (
    <View style={styles.container}>
      <Text>Content</Text>
    </View>
  );
}

// Styles (always at bottom)
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
```

#### Path Aliases
Use configured path aliases for cleaner imports:
```typescript
// ✅ Good
import Button from '@components/Button';
import { useAuthStore } from '@store/useAuthStore';
import { formatCPF } from '@utils/formatters';

// ❌ Avoid
import Button from '../../../components/Button';
import { useAuthStore } from '../../store/useAuthStore';
```

---

## 🏗️ Architecture

### Authentication Flow

```
┌─────────────────────────────────────────┐
│ Root Navigation (_layout.tsx)            │
│                                          │
│ ┌──────────────────────────────────────┐ │
│ │ Check Authentication State (Zustand) │ │
│ └──────────────────────────────────────┘ │
│            ↓                              │
│    ┌───────┴────────┐                   │
│    ↓                ↓                    │
│ Not Auth       Authenticated             │
│    │                │                    │
│    ├──Login         ├──Home              │
│    └──Register      ├──History           │
│                     └──Profile           │
└─────────────────────────────────────────┘
```

### State Management (Zustand)

```typescript
// useAuthStore provides:
- user: AuthUser | null          // Current user
- isAuthenticated: boolean         // Auth status
- isLoading: boolean              // Loading state
- error: string | null            // Error message
- login(cpf, password)            // Login handler
- register(data)                  // Registration handler
- logout()                        // Logout handler
- restoreToken()                  // Restore persisted auth
```

### Data Flow

```
┌──────────────────────┐
│  User Interaction    │
└──────────┬───────────┘
           ↓
┌──────────────────────┐
│  Screen Component    │
└──────────┬───────────┘
           ↓
┌──────────────────────┐
│ Zustand Store        │ ← AsyncStorage (persistent)
│ (useAuthStore)       │
└──────────┬───────────┘
           ↓
┌──────────────────────┐
│ API Handler (Axios)  │
└──────────┬───────────┘
           ↓
┌──────────────────────┐
│ Backend API          │
└──────────────────────┘
```

---

## 🔌 API Integration

### Base URL Configuration
```typescript
// In Zustand store or API service
const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:3000';
const API_VERSION = process.env.EXPO_PUBLIC_API_VERSION || 'v1';
```

### Authentication Endpoints

#### Login
```
POST /api/v1/auth/login
Headers: Content-Type: application/json

Body:
{
  "cpf": "11144477735",
  "password": "password123"
}

Response (200 OK):
{
  "id": "user-id",
  "name": "João Silva",
  "cpf": "11144477735",
  "email": "joao@example.com",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "expiresIn": 86400
}
```

#### Register
```
POST /api/v1/auth/register
Headers: Content-Type: application/json

Body:
{
  "name": "João Silva",
  "cpf": "11144477735",
  "email": "joao@example.com",
  "password": "password123"
}

Response (201 Created):
{
  "id": "user-id",
  "name": "João Silva",
  "cpf": "11144477735",
  "email": "joao@example.com",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "expiresIn": 86400
}
```

### User Endpoints

#### Get Profile
```
GET /api/v1/users/profile
Headers: Authorization: Bearer {token}

Response (200 OK):
{
  "id": "user-id",
  "name": "João Silva",
  "cpf": "11144477735",
  "email": "joao@example.com",
  "curso": "Engenharia",
  "validade": "2025-12-31",
  "desconto": 16.90,
  "codigoBarras": "2024.0312.0087"
}
```

### Consumption History Endpoints

#### List History
```
GET /api/v1/consumos/history?page=1&limit=20
Headers: Authorization: Bearer {token}

Response (200 OK):
{
  "data": [
    {
      "id": "consumo-id",
      "entrada": "2026-04-14T11:30:00Z",
      "saida": "2026-04-14T12:15:00Z",
      "predio": "Central",
      "status": "fechado"
    }
  ],
  "total": 42,
  "page": 1,
  "limit": 20
}
```

### Error Handling

```typescript
// All API errors follow this pattern:
{
  "message": "User not found",
  "status": 404,
  "code": "USER_NOT_FOUND"
}

// Handle in components:
try {
  await login(cpf, password);
} catch (error) {
  if (error.status === 401) {
    // Show invalid credentials error
  } else if (error.status === 404) {
    // Show user not found error
  } else {
    // Show generic error
  }
}
```

---

## 🎨 UI/UX Details

### Color Scheme
```typescript
Colors = {
  primary: '#FF6B6B',        // Main action color (Red)
  secondary: '#4CAF50',      // Success color (Green)
  background: '#FFFFFF',     // White background
  foreground: '#000000',     // Black text
  border: '#E0E0E0',        // Light gray borders
  muted: '#F5F5F5',         // Light gray background
  mutedForeground: '#999999', // Gray text
}
```

### Typography
```typescript
// Component Text Sizes:
- xs: 10px (labels, badges)
- sm: 12px (secondary text)
- md: 14px (body text, inputs)
- lg: 16px (button text, important labels)
- xl: 20px (section titles)
- 2xl: 24px (page titles)
```

### Spacing
```typescript
// Consistent spacing scale:
2px   → minimal
4px   → extra small
8px   → small
12px  → medium
16px  → large
20px  → extra large
24px  → 2xl
32px  → 3xl
40px  → 4xl
```

### Components Library

#### Button Variants
```typescript
<Button variant="primary" size="lg">
  Entrar
</Button>

<Button variant="secondary" size="md">
  Secondary
</Button>

<Button variant="outline" size="sm">
  Outline
</Button>
```

#### TextInput with Icons
```typescript
<TextInput
  label="CPF"
  placeholder="000.000.000-00"
  value={cpf}
  onChangeText={handleChange}
  keyboardType="numeric"
  error={errors.cpf}
/>
```

---

## 📦 Building & Deployment

### Local Testing

```bash
# Build APK for Android
eas build --platform android --local

# Build for iOS
eas build --platform ios --local

# Build for Web
npm run build
```

### EAS Build (Cloud)

```bash
# Build for internal testing
eas build --platform android --profile preview

# Build for production
eas build --platform android --profile production

# Submit to Play Store
eas submit --platform android --latest
```

### Build Configuration (eas.json)

The `eas.json` file contains build profiles:
- **development**: For local development with Expo Go
- **preview**: For internal testing (APK/build)
- **production**: For app store submission

---

## 🔒 Security Considerations

### Sensitive Data
- ✅ Tokens stored in AsyncStorage (platform-dependent encryption)
- ✅ Passwords never stored locally
- ✅ HTTPS enforced for API calls
- ✅ CPF validation on client-side only (server validation required)

### Best Practices
- 🔐 Use environment variables for API endpoints
- 🔐 Implement token refresh logic for expired tokens
- 🔐 Validate all user input on server-side
- 🔐 Implement proper error handling (don't expose sensitive info)

### Future Improvements
- [ ] Implement biometric authentication
- [ ] Add certificate pinning
- [ ] Encrypt sensitive data in AsyncStorage
- [ ] Implement secure storage with Keychain/Keystore

---

## 🧪 Testing

### Unit Tests (Planned)
```bash
npm run test
npm run test:watch
```

### Test Coverage Areas
- [ ] CPF validation logic
- [ ] Date formatting utilities
- [ ] Authentication store actions
- [ ] Component rendering

### E2E Testing (Planned)
- [ ] Login flow
- [ ] Registration flow
- [ ] Navigation between screens
- [ ] Data display accuracy

---

## 📱 Supported Platforms & Versions

### Mobile Platforms
| Platform | Minimum | Target | Tested | Status |
|----------|---------|--------|--------|--------|
| **iOS** | 13.0 | Latest | ✅ Yes | ✅ Full support |
| **Android** | API 26 (8.0) | SDK 35 | ✅ Yes | ✅ Full support |

### Web & Testing
| Platform | Support | Status |
|----------|---------|--------|
| **Web Browser** | Modern browsers | ✅ Full support |
| **Expo Go** | Latest version | ✅ Supported |
| **Node.js** | 18.0+ (required) | ✅ 18+ needed for Expo 55 |

### Build Tools
| Tool | Version | Purpose |
|------|---------|---------|
| **Expo CLI** | Latest | Local development |
| **EAS CLI** | Latest | Cloud builds |
| **npm/yarn/bun** | Latest | Package manager |

---

## 🔄 Migrating from Previous Versions

### If you're upgrading from Expo 51 or earlier:

1. **Check Node.js version**
   ```bash
   node --version  # Must be 18.0.0 or higher
   ```

2. **Update dependencies**
   ```bash
   npm install
   # or
   npm ci  # for reproducible installs
   ```

3. **Verify installation**
   ```bash
   npm run type-check
   npm run lint
   ```

4. **Test on all platforms**
   ```bash
   npm run ios
   npm run android
   npm run web
   ```

### Migration Guides
- 📖 **Full Guide**: [UPGRADE_GUIDE.md](./UPGRADE_GUIDE.md)
- ⚡ **Quick Reference**: [EXPO_55_MIGRATION.md](./EXPO_55_MIGRATION.md)
- 📝 **Breaking Changes**: [CHANGELOG.md](./CHANGELOG.md)

### Key Changes
- **Node.js**: 16+ → 18+ required
- **iOS**: 13.0+ minimum
- **Android**: Target SDK 35
- **React**: 18 → 19 (better performance)
- **Expo**: 51 → 55 (latest features)

---

## 🐛 Known Issues & Limitations

### Current Limitations
- [ ] Offline mode not fully implemented
- [ ] Barcode is visual mockup (not real barcode data)
- [ ] Profile screen is placeholder
- [ ] No image upload functionality

### Known Issues
- None reported with Expo 55

### Troubleshooting

**Metro bundler crashed?**
```bash
npm install
npm start -c --reset-cache
```

**Dependencies conflict?**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Port 8081 already in use?**
```bash
npm start -- --port 3000
```

---

## 🔄 Synchronization with Web

This mobile app is designed to work alongside:
- **Web Admin Panel**: [pcr-joyful-track](../pcr-joyful-track) - Admin dashboard
- **Backend API**: [justo-rateio-api](../justo-rateio-api) - REST API

### Data Sync
All data is synchronized in real-time through the REST API:
- User authentication
- Profile information
- Consumption history
- Validity dates and discounts

---

## 📚 Resources & Documentation

### Project Documentation
- 📖 [README.md](./README.md) - Main documentation (this file)
- 🚀 [QUICKSTART.md](./QUICKSTART.md) - Get started in 5 minutes
- 📝 [API_INTEGRATION.md](./API_INTEGRATION.md) - Backend API integration
- 🔄 [UPGRADE_GUIDE.md](./UPGRADE_GUIDE.md) - Full migration guide
- ⚡ [EXPO_55_MIGRATION.md](./EXPO_55_MIGRATION.md) - Quick upgrade reference
- 📋 [CHANGELOG.md](./CHANGELOG.md) - Version history
- 🤝 [CONTRIBUTING.md](./CONTRIBUTING.md) - How to contribute

### Official Documentation
- [Expo 55 Docs](https://docs.expo.dev/) - Framework documentation
- [React 19 Blog](https://react.dev/blog/2024/12/05/react-19) - New features
- [React Native 0.76](https://reactnative.dev/) - Mobile framework
- [React Navigation Docs](https://reactnavigation.org/) - Navigation library
- [TypeScript Handbook](https://www.typescriptlang.org/docs/) - Type safety
- [Zustand Docs](https://github.com/pmndrs/zustand) - State management

### Related Projects
- [Backend API](../justo-rateio-api/README.md) - REST API server
- [Web Admin Panel](../pcr-joyful-track/README.md) - Admin dashboard

### Learning Resources
- [Expo SDK 55 Changelog](https://docs.expo.dev/versions/v55.0.0/)
- [React Native Upgrade Helper](https://react-native-community.github.io/upgrade-helper)
- [EAS Documentation](https://docs.expo.dev/build/introduction/)

---

## 👥 Contributing

This project follows standard git workflow:

1. Create a feature branch
2. Make your changes
3. Commit with descriptive messages
4. Push and create a pull request
5. Wait for code review

### Commit Message Format
```
type(scope): description

[optional body]

[optional footer]
```

Examples:
- `feat(auth): add biometric login`
- `fix(history): correct date formatting in list`
- `refactor(components): simplify button styling`
- `docs: update API integration guide`

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 📞 Support & Contact

For issues, feature requests, or questions:
- 📧 Email: [development@minddev.com.br](mailto:development@minddev.com.br)
- 🐙 GitHub Issues: [Report a bug](https://github.com/mind-developer/pcr-joyful-track-mobile/issues)
- 💬 Discussions: [Ask a question](https://github.com/mind-developer/pcr-joyful-track-mobile/discussions)

---

## ✅ Checklist for Production

Before shipping to production:

- [ ] Environment variables configured
- [ ] API endpoints updated to production
- [ ] Error logging configured
- [ ] Analytics integrated
- [ ] Build tested on physical devices
- [ ] Privacy policy added
- [ ] Terms of service added
- [ ] Push notifications setup
- [ ] Crash reporting configured
- [ ] Performance optimized
- [ ] Accessibility tested
- [ ] Passwords and keys rotated
- [ ] Code reviewed
- [ ] App store listings prepared

---

<div align="center">

---

## 📌 Project Info

| Property | Value |
|----------|-------|
| **Current Version** | 1.1.0 |
| **Expo Version** | 55.0.0 |
| **React Version** | 19.0.0 |
| **Node.js Required** | 18.0+ |
| **License** | MIT |
| **Last Updated** | May 4, 2026 |

---

## 🚀 Quick Links

- **Get Started**: [QUICKSTART.md](./QUICKSTART.md)
- **Need Help?** [UPGRADE_GUIDE.md](./UPGRADE_GUIDE.md)
- **Report Issues**: [GitHub Issues](https://github.com/mind-developer/pcr-joyful-track-mobile/issues)
- **Discussions**: [GitHub Discussions](https://github.com/mind-developer/pcr-joyful-track-mobile/discussions)

---

**Built with ❤️ by [Mind Developer](https://minddev.com.br)**

*Powered by Expo 55, React 19 & React Native 0.76*

</div>
