import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { GraphqlModule } from './graphql/graphql.module';
import { ContactsModule } from './contacts/contacts.module';

@Module({
    imports: [
        ConfigModule.forRoot({
			isGlobal: true,
			envFilePath: ['.env', 'config.json'],
		}),
        GraphqlModule,
        ContactsModule
    ],
})
export class AppModule { }
