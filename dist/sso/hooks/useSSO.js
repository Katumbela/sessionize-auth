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
exports.useSSO = useSSO;
const react_1 = require("react");
/**
 * Hook for SSO functionality
 */
function useSSO(ssoManager) {
    const [providers, setProviders] = (0, react_1.useState)([]);
    const [isLoading, setIsLoading] = (0, react_1.useState)(false);
    const [error, setError] = (0, react_1.useState)(null);
    (0, react_1.useEffect)(() => {
        setProviders(ssoManager.getProviders());
    }, [ssoManager]);
    /**
     * Initiate SSO login with a provider
     */
    const loginWithProvider = (0, react_1.useCallback)((providerId_1, returnTo_1, ...args_1) => __awaiter(this, [providerId_1, returnTo_1, ...args_1], void 0, function* (providerId, returnTo, popupMode = false) {
        setIsLoading(true);
        setError(null);
        try {
            const authUrl = ssoManager.generateAuthUrl(providerId, returnTo);
            if (popupMode) {
                return new Promise((resolve) => {
                    const popup = window.open(authUrl, 'sso-login', `width=500,height=600,scrollbars=yes,resizable=yes`);
                    if (!popup) {
                        setError('Failed to open popup window');
                        setIsLoading(false);
                        resolve({
                            success: false,
                            error: 'Failed to open popup window',
                            provider: providerId
                        });
                        return;
                    }
                    // Listen for popup close
                    const checkClosed = setInterval(() => {
                        if (popup.closed) {
                            clearInterval(checkClosed);
                            setIsLoading(false);
                            resolve({
                                success: false,
                                error: 'Popup closed by user',
                                provider: providerId
                            });
                        }
                    }, 1000);
                    // Listen for messages from popup
                    const messageHandler = (event) => {
                        if (event.origin !== window.location.origin)
                            return;
                        if (event.data.type === 'SSO_SUCCESS') {
                            clearInterval(checkClosed);
                            popup.close();
                            window.removeEventListener('message', messageHandler);
                            setIsLoading(false);
                            resolve(event.data.result);
                        }
                        else if (event.data.type === 'SSO_ERROR') {
                            clearInterval(checkClosed);
                            popup.close();
                            window.removeEventListener('message', messageHandler);
                            setIsLoading(false);
                            resolve(event.data.result);
                        }
                    };
                    window.addEventListener('message', messageHandler);
                });
            }
            else {
                // Redirect mode
                window.location.href = authUrl;
                return {
                    success: true,
                    provider: providerId
                };
            }
        }
        catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
            setError(errorMessage);
            setIsLoading(false);
            return {
                success: false,
                error: errorMessage,
                provider: providerId
            };
        }
    }), [ssoManager]);
    /**
     * Handle OAuth callback
     */
    const handleCallback = (0, react_1.useCallback)((providerId, code, state) => __awaiter(this, void 0, void 0, function* () {
        setIsLoading(true);
        setError(null);
        try {
            const result = yield ssoManager.handleCallback(providerId, code, state);
            setIsLoading(false);
            return result;
        }
        catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
            setError(errorMessage);
            setIsLoading(false);
            return {
                success: false,
                error: errorMessage,
                provider: providerId
            };
        }
    }), [ssoManager]);
    /**
     * Refresh access token
     */
    const refreshToken = (0, react_1.useCallback)((providerId, refreshToken) => __awaiter(this, void 0, void 0, function* () {
        setIsLoading(true);
        setError(null);
        try {
            const result = yield ssoManager.refreshToken(providerId, refreshToken);
            setIsLoading(false);
            return result;
        }
        catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
            setError(errorMessage);
            setIsLoading(false);
            throw err;
        }
    }), [ssoManager]);
    /**
     * Get user info
     */
    const getUserInfo = (0, react_1.useCallback)((providerId, accessToken) => __awaiter(this, void 0, void 0, function* () {
        setIsLoading(true);
        setError(null);
        try {
            const result = yield ssoManager.getUserInfo(providerId, accessToken);
            setIsLoading(false);
            return result;
        }
        catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
            setError(errorMessage);
            setIsLoading(false);
            throw err;
        }
    }), [ssoManager]);
    /**
     * Clear error
     */
    const clearError = (0, react_1.useCallback)(() => {
        setError(null);
    }, []);
    return {
        providers,
        isLoading,
        error,
        loginWithProvider,
        handleCallback,
        refreshToken,
        getUserInfo,
        clearError
    };
}
