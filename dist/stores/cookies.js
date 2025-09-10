"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCookiesStore = createCookiesStore;
const js_cookie_1 = __importDefault(require("js-cookie"));
/**
 * Cookies session store
 */
function createCookiesStore(key = "account") {
    return {
        get: () => {
            try {
                const cookie = js_cookie_1.default.get(key);
                return cookie ? JSON.parse(cookie) : null;
            }
            catch (error) {
                console.warn("Failed to parse cookie data:", error);
                return null;
            }
        },
        set: (account) => {
            try {
                js_cookie_1.default.set(key, JSON.stringify(account), {
                    secure: true,
                    sameSite: "Strict",
                    expires: 7 // 7 days
                });
            }
            catch (error) {
                console.error("Failed to save to cookies:", error);
            }
        },
        remove: () => {
            try {
                js_cookie_1.default.remove(key);
            }
            catch (error) {
                console.error("Failed to remove from cookies:", error);
            }
        }
    };
}
