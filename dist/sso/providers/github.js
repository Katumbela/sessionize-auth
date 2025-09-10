"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GitHubSSOProvider = void 0;
const base_1 = require("./base");
/**
 * GitHub OAuth 2.0 Provider
 */
class GitHubSSOProvider extends base_1.BaseSSOProvider {
    getProviderName() {
        return 'GitHub';
    }
    getProviderIcon() {
        return 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png';
    }
    getProviderColor() {
        return '#333333';
    }
    getScopes() {
        return this.config.scopes || [
            'user:email',
            'read:user'
        ];
    }
    getAuthUrl() {
        return 'https://github.com/login/oauth/authorize';
    }
    getTokenUrl() {
        return 'https://github.com/login/oauth/access_token';
    }
    getUserInfoUrl() {
        return 'https://api.github.com/user';
    }
    parseUserInfo(data, accessToken) {
        return {
            id: data.id.toString(),
            email: data.email,
            name: data.name || data.login,
            avatar: data.avatar_url,
            provider: 'github',
            providerId: data.id.toString(),
            accessToken: accessToken
        };
    }
    getCustomParams() {
        return Object.assign({ allow_signup: 'true' }, this.config.customParams);
    }
}
exports.GitHubSSOProvider = GitHubSSOProvider;
