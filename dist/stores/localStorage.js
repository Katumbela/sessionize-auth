"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createLocalStorageStore = createLocalStorageStore;
/**
 * localStorage session store
 */
function createLocalStorageStore(key = "account") {
    return {
        get: () => {
            try {
                const item = localStorage.getItem(key);
                return item ? JSON.parse(item) : null;
            }
            catch (error) {
                console.warn("Failed to parse localStorage data:", error);
                return null;
            }
        },
        set: (account) => {
            try {
                localStorage.setItem(key, JSON.stringify(account));
            }
            catch (error) {
                console.error("Failed to save to localStorage:", error);
            }
        },
        remove: () => {
            try {
                localStorage.removeItem(key);
            }
            catch (error) {
                console.error("Failed to remove from localStorage:", error);
            }
        }
    };
}
