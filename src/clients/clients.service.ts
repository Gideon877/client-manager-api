import { Injectable, ConflictException } from '@nestjs/common';
import { DrizzleService } from 'src/drizzle/drizzle.service';
import { clients } from 'src/db/schema';
import { eq } from 'drizzle-orm';
import { CreateClientInput } from './dto/create-client.input';

@Injectable()
export class ClientsService {
    constructor(private readonly drizzleService: DrizzleService) { }

    private get db() {
        return this.drizzleService.db;
    }

    async findAll(): Promise<any[]> {
        return await this.db.query.clients.findMany({
            // Requirement: Sort alphabetically by Name
            orderBy: (clients, { asc }) => [asc(clients.name)],
            with: {
                contactLinks: true, // Needed for the count resolver
            },
        });
    }

    async create(input: CreateClientInput): Promise<any> {
        // Safety check for unique client code
        const existing = await this.db.query.clients.findFirst({
            where: eq(clients.code, input.code),
        });

        if (existing) {
            throw new ConflictException(`Client code ${input.code} is already assigned to ${existing.name}`);
        }

        const [newClient] = await this.db
            .insert(clients)
            .values(input)
            .returning();

        return newClient;
    }
}