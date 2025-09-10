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
exports.createRedisStore = createRedisStore;
/**
 * Redis session store
 */
function createRedisStore(config) {
    const { host, port, password, db = 0, keyPrefix = "sessionize:", ttl = 7 * 24 * 60 * 60 // 7 days
     } = config;
    // This would typically use a Redis client like ioredis
    // For now, we'll create a mock implementation
    const redisClient = {
        get: (key) => __awaiter(this, void 0, void 0, function* () {
            // Mock implementation - replace with actual Redis client
            console.warn("Redis store not implemented - using mock");
            return null;
        }),
        set: (key, value, ttlSeconds) => __awaiter(this, void 0, void 0, function* () {
            // Mock implementation - replace with actual Redis client
            console.warn("Redis store not implemented - using mock");
        }),
        del: (key) => __awaiter(this, void 0, void 0, function* () {
            // Mock implementation - replace with actual Redis client
            console.warn("Redis store not implemented - using mock");
        })
    };
    return {
        get: () => {
            try {
                const key = `${keyPrefix}account`;
                const data = redisClient.get(key);
                // Mock implementation - in real usage, this would be async
                const mockData = data;
                return mockData ? JSON.parse(mockData) : null;
            }
            catch (error) {
                console.error("Failed to get session from Redis:", error);
                return null;
            }
        },
        set: (account) => {
            try {
                const key = `${keyPrefix}account`;
                const serialized = JSON.stringify(account);
                redisClient.set(key, serialized, ttl);
            }
            catch (error) {
                console.error("Failed to save session to Redis:", error);
            }
        },
        remove: () => {
            try {
                const key = `${keyPrefix}account`;
                redisClient.del(key);
            }
            catch (error) {
                console.error("Failed to remove session from Redis:", error);
            }
        }
    };
}
