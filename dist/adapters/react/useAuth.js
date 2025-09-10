"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useAuth = useAuth;
const react_1 = require("react");
const zustand_1 = require("zustand");
const sessionManager_1 = require("../../core/sessionManager");
// Global session manager instance
let sessionManager = null;
/**
 * Hook for authentication state and actions
 */
function useAuth(config) {
    // Initialize session manager if not already done
    if (!sessionManager && config) {
        sessionManager = (0, sessionManager_1.createSessionManager)(config);
    }
    if (!sessionManager) {
        throw new Error("useAuth must be used within an AuthProvider or with config");
    }
    const account = (0, zustand_1.useStore)(sessionManager, (state) => state.account);
    const isAuthenticated = (0, zustand_1.useStore)(sessionManager, (state) => state.isAuthenticated());
    const startSession = (0, react_1.useCallback)((account) => {
        sessionManager.startSession(account);
    }, []);
    const closeSession = (0, react_1.useCallback)(() => {
        sessionManager.closeSession();
    }, []);
    const login = (0, react_1.useCallback)((account, returnTo) => {
        startSession(account);
        // Handle return-to functionality
        if (returnTo) {
            window.location.href = returnTo;
        }
        else {
            const savedReturnTo = sessionManager_1.ReturnToManager.getReturnTo();
            if (savedReturnTo) {
                sessionManager_1.ReturnToManager.clearReturnTo();
                window.location.href = savedReturnTo;
            }
        }
    }, [startSession]);
    return {
        account,
        isAuthenticated,
        startSession,
        closeSession,
        login
    };
}
