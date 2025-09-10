import { create } from "zustand";
import { SessionManager, SessionStore, AuthConfig, ReturnToState } from "./types";
import { createSessionStore } from "./sessionStore";

/**
 * Creates a session manager with Zustand store
 */
export function createSessionManager<T>(config: AuthConfig<T> = {}): SessionManager<T> {
    const store = createSessionStore<T>(config);
    const { returnToParam = "returnTo" } = config;

    const zustandStore = create<{
        account: T | null;
        startSession: (account: T) => void;
        closeSession: () => void;
        isAuthenticated: () => boolean;
    }>((set, get) => ({
        account: store.get(),

        startSession: (account: T) => {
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

        startSession: (account: T) => {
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
export class ReturnToManager {
    private static readonly RETURN_TO_KEY = "sessionize_return_to";
    private static readonly EXPIRY_TIME = 30 * 60 * 1000; // 30 minutes

    static saveReturnTo(path: string): void {
        const state: ReturnToState = {
            returnTo: path,
            timestamp: Date.now()
        };

        try {
            sessionStorage.setItem(this.RETURN_TO_KEY, JSON.stringify(state));
        } catch (error) {
            console.warn("Failed to save return-to state:", error);
        }
    }

    static getReturnTo(): string | null {
        try {
            const stored = sessionStorage.getItem(this.RETURN_TO_KEY);
            if (!stored) {
                return null;
            }

            const state: ReturnToState = JSON.parse(stored);

            // Check if the return-to state has expired
            if (state.timestamp && Date.now() - state.timestamp > this.EXPIRY_TIME) {
                this.clearReturnTo();
                return null;
            }

            return state.returnTo || null;
        } catch (error) {
            console.warn("Failed to get return-to state:", error);
            return null;
        }
    }

    static clearReturnTo(): void {
        try {
            sessionStorage.removeItem(this.RETURN_TO_KEY);
        } catch (error) {
            console.warn("Failed to clear return-to state:", error);
        }
    }

    static buildReturnToUrl(baseUrl: string, returnTo: string): string {
        const url = new URL(baseUrl);
        url.searchParams.set("returnTo", returnTo);
        return url.toString();
    }
}
