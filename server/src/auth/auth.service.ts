import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { RegisterDto } from './dto/register.dto';
import { emit } from 'process';
import { access } from 'fs';

@Injectable()
export class AuthService {
    constructor(private readonly userService: UserService,
                private jwtService: JwtService
                ){}
    
    async register(registerDto: RegisterDto){
        const user = await this.userService.createUser(registerDto)

        const payload = {
            sub : user?.userName,
            email : user?.email
        }

        return{
            messags: "User Registered Successfully...",
            access_token : this.jwtService.sign(payload),
        };
    }
    
    async validateUser(userEmail:string, userPassword: string){
        const user = await this.userService.findUserByUsername(userEmail);
        
        if (!user)
            throw new UnauthorizedException("Invalid User Credentials...");

        const isPasswordValid = await bcrypt.compare(userPassword, user.password);
        if (!isPasswordValid)
            throw new UnauthorizedException("Invalid User Credentials..."); 
        
        const payload = {
            sub  : user.userName,
            email: user.email,
        }
        return {
            acess_token: this.jwtService.sign(payload),
        };
    };
}
