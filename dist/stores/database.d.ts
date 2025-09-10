import { SessionStore } from "../core/types";
interface DatabaseConfig {
    connectionString: string;
    tableName?: string;
    keyColumn?: string;
    dataColumn?: string;
    expiresColumn?: string;
}
/**
 * Database session store (generic implementation)
 */
export declare function createDatabaseStore<T>(config: DatabaseConfig): SessionStore<T>;
export {};
//# sourceMappingURL=database.d.ts.map