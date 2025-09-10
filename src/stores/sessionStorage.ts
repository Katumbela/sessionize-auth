import { SessionStore } from "../core/types";

/**
 * sessionStorage session store
 */
export function createSessionStorageStore<T>(key: string = "account"): SessionStore<T> {
    return {
        get: (): T | null => {
            try {
                const item = sessionStorage.getItem(key);
                return item ? JSON.parse(item) : null;
            } catch (error) {
                console.warn("Failed to parse sessionStorage data:", error);
                return null;
            }
        },

        set: (account: T): void => {
            try {
                sessionStorage.setItem(key, JSON.stringify(account));
            } catch (error) {
                console.error("Failed to save to sessionStorage:", error);
            }
        },

        remove: (): void => {
            try {
                sessionStorage.removeItem(key);
            } catch (error) {
                console.error("Failed to remove from sessionStorage:", error);
            }
        }
    };
}
