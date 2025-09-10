import React from 'react';
import { SSOProvider } from '../types';
interface SSOButtonProps {
    provider: SSOProvider;
    onLogin: (providerId: string) => void;
    isLoading?: boolean;
    disabled?: boolean;
    className?: string;
    style?: React.CSSProperties;
}
/**
 * SSO Login Button Component
 */
export declare const SSOButton: React.FC<SSOButtonProps>;
export {};
//# sourceMappingURL=SSOButton.d.ts.map