"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.useAuth = useAuth;
const react_1 = require("react");
const router_1 = require("next/router");
const sessionStore_1 = require("../../core/sessionStore");
/**
 * Hook for authentication in Next.js
 */
function useAuth(config = {}) {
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
    const startSession = (0, react_1.useCallback)((newAccount) => {
        store.set(newAccount);
        setAccount(newAccount);
    }, [store]);
    const closeSession = (0, react_1.useCallback)(() => {
        store.remove();
        setAccount(null);
    }, [store]);
    const login = (0, react_1.useCallback)((newAccount) => {
        startSession(newAccount);
        // Handle return-to functionality
        const returnTo = router.query.returnTo;
        if (returnTo) {
            router.push(decodeURIComponent(returnTo));
        }
        else {
            router.push("/");
        }
    }, [startSession, router]);
    const logout = (0, react_1.useCallback)(() => {
        closeSession();
        router.push("/login");
    }, [closeSession, router]);
    return {
        account,
        isAuthenticated,
        isLoading,
        startSession,
        closeSession,
        login,
        logout
    };
}
