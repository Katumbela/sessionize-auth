import { SSOManager } from '../SSOManager';
import { SSOProvider, SSOUser, SSOAuthResult } from '../types';
/**
 * Hook for SSO functionality
 */
export declare function useSSO(ssoManager: SSOManager): {
    providers: SSOProvider[];
    isLoading: boolean;
    error: string | null;
    loginWithProvider: (providerId: string, returnTo?: string, popupMode?: boolean) => Promise<SSOAuthResult>;
    handleCallback: (providerId: string, code: string, state: string) => Promise<SSOAuthResult>;
    refreshToken: (providerId: string, refreshToken: string) => Promise<{
        accessToken: string;
        expiresIn?: number;
    }>;
    getUserInfo: (providerId: string, accessToken: string) => Promise<SSOUser>;
    clearError: () => void;
};
//# sourceMappingURL=useSSO.d.ts.map