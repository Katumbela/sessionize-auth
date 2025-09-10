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
exports.SSOErrorClass = exports.BaseSSOProvider = void 0;
/**
 * Base SSO Provider class
 */
class BaseSSOProvider {
    constructor(providerId, config) {
        this.providerId = providerId;
        this.config = config;
    }
    /**
     * Get the provider configuration
     */
    getProvider() {
        return {
            id: this.providerId,
            name: this.getProviderName(),
            icon: this.getProviderIcon(),
            color: this.getProviderColor(),
            scopes: this.getScopes(),
            authUrl: this.getAuthUrl(),
            tokenUrl: this.getTokenUrl(),
            userInfoUrl: this.getUserInfoUrl(),
            clientId: this.config.clientId,
            redirectUri: this.config.redirectUri
        };
    }
    /**
     * Generate authorization URL
     */
    generateAuthUrl(state, returnTo) {
        const params = new URLSearchParams(Object.assign({ client_id: this.config.clientId, redirect_uri: this.config.redirectUri, response_type: 'code', scope: this.getScopes().join(' '), state: state }, this.getCustomParams()));
        if (returnTo) {
            params.set('return_to', returnTo);
        }
        return `${this.getAuthUrl()}?${params.toString()}`;
    }
    /**
     * Exchange authorization code for access token
     */
    exchangeCodeForToken(code, state) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const response = yield fetch(this.getTokenUrl(), {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'Accept': 'application/json'
                    },
                    body: new URLSearchParams({
                        client_id: this.config.clientId,
                        client_secret: this.config.clientSecret || '',
                        code: code,
                        grant_type: 'authorization_code',
                        redirect_uri: this.config.redirectUri
                    })
                });
                if (!response.ok) {
                    throw new Error(`Token exchange failed: ${response.statusText}`);
                }
                const data = yield response.json();
                return {
                    accessToken: data.access_token,
                    refreshToken: data.refresh_token,
                    expiresIn: data.expires_in
                };
            }
            catch (error) {
                throw new SSOErrorClass({
                    code: 'TOKEN_EXCHANGE_FAILED',
                    message: 'Failed to exchange authorization code for access token',
                    provider: this.providerId,
                    details: error
                });
            }
        });
    }
    /**
     * Get user information from provider
     */
    getUserInfo(accessToken) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const response = yield fetch(this.getUserInfoUrl(), {
                    headers: {
                        'Authorization': `Bearer ${accessToken}`,
                        'Accept': 'application/json'
                    }
                });
                if (!response.ok) {
                    throw new Error(`Failed to get user info: ${response.statusText}`);
                }
                const data = yield response.json();
                return this.parseUserInfo(data, accessToken);
            }
            catch (error) {
                throw new SSOErrorClass({
                    code: 'USER_INFO_FAILED',
                    message: 'Failed to get user information',
                    provider: this.providerId,
                    details: error
                });
            }
        });
    }
    /**
     * Refresh access token
     */
    refreshToken(refreshToken) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const response = yield fetch(this.getTokenUrl(), {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'Accept': 'application/json'
                    },
                    body: new URLSearchParams({
                        client_id: this.config.clientId,
                        client_secret: this.config.clientSecret || '',
                        refresh_token: refreshToken,
                        grant_type: 'refresh_token'
                    })
                });
                if (!response.ok) {
                    throw new Error(`Token refresh failed: ${response.statusText}`);
                }
                const data = yield response.json();
                return {
                    accessToken: data.access_token,
                    expiresIn: data.expires_in
                };
            }
            catch (error) {
                throw new SSOErrorClass({
                    code: 'TOKEN_REFRESH_FAILED',
                    message: 'Failed to refresh access token',
                    provider: this.providerId,
                    details: error
                });
            }
        });
    }
}
exports.BaseSSOProvider = BaseSSOProvider;
/**
 * SSO Error class
 */
class SSOErrorClass extends Error {
    constructor(error) {
        super(error.message);
        this.name = 'SSOError';
        this.code = error.code;
        this.provider = error.provider;
        this.details = error.details;
    }
}
exports.SSOErrorClass = SSOErrorClass;
