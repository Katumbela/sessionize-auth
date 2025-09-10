import { AuthConfig } from "../../core/types";
/**
 * Hook for authentication in Next.js
 */
export declare function useAuth<T = any>(config?: AuthConfig<T>): {
    account: T | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    startSession: (newAccount: T) => void;
    closeSession: () => void;
    login: (newAccount: T) => void;
    logout: () => void;
};
//# sourceMappingURL=useAuth.d.ts.map