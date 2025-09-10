import React, { FC } from "react";
import { AuthConfig } from "../../core/types";
interface WithAuthOptions<T = any> extends AuthConfig<T> {
    redirectPath?: string;
    fallback?: React.ComponentType;
}
/**
 * Higher-order component for authentication
 */
export declare function withAuth<T = any>(options?: WithAuthOptions<T>): <P extends object>(WrappedComponent: FC<P>) => FC<P>;
export {};
//# sourceMappingURL=withAuth.d.ts.map