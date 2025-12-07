import { AuthFactoryService } from './factory';
import { Customer } from './entities/auth.entity';
import { CustomerRepository, UserRepository } from '@models/index';
import { ConfirmEmailDto, LoginDto, ResendOtpDto, ResetPasswordDto } from './dto';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { OAuth2Client } from 'google-auth-library';
export declare class AuthService {
    private readonly configService;
    private readonly authFactoryService;
    private readonly customerRepository;
    private readonly userRepository;
    private readonly jwtService;
    private readonly oAuth2Client;
    constructor(configService: ConfigService, authFactoryService: AuthFactoryService, customerRepository: CustomerRepository, userRepository: UserRepository, jwtService: JwtService, oAuth2Client: OAuth2Client);
    register(customer: Customer): Promise<any>;
    login(loginDto: LoginDto): Promise<string>;
    confirmEmail(confirmEmailDto: ConfirmEmailDto): Promise<any>;
    resetPassword(resetPasswordDto: ResetPasswordDto): Promise<any>;
    resendOtp(resendOtpDto: ResendOtpDto): Promise<any>;
    loginWithGoogel(idToken: string): Promise<string>;
}
