import { SessionManager, AuthConfig } from "./types";
/**
 * Creates a session manager with Zustand store
 */
export declare function createSessionManager<T>(config?: AuthConfig<T>): SessionManager<T>;
/**
 * Manages return-to functionality for redirects after login
 */
export declare class ReturnToManager {
    private static readonly RETURN_TO_KEY;
    private static readonly EXPIRY_TIME;
    static saveReturnTo(path: string): void;
    static getReturnTo(): string | null;
    static clearReturnTo(): void;
    static buildReturnToUrl(baseUrl: string, returnTo: string): string;
}
//# sourceMappingURL=sessionManager.d.ts.map