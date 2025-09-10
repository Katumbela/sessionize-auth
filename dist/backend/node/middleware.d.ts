import { Request, Response, NextFunction } from "express";
import { BackendConfig } from "./types";
/**
 * Express middleware for session validation
 */
export declare function createAuthMiddleware(config?: BackendConfig): (req: Request, res: Response, next: NextFunction) => any;
/**
 * Middleware to require authentication
 */
export declare function requireAuth(req: Request, res: Response, next: NextFunction): any;
//# sourceMappingURL=middleware.d.ts.map