"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.withAuth = withAuth;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const useAuth_1 = require("./useAuth");
const sessionManager_1 = require("../../core/sessionManager");
/**
 * Higher-order component for authentication
 */
function withAuth(options = {}) {
    const { redirectPath = "/login", fallback: FallbackComponent } = options;
    return function (WrappedComponent) {
        const AuthenticatedComponent = (props) => {
            const { account, isAuthenticated } = (0, useAuth_1.useAuth)();
            (0, react_1.useEffect)(() => {
                if (!isAuthenticated) {
                    // Save current path for return-to functionality
                    const currentPath = window.location.pathname + window.location.search;
                    sessionManager_1.ReturnToManager.saveReturnTo(currentPath);
                    // Redirect to login
                    window.location.href = redirectPath;
                }
            }, [isAuthenticated]);
            if (!isAuthenticated) {
                return FallbackComponent ? (0, jsx_runtime_1.jsx)(FallbackComponent, {}) : null;
            }
            return (0, jsx_runtime_1.jsx)(WrappedComponent, Object.assign({}, props));
        };
        AuthenticatedComponent.displayName = `withAuth(${WrappedComponent.displayName || WrappedComponent.name})`;
        return AuthenticatedComponent;
    };
}
