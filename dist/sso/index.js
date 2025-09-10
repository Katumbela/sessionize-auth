"use strict";
/**
 * SSO (Single Sign-On) module for sessionize-auth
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.SSOCallback = exports.SSOProviderList = exports.SSOButton = exports.useSSOCallback = exports.useSSO = exports.SSOManager = void 0;
// Types
__exportStar(require("./types"), exports);
// Core
var SSOManager_1 = require("./SSOManager");
Object.defineProperty(exports, "SSOManager", { enumerable: true, get: function () { return SSOManager_1.SSOManager; } });
// Providers
__exportStar(require("./providers"), exports);
// Hooks
var useSSO_1 = require("./hooks/useSSO");
Object.defineProperty(exports, "useSSO", { enumerable: true, get: function () { return useSSO_1.useSSO; } });
var useSSOCallback_1 = require("./hooks/useSSOCallback");
Object.defineProperty(exports, "useSSOCallback", { enumerable: true, get: function () { return useSSOCallback_1.useSSOCallback; } });
// Components
var SSOButton_1 = require("./components/SSOButton");
Object.defineProperty(exports, "SSOButton", { enumerable: true, get: function () { return SSOButton_1.SSOButton; } });
var SSOProviderList_1 = require("./components/SSOProviderList");
Object.defineProperty(exports, "SSOProviderList", { enumerable: true, get: function () { return SSOProviderList_1.SSOProviderList; } });
var SSOCallback_1 = require("./components/SSOCallback");
Object.defineProperty(exports, "SSOCallback", { enumerable: true, get: function () { return SSOCallback_1.SSOCallback; } });
