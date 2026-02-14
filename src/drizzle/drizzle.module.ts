import { Module, Global } from '@nestjs/common';
import { DrizzleService } from './drizzle.service';

/**
 * A dedicated module for Drizzle ORM.
 * We use @Global() to make the DrizzleService available throughout the application
 * without having to import the DrizzleModule in every single module.
 */
@Global()
@Module({
    providers: [DrizzleService],
    exports: [DrizzleService], // Export the service so other modules can use it
})
export class DrizzleModule { }
