import { SessionStore } from "../core/types";
interface RedisConfig {
    host: string;
    port: number;
    password?: string;
    db?: number;
    keyPrefix?: string;
    ttl?: number;
}
/**
 * Redis session store
 */
export declare function createRedisStore<T>(config: RedisConfig): SessionStore<T>;
export {};
//# sourceMappingURL=redis.d.ts.map