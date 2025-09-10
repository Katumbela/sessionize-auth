"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createAuthMiddleware = createAuthMiddleware;
const server_1 = require("next/server");
/**
 * Next.js middleware for authentication
 */
function createAuthMiddleware(options = {}) {
    const { protectedPaths = ["/dashboard", "/profile", "/admin"], publicPaths = ["/login", "/register", "/"], redirectPath = "/login" } = options;
    return function middleware(request) {
        const { pathname } = request.nextUrl;
        // Skip middleware for public paths
        if (publicPaths.some(path => pathname.startsWith(path))) {
            return server_1.NextResponse.next();
        }
        // Check if path is protected
        const isProtected = protectedPaths.some(path => pathname.startsWith(path));
        if (isProtected) {
            // Get session from cookies
            const sessionCookie = request.cookies.get("account");
            if (!sessionCookie) {
                // Redirect to login with return-to
                const returnTo = pathname + request.nextUrl.search;
                const loginUrl = new URL(redirectPath, request.url);
                loginUrl.searchParams.set("returnTo", returnTo);
                return server_1.NextResponse.redirect(loginUrl);
            }
        }
        return server_1.NextResponse.next();
    };
}
