"use strict";
/**
 * Sessionize Auth - A flexible session management library
 *
 * @version 2.0.0
 * @author Joao Afonso Katombela
 *
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createSessionStore = exports.withAuth = void 0;
// Core exports
__exportStar(require("./core"), exports);
// React adapter
__exportStar(require("./adapters/react"), exports);
// Pluggable stores
__exportStar(require("./stores"), exports);
// SSO (Single Sign-On)
__exportStar(require("./sso"), exports);
// Legacy exports (for backward compatibility)
var hoc_1 = require("./hoc");
Object.defineProperty(exports, "withAuth", { enumerable: true, get: function () { return __importDefault(hoc_1).default; } });
var sessionStore_1 = require("./sessionStore");
Object.defineProperty(exports, "createSessionStore", { enumerable: true, get: function () { return __importDefault(sessionStore_1).default; } });
