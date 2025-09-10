"use strict";
/**
 * SSO Providers for sessionize-auth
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
exports.SSOErrorClass = exports.BaseSSOProvider = void 0;
__exportStar(require("./google"), exports);
__exportStar(require("./microsoft"), exports);
__exportStar(require("./github"), exports);
var base_1 = require("./base");
Object.defineProperty(exports, "BaseSSOProvider", { enumerable: true, get: function () { return base_1.BaseSSOProvider; } });
Object.defineProperty(exports, "SSOErrorClass", { enumerable: true, get: function () { return base_1.SSOErrorClass; } });
