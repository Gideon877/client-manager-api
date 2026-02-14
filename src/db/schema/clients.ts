import { pgTable, uuid, text, varchar, timestamp } from 'drizzle-orm/pg-core';

export const clients = pgTable('clients', {
    id: uuid('id').defaultRandom().primaryKey(),
    name: text('name').notNull(),
    code: varchar('code', { length: 10 }).notNull().unique(), // The generated TGM001 code
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).$onUpdateFn(() => new Date()),
});