# 🚀 Sessionize Auth v2.0

A powerful, flexible session management library for modern web applications with support for React, Next.js, Angular, and more.

[![npm version](https://badge.fury.io/js/sessionize-auth.svg)](https://badge.fury.io/js/sessionize-auth)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue.svg)](https://www.typescriptlang.org/)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)
[![Build Status](https://img.shields.io/badge/build-passing-brightgreen.svg)](https://github.com/Katumbela/sessionize-auth)

## ✨ Features

- 🔐 **Multiple Storage Options**: localStorage, sessionStorage, cookies, Redis, database
- ⚡ **Return-to Functionality**: Automatic redirection after login with smart session management
- 🎯 **Framework Adapters**: Dedicated adapters for React (ready), Next.js (structure), Angular (planned)
- 📱 **TypeScript First**: Full type safety and excellent developer experience
- 🔄 **Pluggable Architecture**: Modular design for maximum flexibility and extensibility
- 🚀 **Lightweight**: Minimal dependencies with Zustand for state management
- 🧪 **Well Tested**: Comprehensive test coverage with Jest
- 🎨 **Demo Application**: Complete working example with modern UI

## 🚀 Quick Start

### Installation

```bash
npm install sessionize-auth
# or
yarn add sessionize-auth
# or
pnpm add sessionize-auth
```

### Basic Usage (React)

```tsx
import { AuthProvider, useAuth, withAuth } from 'sessionize-auth';

// 1. Wrap your app with AuthProvider
function App() {
  return (
    <AuthProvider
      config={{
        storageType: 'localStorage',
        redirectPath: '/login',
        returnToParam: 'returnTo'
      }}
    >
      <YourApp />
    </AuthProvider>
  );
}

// 2. Use the useAuth hook
function Dashboard() {
  const { account, isAuthenticated, login, logout } = useAuth();
  
  if (!isAuthenticated) {
    return <div>Please log in</div>;
  }
  
  return (
    <div>
      <h1>Welcome, {account.name}!</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

// 3. Or use the HOC
const ProtectedDashboard = withAuth()(Dashboard);
```

### Next.js Usage

```tsx
import { AuthProvider, useAuth } from 'sessionize-auth/nextjs';

// pages/_app.tsx
function MyApp({ Component, pageProps }) {
  return (
    <AuthProvider config={{ storageType: 'cookies' }}>
      <Component {...pageProps} />
    </AuthProvider>
  );
}

// middleware.ts
import { createAuthMiddleware } from 'sessionize-auth/nextjs';

export default createAuthMiddleware({
  protectedPaths: ['/dashboard', '/profile'],
  redirectPath: '/login'
});

export const config = {
  matcher: ['/dashboard/:path*', '/profile/:path*']
};
```

## 📚 Documentation

### Core Concepts

#### Session Store
The session store is responsible for persisting user data across browser sessions.

```tsx
import { createSessionStore } from 'sessionize-auth';

const store = createSessionStore({
  storageType: 'localStorage', // 'localStorage' | 'sessionStorage' | 'cookies'
  storageKey: 'user_session'
});
```

#### Return-to Functionality
Automatically redirect users back to their intended destination after login.

```tsx
// When accessing a protected route, the current URL is saved
// After login, user is redirected back to the original location
const { login } = useAuth();

// Login with return-to
login(userData, '/dashboard/settings');
```

### Advanced Configuration

#### Custom Storage Backend

```tsx
import { createRedisStore } from 'sessionize-auth/stores';

const redisStore = createRedisStore({
  host: 'localhost',
  port: 6379,
  password: 'your-password',
  ttl: 7 * 24 * 60 * 60 // 7 days
});
```

#### Backend Validation (Node.js)

```tsx
import { createAuthMiddleware, requireAuth } from 'sessionize-auth/backend';

// Express middleware
app.use(createAuthMiddleware({
  cookieName: 'session',
  maxAge: 7 * 24 * 60 * 60 * 1000
}));

// Protect routes
app.get('/api/protected', requireAuth, (req, res) => {
  res.json({ user: req.session.account });
});
```

## 🎯 Framework Adapters

### React
- `useAuth()` hook for state management
- `withAuth()` HOC for component protection
- `AuthProvider` for app-wide configuration

### Next.js
- Server-side rendering support
- Middleware for route protection
- Automatic cookie handling

### Angular (Coming Soon)
- Service-based architecture
- Route guards
- Dependency injection support

## 🛠️ Pluggable Stores

- **localStorage**: Browser local storage
- **sessionStorage**: Browser session storage  
- **cookies**: HTTP cookies with security options
- **Redis**: Redis-based session store
- **Database**: SQL/NoSQL database integration
- **Memory**: In-memory store for testing

## 🔧 Backend SDK

The Node.js backend SDK provides:

- Express middleware for session validation
- JWT token validation
- Database session management
- Custom validators

```bash
npm install @sessionize-auth/node
```

## 📖 Examples

Check out the [demo application](./demo/) for a complete working example.

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details.

## 📄 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Zustand](https://github.com/pmndrs/zustand) for state management
- Inspired by modern authentication patterns
- Community feedback and contributions

---

Made with ❤️ by [Joao Afonso Katombela](https://github.com/Katumbela)