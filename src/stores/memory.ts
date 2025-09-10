import { SessionStore } from "../core/types";

/**
 * In-memory session store (useful for testing or SSR)
 */
export function createMemoryStore<T>(): SessionStore<T> {
    let data: T | null = null;

    return {
        get: (): T | null => {
            return data;
        },

        set: (account: T): void => {
            data = account;
        },

        remove: (): void => {
            data = null;
        }
    };
}
