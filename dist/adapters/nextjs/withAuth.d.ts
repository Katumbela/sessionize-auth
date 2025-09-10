import { GetServerSideProps } from "next";
import { AuthConfig } from "../../core/types";
interface WithAuthOptions<T = any> extends AuthConfig<T> {
    redirectPath?: string;
    getServerSideProps?: GetServerSideProps;
}
/**
 * Higher-order component for Next.js authentication
 */
export declare function withAuth<T = any>(options?: WithAuthOptions<T>): <P extends object>(WrappedComponent: React.ComponentType<P>) => import("react").FunctionComponent<P>;
export {};
//# sourceMappingURL=withAuth.d.ts.map