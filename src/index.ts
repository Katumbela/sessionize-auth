/**
 * Sessionize Auth - A flexible session management library
 * 
 * @version 2.0.0
 * @author Joao Afonso Katombela
 * 
 */

// Core exports
export * from "./core";

// React adapter
export * from "./adapters/react";

// Pluggable stores
export * from "./stores";

// SSO (Single Sign-On)
export * from "./sso";

// Legacy exports (for backward compatibility)
export { default as withAuth } from "./hoc";
export { default as createSessionStore } from "./sessionStore";
