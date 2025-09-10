"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthProvider = AuthProvider;
exports.useAuthContext = useAuthContext;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const router_1 = require("next/router");
const sessionStore_1 = require("../../core/sessionStore");
const AuthContext = (0, react_1.createContext)(null);
/**
 * Provider component for Next.js authentication
 */
function AuthProvider({ children, config = {} }) {
    const router = (0, router_1.useRouter)();
    const [account, setAccount] = (0, react_1.useState)(null);
    const [isLoading, setIsLoading] = (0, react_1.useState)(true);
    const store = (0, sessionStore_1.createSessionStore)(config);
    (0, react_1.useEffect)(() => {
        // Load account on mount
        const loadedAccount = store.get();
        setAccount(loadedAccount);
        setIsLoading(false);
    }, []);
    const isAuthenticated = account !== null;
    const startSession = (newAccount) => {
        store.set(newAccount);
        setAccount(newAccount);
    };
    const closeSession = () => {
        store.remove();
        setAccount(null);
    };
    const login = (newAccount) => {
        startSession(newAccount);
        // Handle return-to functionality
        const returnTo = router.query.returnTo;
        if (returnTo) {
            router.push(decodeURIComponent(returnTo));
        }
        else {
            router.push("/");
        }
    };
    const logout = () => {
        closeSession();
        router.push("/login");
    };
    const value = {
        account,
        isAuthenticated,
        isLoading,
        startSession,
        closeSession,
        login,
        logout
    };
    return ((0, jsx_runtime_1.jsx)(AuthContext.Provider, { value: value, children: children }));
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
