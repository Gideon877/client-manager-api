import { Resolver, Query, Mutation, Args, ResolveField, Parent, Int } from '@nestjs/graphql';
import { ContactsService } from './contacts.service';
import { Contact } from './entities/contact.entity';
import { CreateContactInput } from './dto/create-contact.input';
import { LinkContactArgs } from './dto/link-contact.args';
import { Client } from 'src/clients/entities/client.entity';

@Resolver(() => Contact)
export class ContactsResolver {
    constructor(private readonly contactsService: ContactsService) { }

    @Query(() => [Contact])
    async contacts(): Promise<Contact[]> {
        return this.contactsService.findAll();
    }

    @Mutation(() => Contact)
    async createContact(@Args('input') input: CreateContactInput): Promise<Contact> {
        return this.contactsService.create(input);
    }

    @Mutation(() => Contact)
    async linkContactToClient(@Args() args: LinkContactArgs): Promise<Contact> {
        return this.contactsService.linkToClient(args);
    }

    @Mutation(() => Contact)
    async unlinkContactFromClient(@Args() args: LinkContactArgs): Promise<Contact> {
        return this.contactsService.unlinkFromClient(args.contactId, args.clientCode);
    }

    // Resolves the nested client data for the UI
    @ResolveField('linkedClients', () => [Client])
    getLinkedClients(@Parent() contact: any) {
        return contact.clientLinks?.map((link) => link.client) || [];
    }

    @ResolveField('linkedClientsCount', () => Int)
    getLinkedClientsCount(@Parent() contact: any) {
        return contact.clientLinks?.length || 0;
    }
}