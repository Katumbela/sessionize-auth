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
exports.useSSOCallback = useSSOCallback;
const react_1 = require("react");
const useSSO_1 = require("./useSSO");
/**
 * Hook for handling SSO callback
 */
function useSSOCallback(ssoManager) {
    const { handleCallback } = (0, useSSO_1.useSSO)(ssoManager);
    const [result, setResult] = (0, react_1.useState)(null);
    const [isProcessing, setIsProcessing] = (0, react_1.useState)(false);
    (0, react_1.useEffect)(() => {
        const processCallback = () => __awaiter(this, void 0, void 0, function* () {
            const urlParams = new URLSearchParams(window.location.search);
            const code = urlParams.get('code');
            const state = urlParams.get('state');
            const error = urlParams.get('error');
            const provider = urlParams.get('provider');
            if (error) {
                setResult({
                    success: false,
                    error: `OAuth error: ${error}`,
                    provider: provider || undefined
                });
                return;
            }
            if (!code || !state || !provider) {
                return;
            }
            setIsProcessing(true);
            try {
                const authResult = yield handleCallback(provider, code, state);
                setResult(authResult);
                // If this is in a popup, send result to parent window
                if (window.opener) {
                    if (authResult.success) {
                        window.opener.postMessage({
                            type: 'SSO_SUCCESS',
                            result: authResult
                        }, window.location.origin);
                    }
                    else {
                        window.opener.postMessage({
                            type: 'SSO_ERROR',
                            result: authResult
                        }, window.location.origin);
                    }
                    window.close();
                }
            }
            catch (err) {
                const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
                setResult({
                    success: false,
                    error: errorMessage,
                    provider: provider
                });
                if (window.opener) {
                    window.opener.postMessage({
                        type: 'SSO_ERROR',
                        result: {
                            success: false,
                            error: errorMessage,
                            provider: provider
                        }
                    }, window.location.origin);
                    window.close();
                }
            }
            finally {
                setIsProcessing(false);
            }
        });
        processCallback();
    }, [handleCallback]);
    return {
        result,
        isProcessing
    };
}
