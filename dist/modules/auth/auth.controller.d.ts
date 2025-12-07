import { AuthService } from './auth.service';
import { ConfirmEmailDto, LoginDto, RegisterDto, ResendOtpDto, ResetPasswordDto } from './dto';
import { AuthFactoryService } from './factory';
export declare class AuthController {
    private readonly authService;
    private readonly authFactoryService;
    constructor(authService: AuthService, authFactoryService: AuthFactoryService);
    register(registerDto: RegisterDto): Promise<{
        message: string;
        data: any;
    }>;
    login(loginDto: LoginDto): Promise<{
        message: string;
        data: {
            accessToken: string;
        };
    }>;
    confirmEmail(confirmEmailDto: ConfirmEmailDto): Promise<{
        message: string;
        data: any;
    }>;
    resetPassword(resetPasswordDto: ResetPasswordDto): Promise<{
        message: string;
        data: any;
    }>;
    resendOtp(resendOtpDto: ResendOtpDto): Promise<{
        message: string;
        data: any;
    }>;
    loginWithGoogle(emailDto: any): Promise<{
        message: string;
        data: {
            accessToken: string;
        };
    }>;
}
