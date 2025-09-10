import { NextRequest } from "next/server";
import { AuthConfig } from "../../core/types";
interface MiddlewareOptions<T = any> extends AuthConfig<T> {
    protectedPaths?: string[];
    publicPaths?: string[];
    redirectPath?: string;
}
/**
 * Next.js middleware for authentication
 */
export declare function createAuthMiddleware<T = any>(options?: MiddlewareOptions<T>): (request: NextRequest) => any;
export {};
//# sourceMappingURL=middleware.d.ts.map