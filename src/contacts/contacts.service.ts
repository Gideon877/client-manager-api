import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { DrizzleService } from 'src/drizzle/drizzle.service';
import { clients, contacts, contactsToClients } from 'src/db/schema';
import { and, eq } from 'drizzle-orm';
import { Contact } from './entities/contact.entity';
import { CreateContactInput } from './dto/create-contact.input';
import { LinkContactArgs } from './dto/link-contact.args';

@Injectable()
export class ContactsService {
    constructor(private readonly drizzleService: DrizzleService) { }

    private get db() {
        return this.drizzleService.db;
    }

    async findAll(): Promise<any[]> {
        return await this.db.query.contacts.findMany({
            orderBy: (contacts, { asc }) => [asc(contacts.lastName), asc(contacts.firstName)],
            with: { clientLinks: { with: { client: true } } },
        });
    }

    async create(input: CreateContactInput): Promise<any> {
        // Check if contact already exists (safety check)
        const existing = await this.db.query.contacts.findFirst({
            where: eq(contacts.email, input.email),
        });

        if (existing) {
            throw new ConflictException(`Contact with email ${input.email} already exists`);
        }

        const [newContact] = await this.db
            .insert(contacts)
            .values(input)
            .returning();
        return newContact;
    }

    /**
   * Links a contact to a client via the junction table.
   */
    async linkToClient(args: LinkContactArgs): Promise<any> {
        const client = await this.db.query.clients.findFirst({
            where: eq(clients.code, args.clientCode),
        });
        if (!client) throw new NotFoundException('Client not found');

        await this.db.insert(contactsToClients).values({
            contactId: args.contactId,
            clientId: client.id,
        }).onConflictDoNothing();

        return this.findOne(args.contactId);
    }

    /**
     * Removes the link from the junction table.
     */
    async unlinkFromClient(contactId: string, clientCode: string): Promise<any> {
        const client = await this.db.query.clients.findFirst({
            where: eq(clients.code, clientCode),
        });

        if (!client) throw new NotFoundException('Client not found');

        await this.db
            .delete(contactsToClients)
            .where(
                and(
                    eq(contactsToClients.contactId, contactId),
                    eq(contactsToClients.clientId, client.id),
                ),
            );

        return this.findOne(contactId);
    }

    async findOne(id: string) {
        const contact = await this.db.query.contacts.findFirst({
            where: eq(contacts.id, id),
            with: {
                clientLinks: {
                    with: { client: true },
                },
            },
        });
        if (!contact) throw new NotFoundException('Contact not found');
        return contact;
    }
}
