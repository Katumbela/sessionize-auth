"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createMemoryStore = createMemoryStore;
/**
 * In-memory session store (useful for testing or SSR)
 */
function createMemoryStore() {
    let data = null;
    return {
        get: () => {
            return data;
        },
        set: (account) => {
            data = account;
        },
        remove: () => {
            data = null;
        }
    };
}
