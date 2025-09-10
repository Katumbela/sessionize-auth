"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SSOManager = void 0;
const base_1 = require("./providers/base");
const google_1 = require("./providers/google");
const microsoft_1 = require("./providers/microsoft");
const github_1 = require("./providers/github");
/**
 * SSO Manager for handling multiple OAuth providers
 */
class SSOManager {
    constructor(config) {
        this.providers = new Map();
        this.stateStorage = new Map();
        this.config = config;
        this.initializeProviders();
    }
    /**
     * Initialize all configured providers
     */
    initializeProviders() {
        this.config.providers.forEach(providerConfig => {
            let provider;
            switch (providerConfig.id) {
                case 'google':
                    provider = new google_1.GoogleSSOProvider(providerConfig.id, {
                        clientId: providerConfig.clientId,
                        redirectUri: providerConfig.redirectUri,
                        scopes: providerConfig.scopes
                    });
                    break;
                case 'microsoft':
                    provider = new microsoft_1.MicrosoftSSOProvider(providerConfig.id, {
                        clientId: providerConfig.clientId,
                        redirectUri: providerConfig.redirectUri,
                        scopes: providerConfig.scopes
                    });
                    break;
                case 'github':
                    provider = new github_1.GitHubSSOProvider(providerConfig.id, {
                        clientId: providerConfig.clientId,
                        redirectUri: providerConfig.redirectUri,
                        scopes: providerConfig.scopes
                    });
                    break;
                default:
                    throw new base_1.SSOErrorClass({
                        code: 'UNSUPPORTED_PROVIDER',
                        message: `Unsupported SSO provider: ${providerConfig.id}`
                    });
            }
            this.providers.set(providerConfig.id, provider);
        });
    }
    /**
     * Get all available providers
     */
    getProviders() {
        return Array.from(this.providers.values()).map(provider => provider.getProvider());
    }
    /**
     * Get a specific provider
     */
    getProvider(providerId) {
        const provider = this.providers.get(providerId);
        return provider ? provider.getProvider() : null;
    }
    /**
     * Generate authorization URL for a provider
     */
    generateAuthUrl(providerId, returnTo) {
        const provider = this.providers.get(providerId);
        if (!provider) {
            throw new base_1.SSOErrorClass({
                code: 'PROVIDER_NOT_FOUND',
                message: `Provider not found: ${providerId}`
            });
        }
        const state = this.generateState();
        const authState = {
            provider: providerId,
            state: state,
            timestamp: Date.now(),
            returnTo: returnTo
        };
        this.stateStorage.set(state, authState);
        return provider.generateAuthUrl(state, returnTo);
    }
    /**
     * Handle OAuth callback
     */
    handleCallback(providerId, code, state) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                // Verify state
                const authState = this.stateStorage.get(state);
                if (!authState) {
                    throw new base_1.SSOErrorClass({
                        code: 'INVALID_STATE',
                        message: 'Invalid or expired state parameter'
                    });
                }
                if (authState.provider !== providerId) {
                    throw new base_1.SSOErrorClass({
                        code: 'PROVIDER_MISMATCH',
                        message: 'Provider mismatch in state'
                    });
                }
                // Check state expiration (5 minutes)
                if (Date.now() - authState.timestamp > 5 * 60 * 1000) {
                    this.stateStorage.delete(state);
                    throw new base_1.SSOErrorClass({
                        code: 'STATE_EXPIRED',
                        message: 'State parameter has expired'
                    });
                }
                const provider = this.providers.get(providerId);
                if (!provider) {
                    throw new base_1.SSOErrorClass({
                        code: 'PROVIDER_NOT_FOUND',
                        message: `Provider not found: ${providerId}`
                    });
                }
                // Exchange code for token
                const tokenData = yield provider.exchangeCodeForToken(code, state);
                // Get user info
                const user = yield provider.getUserInfo(tokenData.accessToken);
                // Add token information
                user.accessToken = tokenData.accessToken;
                user.refreshToken = tokenData.refreshToken;
                user.expiresAt = tokenData.expiresIn ? Date.now() + (tokenData.expiresIn * 1000) : undefined;
                // Clean up state
                this.stateStorage.delete(state);
                return {
                    success: true,
                    user: user,
                    provider: providerId
                };
            }
            catch (error) {
                return {
                    success: false,
                    error: error instanceof base_1.SSOErrorClass ? error.message : 'Unknown error occurred',
                    provider: providerId
                };
            }
        });
    }
    /**
     * Refresh access token
     */
    refreshToken(providerId, refreshToken) {
        return __awaiter(this, void 0, void 0, function* () {
            const provider = this.providers.get(providerId);
            if (!provider) {
                throw new base_1.SSOErrorClass({
                    code: 'PROVIDER_NOT_FOUND',
                    message: `Provider not found: ${providerId}`
                });
            }
            return provider.refreshToken(refreshToken);
        });
    }
    /**
     * Get user info with current access token
     */
    getUserInfo(providerId, accessToken) {
        return __awaiter(this, void 0, void 0, function* () {
            const provider = this.providers.get(providerId);
            if (!provider) {
                throw new base_1.SSOErrorClass({
                    code: 'PROVIDER_NOT_FOUND',
                    message: `Provider not found: ${providerId}`
                });
            }
            return provider.getUserInfo(accessToken);
        });
    }
    /**
     * Generate a random state parameter
     */
    generateState() {
        const array = new Uint8Array(32);
        crypto.getRandomValues(array);
        return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
    }
    /**
     * Clean up expired states
     */
    cleanupExpiredStates() {
        const now = Date.now();
        const expiredStates = [];
        this.stateStorage.forEach((state, key) => {
            if (now - state.timestamp > 5 * 60 * 1000) { // 5 minutes
                expiredStates.push(key);
            }
        });
        expiredStates.forEach(state => this.stateStorage.delete(state));
    }
    /**
     * Update configuration
     */
    updateConfig(newConfig) {
        this.config = Object.assign(Object.assign({}, this.config), newConfig);
        this.initializeProviders();
    }
}
exports.SSOManager = SSOManager;
