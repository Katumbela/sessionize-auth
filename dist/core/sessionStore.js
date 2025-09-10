"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createSessionStore = createSessionStore;
const js_cookie_1 = __importDefault(require("js-cookie"));
/**
 * Creates a session store based on the specified storage type
 */
function createSessionStore(config = {}) {
    const { storageType = "cookies", storageKey = "account" } = config;
    return {
        get: () => {
            try {
                if (storageType === "localStorage") {
                    const item = localStorage.getItem(storageKey);
                    return item ? JSON.parse(item) : null;
                }
                else if (storageType === "sessionStorage") {
                    const item = sessionStorage.getItem(storageKey);
                    return item ? JSON.parse(item) : null;
                }
                else {
                    const cookie = js_cookie_1.default.get(storageKey);
                    return cookie ? JSON.parse(cookie) : null;
                }
            }
            catch (error) {
                console.warn("Failed to parse session data:", error);
                return null;
            }
        },
        set: (account) => {
            try {
                const serialized = JSON.stringify(account);
                if (storageType === "localStorage") {
                    localStorage.setItem(storageKey, serialized);
                }
                else if (storageType === "sessionStorage") {
                    sessionStorage.setItem(storageKey, serialized);
                }
                else {
                    js_cookie_1.default.set(storageKey, serialized, {
                        secure: true,
                        sameSite: "Strict",
                        expires: 7 // 7 days
                    });
                }
            }
            catch (error) {
                console.error("Failed to save session data:", error);
            }
        },
        remove: () => {
            try {
                if (storageType === "localStorage") {
                    localStorage.removeItem(storageKey);
                }
                else if (storageType === "sessionStorage") {
                    sessionStorage.removeItem(storageKey);
                }
                else {
                    js_cookie_1.default.remove(storageKey);
                }
            }
            catch (error) {
                console.error("Failed to remove session data:", error);
            }
        }
    };
}
