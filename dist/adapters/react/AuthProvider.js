"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthProvider = AuthProvider;
exports.useAuthContext = useAuthContext;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const sessionManager_1 = require("../../core/sessionManager");
const AuthContext = (0, react_1.createContext)(null);
/**
 * Provider component for authentication context
 */
function AuthProvider({ children, config = {} }) {
    const sessionManager = (0, sessionManager_1.createSessionManager)(config);
    return ((0, jsx_runtime_1.jsx)(AuthContext.Provider, { value: { sessionManager }, children: children }));
}
/**
 * Hook to access the auth context
 */
function useAuthContext() {
    const context = (0, react_1.useContext)(AuthContext);
    if (!context) {
        throw new Error("useAuthContext must be used within an AuthProvider");
    }
    return context;
}
