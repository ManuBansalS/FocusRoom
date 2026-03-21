import { Controller, UnauthorizedException, UseGuards } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService,
    ){}

    @Post('/register')
    async registerUser(@Body() registerDto: RegisterDto){
        return await this.authService.register(registerDto);
    }
    
    @Post('/login')
    async login(@Body() loginDto:LoginDto){
        return await this.authService.validateUser(
            loginDto.email,
            loginDto.password,
    );
    }
}
