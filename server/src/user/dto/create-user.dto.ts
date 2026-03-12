import { IsEmail, IsNotEmpty, IsString, IsStrongPassword, MinLength } from "class-validator";

export class CreateUserDto{
    @IsString()
    @IsNotEmpty()
    username: string;

    @IsEmail()
    @IsNotEmpty()
    email:string;

    @IsStrongPassword()
    @MinLength(6)
    @IsNotEmpty()
    @IsString()
    password: string;
}