import { Controller, Get, Post, Patch, Delete, Param, Body } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UserService } from './user.service';
import { UserEntities } from './entities/user.entities';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) {}
    
    @Get()
    async getAllUsers(): Promise<UserEntities[]>{
          return await this.userService.findAllUsers()
    }

    @Get('/:userName')
    async getUserByUsername(
        @Param('userName') userName: string
    ): Promise<UserEntities | null>{
        return await this.userService.findUserByUsername(userName)
    }

    @Post()
    async createNewUser(
        @Body()createUserDto: CreateUserDto
    ): Promise<UserEntities | null>{
        return await this.userService.createUser(createUserDto)
    }

    @Patch('/:username/update-email')
    async updateUserEmail(
        @Param('username')username: string,
        @Body('email') email: string, 
        @Body('newEmail') newEmail: string
    ): Promise<UserEntities | null>{
        return await this.userService.updateUserEmail(username, email, newEmail)
    }

    @Patch('/:username/update-username')
    async updateUserName(
        @Param('username') username: string,
        @Body('oldUsername')oldUsername: string, 
        @Body('newUsername') newUserName: string
    ): Promise<UserEntities | null>{
        return await this.userService.updateUsername(oldUsername, newUserName)
    }

    @Patch('/:username/update-pass')
    async updateUserPassword(
        @Param('username') username: string, 
        @Body('oldPass') oldPass: string,
        @Body('newPass') newPass: string
    ): Promise<UserEntities | null>{
        return await this.userService.updateUserPassword(username, oldPass, newPass)
    }

    @Delete('/:username')
    async deleteUser(
        @Param('username') username: string
    ): Promise<void>{
        return await this.userService.deleteUser(username)
    }
}
