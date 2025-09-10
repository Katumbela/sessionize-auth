import { ReactNode } from "react";
import { AuthConfig } from "../../core/types";
interface AuthContextType<T = any> {
    account: T | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    startSession: (account: T) => void;
    closeSession: () => void;
    login: (account: T) => void;
    logout: () => void;
}
interface AuthProviderProps<T = any> {
    children: ReactNode;
    config?: AuthConfig<T>;
}
/**
 * Provider component for Next.js authentication
 */
export declare function AuthProvider<T = any>({ children, config }: AuthProviderProps<T>): import("react/jsx-runtime").JSX.Element;
/**
 * Hook to access the auth context
 */
export declare function useAuthContext<T = any>(): AuthContextType<T>;
export {};
//# sourceMappingURL=AuthProvider.d.ts.map