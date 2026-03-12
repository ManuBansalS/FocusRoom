import { Controller, UnauthorizedException, UseGuards } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { Param, Get, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JWTAuthGuard } from './guards/jwt-auth.guard';
import { RegisterDto } from './dto/register.dto';
import { UserService } from 'src/user/user.service';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService,
        private readonly userService: UserService
    ){}

    @Post('/userRegister')
    async registerUser(@Body() registerDto: RegisterDto){
        const user = await this.userService.createUser(registerDto);
        if (!user)            
            throw new UnauthorizedException("User Registration Failed...");
        return user;
    }
    
    @Post('/userLogin')
    async login(@Body() loginDto:LoginDto){
        const [email, password] = [loginDto.email, loginDto.password];
        const user = await this.authService.validateUser(email, password);
        if (!user)
            throw new UnauthorizedException("Invalid Login Credentials...")
        return user;
    }
}
