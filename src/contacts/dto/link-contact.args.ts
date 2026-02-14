import { ArgsType, Field } from '@nestjs/graphql';
import { IsUUID, IsString, Length } from 'class-validator';

@ArgsType()
export class LinkContactArgs {
    @Field()
    @IsUUID()
    contactId: string;

    @Field()
    @IsString()
    @Length(6, 6)
    clientCode: string;
}