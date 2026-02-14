import { Injectable, OnModuleInit } from '@nestjs/common';
import 'dotenv/config';
import { drizzle, NodePgDatabase } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from '../db/schema'; // Ensure this path is correct

/**
 * A service to manage the Drizzle ORM database connection.
 * This service is registered as a provider in AppModule, making it available
 * for dependency injection throughout the application.
 */
@Injectable()
export class DrizzleService implements OnModuleInit {
    // The database connection instance, which will be initialized on module start.
    public db: NodePgDatabase<typeof schema>;

    async onModuleInit() {
        try {
            // Use the connection string from environment variables
            const pool = new Pool({
                connectionString: process.env.DATABASE_URL,
                ssl:
                    process.env.NODE_ENV === 'production'
                        ? { rejectUnauthorized: false }
                        : false,
            });

            // Initialize Drizzle ORM with the connection pool and schema
            this.db = drizzle(pool, { schema, logger: false });
            console.log('✅ Drizzle ORM connected successfully.');
        } catch (error) {
            console.error('❌ Error connecting to Drizzle ORM:', error);
            throw error;
        }
    }
}
