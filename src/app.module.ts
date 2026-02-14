import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { GraphqlModule } from './graphql/graphql.module';
import { ContactsModule } from './contacts/contacts.module';
import { ClientsModule } from './clients/clients.module';
import { DrizzleModule } from './drizzle/drizzle.module';

@Module({
    imports: [
        ConfigModule.forRoot({
			isGlobal: true,
			envFilePath: ['.env', 'config.json'],
		}),
        DrizzleModule,
        GraphqlModule,
        ContactsModule,
        ClientsModule
    ],
})
export class AppModule { }
