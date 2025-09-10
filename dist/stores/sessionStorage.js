"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createSessionStorageStore = createSessionStorageStore;
/**
 * sessionStorage session store
 */
function createSessionStorageStore(key = "account") {
    return {
        get: () => {
            try {
                const item = sessionStorage.getItem(key);
                return item ? JSON.parse(item) : null;
            }
            catch (error) {
                console.warn("Failed to parse sessionStorage data:", error);
                return null;
            }
        },
        set: (account) => {
            try {
                sessionStorage.setItem(key, JSON.stringify(account));
            }
            catch (error) {
                console.error("Failed to save to sessionStorage:", error);
            }
        },
        remove: () => {
            try {
                sessionStorage.removeItem(key);
            }
            catch (error) {
                console.error("Failed to remove from sessionStorage:", error);
            }
        }
    };
}
