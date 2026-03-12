import { IsEmail,IsString, IsNotEmpty, IsStrongPassword, matches, MinLength, Matches, min, minLength } from "class-validator";
import { Match } from "src/common/decorators/match.decorator";

export class RegisterDto{

    @IsString()
    @IsNotEmpty()
    username:string;

    @IsEmail()
    @IsNotEmpty()
    email: string;

    @IsString()
    @IsStrongPassword({
        minLength : 6,
        minUppercase : 1,
        minLowercase : 1,
        minNumbers : 1,
        minSymbols : 1,
    })
    @IsNotEmpty()
    password: string;

    @IsString()
    @IsNotEmpty()
    @IsStrongPassword({
        minLength : 6,
        minUppercase : 1,
        minLowercase : 1,
        minNumbers : 1,
        minSymbols : 1,
    })
    @Match('password', {message: 'Passwords do not match'})
    confirmPassword: string;
}