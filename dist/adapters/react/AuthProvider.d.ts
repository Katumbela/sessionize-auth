import { ReactNode } from "react";
import { AuthConfig } from "../../core/types";
import { createSessionManager } from "../../core/sessionManager";
interface AuthContextType<T = any> {
    sessionManager: ReturnType<typeof createSessionManager<T>>;
}
interface AuthProviderProps<T = any> {
    children: ReactNode;
    config?: AuthConfig<T>;
}
/**
 * Provider component for authentication context
 */
export declare function AuthProvider<T = any>({ children, config }: AuthProviderProps<T>): import("react/jsx-runtime").JSX.Element;
/**
 * Hook to access the auth context
 */
export declare function useAuthContext<T = any>(): AuthContextType<T>;
export {};
//# sourceMappingURL=AuthProvider.d.ts.map