import React, { FC, useEffect } from "react";
import { useAuth } from "./useAuth";
import { AuthConfig } from "../../core/types";
import { ReturnToManager } from "../../core/sessionManager";

interface WithAuthOptions<T = any> extends AuthConfig<T> {
  redirectPath?: string;
  fallback?: React.ComponentType;
}

/**
 * Higher-order component for authentication
 */
export function withAuth<T = any>(
  options: WithAuthOptions<T> = {}
) {
  const {
    redirectPath = "/login",
    fallback: FallbackComponent
  } = options;

  return function <P extends object>(
    WrappedComponent: FC<P>
  ): FC<P> {
    const AuthenticatedComponent: FC<P> = (props) => {
      const { account, isAuthenticated } = useAuth<T>();

      useEffect(() => {
        if (!isAuthenticated) {
          // Save current path for return-to functionality
          const currentPath = window.location.pathname + window.location.search;
          ReturnToManager.saveReturnTo(currentPath);
          
          // Redirect to login
          window.location.href = redirectPath;
        }
      }, [isAuthenticated]);

      if (!isAuthenticated) {
        return FallbackComponent ? <FallbackComponent /> : null;
      }

      return <WrappedComponent {...props} />;
    };

    AuthenticatedComponent.displayName = `withAuth(${WrappedComponent.displayName || WrappedComponent.name})`;

    return AuthenticatedComponent;
  };
}
