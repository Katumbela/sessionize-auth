import React from 'react';
import { SSOManager } from '../SSOManager';
interface SSOCallbackProps {
    ssoManager: SSOManager;
    onSuccess?: (result: any) => void;
    onError?: (error: string) => void;
    loadingComponent?: React.ReactNode;
    errorComponent?: (error: string) => React.ReactNode;
    successComponent?: (result: any) => React.ReactNode;
}
/**
 * SSO Callback Handler Component
 */
export declare const SSOCallback: React.FC<SSOCallbackProps>;
export {};
//# sourceMappingURL=SSOCallback.d.ts.map