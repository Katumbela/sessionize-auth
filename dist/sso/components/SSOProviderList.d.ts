import React from 'react';
import { SSOProvider } from '../types';
interface SSOProviderListProps {
    providers: SSOProvider[];
    onProviderLogin: (providerId: string) => void;
    isLoading?: boolean;
    disabled?: boolean;
    className?: string;
    style?: React.CSSProperties;
    showLabels?: boolean;
    layout?: 'vertical' | 'horizontal' | 'grid';
}
/**
 * SSO Provider List Component
 */
export declare const SSOProviderList: React.FC<SSOProviderListProps>;
export {};
//# sourceMappingURL=SSOProviderList.d.ts.map