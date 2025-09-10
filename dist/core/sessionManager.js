"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReturnToManager = void 0;
exports.createSessionManager = createSessionManager;
const zustand_1 = require("zustand");
const sessionStore_1 = require("./sessionStore");
/**
 * Creates a session manager with Zustand store
 */
function createSessionManager(config = {}) {
    const store = (0, sessionStore_1.createSessionStore)(config);
    const { returnToParam = "returnTo" } = config;
    const zustandStore = (0, zustand_1.create)((set, get) => ({
        account: store.get(),
        startSession: (account) => {
            store.set(account);
            set({ account });
        },
        closeSession: () => {
            store.remove();
            set({ account: null });
        },
        isAuthenticated: () => {
            return get().account !== null;
        }
    }));
    return {
        get account() {
            return zustandStore.getState().account;
        },
        startSession: (account) => {
            zustandStore.getState().startSession(account);
        },
        closeSession: () => {
            zustandStore.getState().closeSession();
        },
        isAuthenticated: () => {
            return zustandStore.getState().isAuthenticated();
        }
    };
}
/**
 * Manages return-to functionality for redirects after login
 */
class ReturnToManager {
    static saveReturnTo(path) {
        const state = {
            returnTo: path,
            timestamp: Date.now()
        };
        try {
            sessionStorage.setItem(this.RETURN_TO_KEY, JSON.stringify(state));
        }
        catch (error) {
            console.warn("Failed to save return-to state:", error);
        }
    }
    static getReturnTo() {
        try {
            const stored = sessionStorage.getItem(this.RETURN_TO_KEY);
            if (!stored) {
                return null;
            }
            const state = JSON.parse(stored);
            // Check if the return-to state has expired
            if (state.timestamp && Date.now() - state.timestamp > this.EXPIRY_TIME) {
                this.clearReturnTo();
                return null;
            }
            return state.returnTo || null;
        }
        catch (error) {
            console.warn("Failed to get return-to state:", error);
            return null;
        }
    }
    static clearReturnTo() {
        try {
            sessionStorage.removeItem(this.RETURN_TO_KEY);
        }
        catch (error) {
            console.warn("Failed to clear return-to state:", error);
        }
    }
    static buildReturnToUrl(baseUrl, returnTo) {
        const url = new URL(baseUrl);
        url.searchParams.set("returnTo", returnTo);
        return url.toString();
    }
}
exports.ReturnToManager = ReturnToManager;
ReturnToManager.RETURN_TO_KEY = "sessionize_return_to";
ReturnToManager.EXPIRY_TIME = 30 * 60 * 1000; // 30 minutes
