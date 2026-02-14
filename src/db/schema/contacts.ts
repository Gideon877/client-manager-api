import { pgTable, uuid, text, timestamp, varchar } from 'drizzle-orm/pg-core';

export const contacts = pgTable('contacts', {
    id: uuid("id").primaryKey().defaultRandom(),
    firstName: text('first_name').notNull(),
    lastName: text('last_name').notNull(),
    email: varchar('email', { length: 255 }).notNull().unique(),
    phone: varchar('phone', { length: 20 }),
    address: text('address'),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).$onUpdateFn(() => new Date()),
});