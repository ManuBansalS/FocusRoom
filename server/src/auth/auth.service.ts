import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(private readonly userService: UserService,
                private jwtService: JwtService
                ){}
    
    async validateUser(userEmail:string, userPassword: string){
        const user = await this.userService.findUserByUsername(userEmail);
        
        if (!user)
            throw new UnauthorizedException("Invalid User Credentials...");

        const isPasswordValid = await bcrypt.compare(userPassword, user.password);
        if (!isPasswordValid)
            throw new UnauthorizedException("Invalid User Credentials..."); 
        
        const payload = {
            email: userEmail,
            sub  : user._id,
        }
        return {
            acess_token: this.jwtService.sign(payload),
        };
    };
}
