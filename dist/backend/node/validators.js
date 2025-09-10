"use strict";
/**
 * Session validators for Node.js backend
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseSessionValidator = exports.JWTSessionValidator = exports.BasicSessionValidator = void 0;
/**
 * Basic session validator
 */
class BasicSessionValidator {
    validate(account) {
        if (!account) {
            return { isValid: false, error: "No account data" };
        }
        return { isValid: true, account };
    }
}
exports.BasicSessionValidator = BasicSessionValidator;
/**
 * JWT session validator
 */
class JWTSessionValidator {
    constructor(secretKey) {
        this.secretKey = secretKey;
    }
    validate(token) {
        try {
            // This would typically use a JWT library like jsonwebtoken
            // For now, we'll create a mock implementation
            console.warn("JWT validation not implemented - using mock");
            // Mock JWT validation
            if (!token || token === "invalid") {
                return { isValid: false, error: "Invalid token" };
            }
            // Mock decoded payload
            const account = { id: "123", email: "user@example.com" };
            return { isValid: true, account: account };
        }
        catch (error) {
            return { isValid: false, error: "Token validation failed" };
        }
    }
}
exports.JWTSessionValidator = JWTSessionValidator;
/**
 * Database session validator
 */
class DatabaseSessionValidator {
    constructor(dbClient) {
        this.dbClient = dbClient;
    }
    validate(sessionId) {
        try {
            // Query database to validate session
            const result = this.dbClient.query("SELECT * FROM sessions WHERE id = $1 AND expires_at > NOW()", [sessionId]);
            if (result.rows.length === 0) {
                return { isValid: false, error: "Session not found or expired" };
            }
            const session = result.rows[0];
            return { isValid: true, account: session.account_data };
        }
        catch (error) {
            return { isValid: false, error: "Database validation failed" };
        }
    }
}
exports.DatabaseSessionValidator = DatabaseSessionValidator;
