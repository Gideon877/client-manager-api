import { ObjectType, Field, ID, Int } from '@nestjs/graphql';

@ObjectType()
export class Client {
    @Field(() => ID)
    id: string;

    @Field()
    name: string;

    @Field()
    code: string;

    @Field(() => Int)
    linkedContactsCount: number;
}