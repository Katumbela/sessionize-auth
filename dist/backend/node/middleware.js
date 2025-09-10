"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createAuthMiddleware = createAuthMiddleware;
exports.requireAuth = requireAuth;
/**
 * Express middleware for session validation
 */
function createAuthMiddleware(config = {}) {
    const { cookieName = "account", maxAge = 7 * 24 * 60 * 60 * 1000 // 7 days
     } = config;
    return function authMiddleware(req, res, next) {
        try {
            // Get session from cookie
            const sessionCookie = req.cookies[cookieName];
            if (!sessionCookie) {
                req.session = { isAuthenticated: false };
                return next();
            }
            // Parse session data
            const account = JSON.parse(sessionCookie);
            // Validate session (add your validation logic here)
            const validationResult = validateSession(account);
            if (validationResult.isValid) {
                req.session = {
                    account: validationResult.account,
                    isAuthenticated: true
                };
            }
            else {
                req.session = { isAuthenticated: false };
                // Clear invalid session
                res.clearCookie(cookieName);
            }
            next();
        }
        catch (error) {
            console.error("Session validation error:", error);
            req.session = { isAuthenticated: false };
            res.clearCookie(cookieName);
            next();
        }
    };
}
/**
 * Middleware to require authentication
 */
function requireAuth(req, res, next) {
    var _a;
    if (!((_a = req.session) === null || _a === void 0 ? void 0 : _a.isAuthenticated)) {
        return res.status(401).json({
            error: "Authentication required",
            code: "UNAUTHORIZED"
        });
    }
    next();
}
/**
 * Session validation function
 */
function validateSession(account) {
    // Add your validation logic here
    // For example, check if the account is still valid, not expired, etc.
    if (!account) {
        return { isValid: false, error: "No account data" };
    }
    // Example validation - check if account has required fields
    if (!account.id && !account.email) {
        return { isValid: false, error: "Invalid account data" };
    }
    return { isValid: true, account };
}
