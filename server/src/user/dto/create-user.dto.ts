import { IsEmail, IsNotEmpty, IsString, IsStrongPassword, MinLength } from "class-validator";

export class CreateUserDto{
    @IsString()
    @IsNotEmpty()
    userName: string;

    @IsEmail()
    @IsNotEmpty()
    email:string;

    @IsStrongPassword({
        minLength : 6,
        minUppercase : 1,
        minLowercase : 1,
        minNumbers : 1,
        minSymbols : 1,
    })
    @MinLength(6)
    @IsNotEmpty()
    @IsString()
    password: string;
}