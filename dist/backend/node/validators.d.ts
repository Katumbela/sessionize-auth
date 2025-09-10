/**
 * Session validators for Node.js backend
 */
import { SessionValidationResult } from "./types";
export interface SessionValidator<T = any> {
    validate(account: T): SessionValidationResult<T>;
}
/**
 * Basic session validator
 */
export declare class BasicSessionValidator<T = any> implements SessionValidator<T> {
    validate(account: T): SessionValidationResult<T>;
}
/**
 * JWT session validator
 */
export declare class JWTSessionValidator<T = any> implements SessionValidator<T> {
    private secretKey;
    constructor(secretKey: string);
    validate(token: string): SessionValidationResult<T>;
}
/**
 * Database session validator
 */
export declare class DatabaseSessionValidator<T = any> implements SessionValidator<string> {
    private dbClient;
    constructor(dbClient: any);
    validate(sessionId: string): SessionValidationResult<T>;
}
//# sourceMappingURL=validators.d.ts.map