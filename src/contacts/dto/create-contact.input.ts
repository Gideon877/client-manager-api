import { InputType, Field } from '@nestjs/graphql';
import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';

@InputType()
export class CreateContactInput {
    @Field()
    @IsNotEmpty()
    @IsString()
    firstName: string;

    @Field()
    @IsNotEmpty()
    @IsString()
    lastName: string;

    @Field()
    @IsEmail()
    email: string;

    @Field({ nullable: true })
    @IsOptional()
    @IsString()
    phone?: string;
}