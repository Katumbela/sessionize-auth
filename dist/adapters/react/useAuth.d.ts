import { AuthConfig } from "../../core/types";
/**
 * Hook for authentication state and actions
 */
export declare function useAuth<T = any>(config?: AuthConfig<T>): {
    account: any;
    isAuthenticated: any;
    startSession: (account: T) => void;
    closeSession: () => void;
    login: (account: T, returnTo?: string) => void;
};
//# sourceMappingURL=useAuth.d.ts.map