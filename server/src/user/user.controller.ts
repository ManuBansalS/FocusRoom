import { Controller, Get, Post, Patch, Delete } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) {}
    
    @Get()
    async getAllUsers(){
          return await this.userService.findAllUsers()
    }

    @Get('/:email')
    async getUserByEmail(email: string){
        return await this.userService.findUserByEmail(email)
    }

    @Post('/create-user')
    async createNewUser(createUserDto: CreateUserDto){
        return await this.userService.createUser(createUserDto)
    }

    @Patch('/:update-email')
    async updateUserEmail(email: string, newEamil: string){
        return await this.userService.updateUserEmail(email, newEamil)
    }

    @Patch('/:update-pass')
    async updateUserPassword(email: string, oldPass: string, newPass: string){
        return await this.userService.updateUserPassword(email, oldPass, newPass)
    }

    @Delete('/:delete-user')
    async deleteUser(email: string){
        return await this.userService.deleteUser(email)
    }
}
