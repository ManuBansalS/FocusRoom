import { IsDate, IsEmail, IsNotEmpty, IsString, IsStrongPassword, MinLength } from "class-validator";
import { Types } from "mongoose";

export class UserEntities {

    _id: Types.ObjectId;

    @IsString()
    @IsNotEmpty()
    username: string;

    @IsEmail()
    @IsNotEmpty()
    email:string;

    @IsStrongPassword()
    @IsString()
    @MinLength(6)
    @IsNotEmpty()
    password:string;

    @IsDate()
    @IsNotEmpty()
    createdAt: Date;

    @IsDate()
    @IsNotEmpty()
    updatedAt: Date;

    @IsString()
    phoneNumber: string;

    @IsString()
    bio?: string;

    @IsString()
    access_token?: string;

}