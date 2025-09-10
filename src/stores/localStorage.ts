import { SessionStore } from "../core/types";

/**
 * localStorage session store
 */
export function createLocalStorageStore<T>(key: string = "account"): SessionStore<T> {
  return {
    get: (): T | null => {
      try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
      } catch (error) {
        console.warn("Failed to parse localStorage data:", error);
        return null;
      }
    },

    set: (account: T): void => {
      try {
        localStorage.setItem(key, JSON.stringify(account));
      } catch (error) {
        console.error("Failed to save to localStorage:", error);
      }
    },

    remove: (): void => {
      try {
        localStorage.removeItem(key);
      } catch (error) {
        console.error("Failed to remove from localStorage:", error);
      }
    }
  };
}
