"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoogleSSOProvider = void 0;
const base_1 = require("./base");
/**
 * Google OAuth 2.0 Provider
 */
class GoogleSSOProvider extends base_1.BaseSSOProvider {
    getProviderName() {
        return 'Google';
    }
    getProviderIcon() {
        return 'https://developers.google.com/identity/images/g-logo.png';
    }
    getProviderColor() {
        return '#4285F4';
    }
    getScopes() {
        return this.config.scopes || [
            'openid',
            'email',
            'profile'
        ];
    }
    getAuthUrl() {
        return 'https://accounts.google.com/o/oauth2/v2/auth';
    }
    getTokenUrl() {
        return 'https://oauth2.googleapis.com/token';
    }
    getUserInfoUrl() {
        return 'https://www.googleapis.com/oauth2/v2/userinfo';
    }
    parseUserInfo(data, accessToken) {
        return {
            id: data.id,
            email: data.email,
            name: data.name,
            avatar: data.picture,
            provider: 'google',
            providerId: data.id,
            accessToken: accessToken
        };
    }
    getCustomParams() {
        return Object.assign({ access_type: 'offline', prompt: 'consent' }, this.config.customParams);
    }
}
exports.GoogleSSOProvider = GoogleSSOProvider;
