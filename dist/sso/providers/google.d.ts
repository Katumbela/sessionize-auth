import { BaseSSOProvider } from "./base";
import { SSOUser } from "../types";
/**
 * Google OAuth 2.0 Provider
 */
export declare class GoogleSSOProvider extends BaseSSOProvider {
    protected getProviderName(): string;
    protected getProviderIcon(): string;
    protected getProviderColor(): string;
    protected getScopes(): string[];
    protected getAuthUrl(): string;
    protected getTokenUrl(): string;
    protected getUserInfoUrl(): string;
    protected parseUserInfo(data: any, accessToken: string): SSOUser;
    protected getCustomParams(): Record<string, string>;
}
//# sourceMappingURL=google.d.ts.map