import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './dto/create-user.dto';
import { Model } from 'mongoose';
import { UserEntities } from './entities/user.entities';

/*
createUser()
findUserByEmail()
findUserById()
findAllUsers()
updateUser()
deleteUser()
*/
@Injectable()
export class UserService {

    constructor(private readonly userModel: Model<UserEntities>){}

    async createUser(createUserDto: CreateUserDto): Promise<UserEntities>{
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

    async findByEmail(userEmail:string): Promise<UserEntities | null>{
        const user = await this.userModel.findOne({email: userEmail});
        if (!user)
            throw new UnauthorizedException("Invalid User Credentials...");
        return user;
    }
}
