import { relations } from 'drizzle-orm';
import { pgTable, uuid, primaryKey } from 'drizzle-orm/pg-core';
import { clients } from './clients';
import { contacts } from './contacts';

export const contactsToClients = pgTable('contacts_to_clients', {
    contactId: uuid('contact_id')
        .notNull()
        .references(() => contacts.id, { onDelete: 'cascade' }),
    clientId: uuid('client_id')
        .notNull()
        .references(() => clients.id, { onDelete: 'cascade' }),
}, (t) => ({
    pk: primaryKey({ columns: [t.contactId, t.clientId] }),
}));

export const clientsRelations = relations(clients, ({ many }) => ({
    contactLinks: many(contactsToClients),
}));

export const contactsRelations = relations(contacts, ({ many }) => ({
    clientLinks: many(contactsToClients),
}));

export const contactsToClientsRelations = relations(contactsToClients, ({ one }) => ({
    client: one(clients, {
        fields: [contactsToClients.clientId],
        references: [clients.id],
    }),
    contact: one(contacts, {
        fields: [contactsToClients.contactId],
        references: [contacts.id],
    }),
}));