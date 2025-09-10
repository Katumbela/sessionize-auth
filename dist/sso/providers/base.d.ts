import { SSOProvider, SSOProviderConfig, SSOUser } from "../types";
/**
 * Base SSO Provider class
 */
export declare abstract class BaseSSOProvider {
    protected config: SSOProviderConfig;
    protected providerId: string;
    constructor(providerId: string, config: SSOProviderConfig);
    /**
     * Get the provider configuration
     */
    getProvider(): SSOProvider;
    /**
     * Generate authorization URL
     */
    generateAuthUrl(state: string, returnTo?: string): string;
    /**
     * Exchange authorization code for access token
     */
    exchangeCodeForToken(code: string, state: string): Promise<{
        accessToken: string;
        refreshToken?: string;
        expiresIn?: number;
    }>;
    /**
     * Get user information from provider
     */
    getUserInfo(accessToken: string): Promise<SSOUser>;
    /**
     * Refresh access token
     */
    refreshToken(refreshToken: string): Promise<{
        accessToken: string;
        expiresIn?: number;
    }>;
    protected abstract getProviderName(): string;
    protected abstract getProviderIcon(): string;
    protected abstract getProviderColor(): string;
    protected abstract getScopes(): string[];
    protected abstract getAuthUrl(): string;
    protected abstract getTokenUrl(): string;
    protected abstract getUserInfoUrl(): string;
    protected abstract parseUserInfo(data: any, accessToken: string): SSOUser;
    protected abstract getCustomParams(): Record<string, string>;
}
/**
 * SSO Error class
 */
export declare class SSOErrorClass extends Error {
    code: string;
    provider?: string;
    details?: any;
    constructor(error: {
        code: string;
        message: string;
        provider?: string;
        details?: any;
    });
}
//# sourceMappingURL=base.d.ts.map