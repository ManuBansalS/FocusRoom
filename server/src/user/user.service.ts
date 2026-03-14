import { ConflictException, Injectable, UnauthorizedException, NotFoundException, Param, Body } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './dto/create-user.dto';
import { Model } from 'mongoose';
import { UserEntities } from './entities/user.entities';
import { InjectModel } from '@nestjs/mongoose';

/*
createUser() -
findUserByEmail() -
findUserById() - /
findAllUsers() -
updateUserEmail() -
updateUserPassword() -
deleteUser()
*/
@Injectable()
export class UserService {

    constructor(@InjectModel(UserEntities.name) private readonly userModel: Model<UserEntities>){}

    async createUser(createUserDto: CreateUserDto): Promise<UserEntities | null>{
        const isUnique = await this.userModel.findOne({email: createUserDto.email});
        if (isUnique)
            throw new ConflictException("User with this email already exists...");

        const hashPassword = await bcrypt.hash(createUserDto.password, 10);

        const user = await this.userModel.create({
            name: createUserDto.username,
            email: createUserDto.email,
            password: hashPassword
        });
        return user;
    }

    async findUserByEmail(userEmail:string): Promise<UserEntities | null>{
        const user = await this.userModel.findOne({email: userEmail});
        if (!user)
            throw new UnauthorizedException("Invalid User Credentials...");
        return user;
    }

    async findAllUsers(): Promise<UserEntities[] | []>{
        const user = await this.userModel.find().exec()
        if(!user || user.length == 0)
            throw new NotFoundException("No Users Found...")
        return user;
    }

    async updateUserEmail(
        @Body('initialEmail') initialEmail: string,
        @Body('newEmail') newEmail: string
    ): Promise<UserEntities | null> {
        try {
            const filter = { email: initialEmail };
            const update = { $set: { email: newEmail } };
            return await this.userModel.findOneAndUpdate(filter, update, { 
                new: true, 
                runValidators: true 
            }).exec();
        } catch (error) {
            if (error.code === 11000) 
                throw new ConflictException('This new email is already registered to another account.');
            throw error;
        }
    }
    
    async updateUserPassword(
        @Body('Email') Email: string,
        @Body('existingPassword') existingPassword: string,
        @Body('newPassword') newPassword: string
    ): Promise<UserEntities | null> {
        try {
            const user = await this.findUserByEmail(Email)
            if(!user)
                throw new UnauthorizedException("Invalid User Credentials...")
            const isExistingPasswordCorrect = bcrypt.compare(existingPassword, user.password)
            if (!isExistingPasswordCorrect)
                throw new UnauthorizedException('Current password does not match...')
            if (existingPassword === newPassword)
                throw new UnauthorizedException("Old and New Password cannot be same...")
            const filter = { email: user.email };
            const update = { $set: { email: newPassword } };
            return await this.userModel.findOneAndUpdate(filter, update, { 
                new: true, 
                runValidators: true 
            }).exec();
        } catch (error) {
            if (error.code === 11000) 
                throw new ConflictException('This new email is already registered to another account.');
            throw error;
        }
    }

    async deleteUser(@Body('email') email: string): Promise<void>
    {
        const user = await this.findUserByEmail(email)
        if(!user)
            throw new NotFoundException(`User with Email ${email} not found`)
        await this.userModel.deleteOne({email: email})
    }

}
