import { ConflictException, Injectable, UnauthorizedException, NotFoundException, Param, Body } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './dto/create-user.dto';
import { Model } from 'mongoose';
import { UserEntities } from './entities/user.entities';
import { InjectModel } from '@nestjs/mongoose';

/*
createUser() -
findUserByUsername() -
findUserById() - /
findAllUsers() -
updateUsername() -
updateUserEmail() -
updateUserPassword() -
deleteUser()
*/
@Injectable()
export class UserService {

    constructor(@InjectModel(UserEntities.name) private readonly userModel: Model<UserEntities>){}

    async createUser(createUserDto: CreateUserDto): Promise<UserEntities | null>{
        const isUnique = await this.userModel.findOne({userName: createUserDto.userName});
        if (isUnique)
            throw new ConflictException("User with this email already exists...");

        const hashPassword = await bcrypt.hash(createUserDto.password, 10);

        const user = await this.userModel.create({
            userName: createUserDto.userName,
            email: createUserDto.email,
            password: hashPassword
        });
        return user;
    }

    async findUserByUsername(username:string): Promise<UserEntities | null>{
        const user = await this.userModel.findOne({userName: username});
        if (!user)
            throw new UnauthorizedException("Invalid User Credentials...");
        return user;
    }

    async findAllUsers(): Promise<UserEntities[]>{
        const user = await this.userModel.find().exec()
        if(!user || user.length == 0)
            throw new NotFoundException("No Users Found...")
        return user;
    }

    async updateUsername(
        username: string,
        newUsername: string
    ): Promise<UserEntities | null>{
        const user = await this.findUserByUsername(username)
        if (!user)
            throw new UnauthorizedException("User with this Username do not exists...")
        const filter = {userName: username}
        const update = {$set : {userName: newUsername}}
        return await this.userModel.findOneAndUpdate(
            filter, 
            update, 
            {new: true, runValidators:true}).exec()
    }


    async updateUserEmail(
        username: string,
        initialEmail: string,
        newEmail: string
    ): Promise<UserEntities | null> {
        try {
            const user = await this.findUserByUsername(username)
            if(!user)
                throw new UnauthorizedException("Invalid User Credentials...")
            if (initialEmail === newEmail)
                throw new UnauthorizedException("Old and New Email cannot be same...")
            const filter = { userName: username };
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
        username: string,
        existingPassword: string,
        newPassword: string
    ): Promise<UserEntities | null> {
        try {
            const user = await this.findUserByUsername(username)
            if(!user)
                throw new UnauthorizedException("Invalid User Credentials...")
            const isExistingPasswordCorrect = await bcrypt.compare(existingPassword, user.password)
            if (!isExistingPasswordCorrect)
                throw new UnauthorizedException('Current password does not match...')
            if (existingPassword === newPassword)
                throw new UnauthorizedException("Old and New Password cannot be same...")
            const hashedNewPassword = bcrypt.hash(newPassword, 10)
            const filter = { userName: user.userName };
            const update = { $set: { existingPassword: hashedNewPassword } };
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

    async deleteUser(username: string): Promise<void>
    {
        const user = await this.findUserByUsername(username)
        if(!user)
            throw new NotFoundException(`User with Username: ${username} not found`)
        await this.userModel.deleteOne({userName: username})
    }

}
