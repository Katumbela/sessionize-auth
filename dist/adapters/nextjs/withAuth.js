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
exports.withAuth = withAuth;
const jsx_runtime_1 = require("react/jsx-runtime");
const router_1 = require("next/router");
const react_1 = require("react");
const sessionStore_1 = require("../../core/sessionStore");
/**
 * Higher-order component for Next.js authentication
 */
function withAuth(options = {}) {
    const { redirectPath = "/login", getServerSideProps: originalGetServerSideProps } = options;
    return function (WrappedComponent) {
        const AuthenticatedComponent = (props) => {
            const router = (0, router_1.useRouter)();
            (0, react_1.useEffect)(() => {
                // Client-side auth check
                const store = (0, sessionStore_1.createSessionStore)(options);
                const account = store.get();
                if (!account) {
                    // Save current path for return-to
                    const returnTo = router.asPath;
                    router.push(`${redirectPath}?returnTo=${encodeURIComponent(returnTo)}`);
                }
            }, [router]);
            return (0, jsx_runtime_1.jsx)(WrappedComponent, Object.assign({}, props));
        };
        AuthenticatedComponent.displayName = `withAuth(${WrappedComponent.displayName || WrappedComponent.name})`;
        // Add getServerSideProps for server-side auth check
        AuthenticatedComponent.getServerSideProps = (context) => __awaiter(this, void 0, void 0, function* () {
            const store = (0, sessionStore_1.createSessionStore)(options);
            const account = store.get();
            if (!account) {
                const returnTo = context.resolvedUrl;
                return {
                    redirect: {
                        destination: `${redirectPath}?returnTo=${encodeURIComponent(returnTo)}`,
                        permanent: false,
                    },
                };
            }
            // Call original getServerSideProps if provided
            if (originalGetServerSideProps) {
                return originalGetServerSideProps(context);
            }
            return { props: {} };
        });
        return AuthenticatedComponent;
    };
}
