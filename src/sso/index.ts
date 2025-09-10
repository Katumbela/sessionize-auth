/**
 * SSO (Single Sign-On) module for sessionize-auth
 */

// Types
export * from './types';

// Core
export { SSOManager } from './SSOManager';

// Providers
export * from './providers';

// Hooks
export { useSSO } from './hooks/useSSO';
export { useSSOCallback } from './hooks/useSSOCallback';

// Components
export { SSOButton } from './components/SSOButton';
export { SSOProviderList } from './components/SSOProviderList';
export { SSOCallback } from './components/SSOCallback';
