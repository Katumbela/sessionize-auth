/**
 * Types for Node.js backend SDK
 */
export interface SessionValidationResult<T = any> {
    isValid: boolean;
    account?: T;
    error?: string;
}
export interface BackendConfig {
    secretKey?: string;
    sessionStore?: "cookies" | "redis" | "database";
    cookieName?: string;
    maxAge?: number;
}
export interface ExpressRequest extends Request {
    session?: {
        account?: any;
        isAuthenticated: boolean;
    };
}
//# sourceMappingURL=types.d.ts.map