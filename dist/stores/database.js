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
exports.createDatabaseStore = createDatabaseStore;
/**
 * Database session store (generic implementation)
 */
function createDatabaseStore(config) {
    const { tableName = "sessions", keyColumn = "session_key", dataColumn = "session_data", expiresColumn = "expires_at" } = config;
    // This would typically use a database client like Prisma, TypeORM, etc.
    // For now, we'll create a mock implementation
    const dbClient = {
        query: (sql, params) => __awaiter(this, void 0, void 0, function* () {
            // Mock implementation - replace with actual database client
            console.warn("Database store not implemented - using mock");
            return { rows: [] };
        })
    };
    return {
        get: () => {
            try {
                const sql = `
          SELECT ${dataColumn} 
          FROM ${tableName} 
          WHERE ${keyColumn} = $1 
          AND (${expiresColumn} IS NULL OR ${expiresColumn} > NOW())
        `;
                const result = dbClient.query(sql, ["account"]);
                // Mock implementation - in real usage, this would be async
                if (!result) {
                    return null;
                }
                // For mock implementation, assume result has the expected structure
                const mockResult = result;
                if (!mockResult.rows || mockResult.rows.length === 0) {
                    return null;
                }
                return JSON.parse(mockResult.rows[0][dataColumn]);
            }
            catch (error) {
                console.error("Failed to get session from database:", error);
                return null;
            }
        },
        set: (account) => {
            try {
                const expiresAt = new Date();
                expiresAt.setDate(expiresAt.getDate() + 7); // 7 days from now
                const sql = `
          INSERT INTO ${tableName} (${keyColumn}, ${dataColumn}, ${expiresColumn})
          VALUES ($1, $2, $3)
          ON CONFLICT (${keyColumn})
          DO UPDATE SET 
            ${dataColumn} = EXCLUDED.${dataColumn},
            ${expiresColumn} = EXCLUDED.${expiresColumn}
        `;
                dbClient.query(sql, ["account", JSON.stringify(account), expiresAt]);
            }
            catch (error) {
                console.error("Failed to save session to database:", error);
            }
        },
        remove: () => {
            try {
                const sql = `DELETE FROM ${tableName} WHERE ${keyColumn} = $1`;
                dbClient.query(sql, ["account"]);
            }
            catch (error) {
                console.error("Failed to remove session from database:", error);
            }
        }
    };
}
