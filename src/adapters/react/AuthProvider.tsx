import React, { createContext, useContext, ReactNode } from "react";
import { AuthConfig } from "../../core/types";
import { createSessionManager } from "../../core/sessionManager";

interface AuthContextType<T = any> {
  sessionManager: ReturnType<typeof createSessionManager<T>>;
}

const AuthContext = createContext<AuthContextType | null>(null);

interface AuthProviderProps<T = any> {
  children: ReactNode;
  config?: AuthConfig<T>;
}

/**
 * Provider component for authentication context
 */
export function AuthProvider<T = any>({ 
  children, 
  config = {} 
}: AuthProviderProps<T>) {
  const sessionManager = createSessionManager<T>(config);

  return (
    <AuthContext.Provider value={{ sessionManager }}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Hook to access the auth context
 */
export function useAuthContext<T = any>(): AuthContextType<T> {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error("useAuthContext must be used within an AuthProvider");
  }
  
  return context;
}
