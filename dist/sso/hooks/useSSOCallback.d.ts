import { SSOManager } from '../SSOManager';
import { SSOAuthResult } from '../types';
/**
 * Hook for handling SSO callback
 */
export declare function useSSOCallback(ssoManager: SSOManager): {
    result: SSOAuthResult | null;
    isProcessing: boolean;
};
//# sourceMappingURL=useSSOCallback.d.ts.map