import { SSOConfig, SSOProvider, SSOUser, SSOAuthResult } from "./types";
/**
 * SSO Manager for handling multiple OAuth providers
 */
export declare class SSOManager {
    private config;
    private providers;
    private stateStorage;
    constructor(config: SSOConfig);
    /**
     * Initialize all configured providers
     */
    private initializeProviders;
    /**
     * Get all available providers
     */
    getProviders(): SSOProvider[];
    /**
     * Get a specific provider
     */
    getProvider(providerId: string): SSOProvider | null;
    /**
     * Generate authorization URL for a provider
     */
    generateAuthUrl(providerId: string, returnTo?: string): string;
    /**
     * Handle OAuth callback
     */
    handleCallback(providerId: string, code: string, state: string): Promise<SSOAuthResult>;
    /**
     * Refresh access token
     */
    refreshToken(providerId: string, refreshToken: string): Promise<{
        accessToken: string;
        expiresIn?: number;
    }>;
    /**
     * Get user info with current access token
     */
    getUserInfo(providerId: string, accessToken: string): Promise<SSOUser>;
    /**
     * Generate a random state parameter
     */
    private generateState;
    /**
     * Clean up expired states
     */
    cleanupExpiredStates(): void;
    /**
     * Update configuration
     */
    updateConfig(newConfig: Partial<SSOConfig>): void;
}
//# sourceMappingURL=SSOManager.d.ts.map