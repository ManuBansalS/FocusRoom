import { SchemaFactory,Schema,  Prop } from "@nestjs/mongoose";
import { IsDate, IsEmail, IsNotEmpty, IsString, IsStrongPassword, MinLength } from "class-validator";
import { Document, Types } from "mongoose";

@Schema({timestamps: true})
export class UserEntities extends Document {

    @Prop({required : true, unique: true})
    @IsString()
    @IsNotEmpty()
    userName: string;

    @Prop()
    @IsString()
    firstName?: string;
    
    @Prop()
    @IsString()
    lastName?: string;

    @Prop({required : true, unique: true})
    @IsEmail()
    @IsNotEmpty()
    email:string;

    @Prop({required : true})
    @IsStrongPassword({
        minLength : 6,
        minUppercase : 1,
        minLowercase : 1,
        minNumbers : 1,
        minSymbols : 1,
    })
    @IsString()
    @IsNotEmpty()
    password:string;

    @IsDate()
    createdAt: Date;

    @IsDate()
    updatedAt: Date;

    @Prop()
    @IsString()
    phoneNumber?: string;

    @Prop()
    @IsString()
    bio?: string;

    @Prop()
    @IsString()
    access_token?: string;

}

export const UserSchema = SchemaFactory.createForClass(UserEntities);
