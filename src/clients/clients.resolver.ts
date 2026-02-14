import { Resolver, Query, Mutation, Args, ResolveField, Parent, Int } from '@nestjs/graphql';
import { ClientsService } from './clients.service';
import { Client } from './entities/client.entity';
import { CreateClientInput } from './dto/create-client.input';

@Resolver(() => Client)
export class ClientsResolver {
    constructor(private readonly clientsService: ClientsService) { }

    @Query(() => [Client], { name: 'clients' })
    async getClients(): Promise<Client[]> {
        return this.clientsService.findAll();
    }

    @Mutation(() => Client)
    async createClient(@Args('input') input: CreateClientInput): Promise<Client> {
        return this.clientsService.create(input);
    }

    // Resolves the "No. of linked contacts" column for the client table
    @ResolveField('linkedContactsCount', () => Int)
    getLinkedContactsCount(@Parent() client: any) {
        // client.contactLinks is the array from the junction table fetched via Drizzle 'with'
        return client.contactLinks?.length || 0;
    }
}