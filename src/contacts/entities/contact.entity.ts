import { ObjectType, Field, ID, Int } from '@nestjs/graphql';
import { Client } from '../../clients/entities/client.entity';

@ObjectType()
export class Contact {
    @Field(() => ID)
    id: string;

    @Field()
    firstName: string;

    @Field()
    lastName: string;

    @Field()
    email: string;

    @Field({ nullable: true })
    phone?: string;

    // We resolve these fields specifically in the Resolver
    @Field(() => [Client], { defaultValue: [] })
    linkedClients: Client[];

    @Field(() => [Client], { defaultValue: [] })
    linkedClientsCount: number;
}