"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MicrosoftSSOProvider = void 0;
const base_1 = require("./base");
/**
 * Microsoft OAuth 2.0 Provider
 */
class MicrosoftSSOProvider extends base_1.BaseSSOProvider {
    getProviderName() {
        return 'Microsoft';
    }
    getProviderIcon() {
        return 'https://img.icons8.com/color/48/000000/microsoft.png';
    }
    getProviderColor() {
        return '#00BCF2';
    }
    getScopes() {
        return this.config.scopes || [
            'openid',
            'email',
            'profile',
            'User.Read'
        ];
    }
    getAuthUrl() {
        return 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize';
    }
    getTokenUrl() {
        return 'https://login.microsoftonline.com/common/oauth2/v2.0/token';
    }
    getUserInfoUrl() {
        return 'https://graph.microsoft.com/v1.0/me';
    }
    parseUserInfo(data, accessToken) {
        return {
            id: data.id,
            email: data.mail || data.userPrincipalName,
            name: data.displayName,
            avatar: data.photo ? `https://graph.microsoft.com/v1.0/me/photo/$value` : undefined,
            provider: 'microsoft',
            providerId: data.id,
            accessToken: accessToken
        };
    }
    getCustomParams() {
        return Object.assign({ response_mode: 'query' }, this.config.customParams);
    }
}
exports.MicrosoftSSOProvider = MicrosoftSSOProvider;
