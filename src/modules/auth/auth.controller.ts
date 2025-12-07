import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ConfirmEmailDto, LoginDto, RegisterDto, ResendOtpDto, ResetPasswordDto } from './dto';
import { AuthFactoryService } from './factory';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly authFactoryService: AuthFactoryService,
  ) {}

  @Post('register')
  async register(@Body() registerDto: RegisterDto) {
    const customer = await this.authFactoryService.createCustomer(registerDto);
    const createdCustomer = await this.authService.register(customer);
    return {
      message: 'Customer registered successfully',
      data: createdCustomer,
    };
  }

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    const token = await this.authService.login(loginDto);
    return {
      message: 'Customer logged in successfully',
      data: {
        accessToken: token,
      },
    };
  }

  @Post('confirm-email')
  async confirmEmail(@Body() confirmEmailDto: ConfirmEmailDto) {
    const customer = await this.authService.confirmEmail(confirmEmailDto);
    return {
      message: 'Customer confirmed successfully',
      data: customer,
    };
  }

  @Post('reset-password')
  async resetPassword(@Body() resetPasswordDto: ResetPasswordDto) {
    const customer = await this.authService.resetPassword(resetPasswordDto);
    return {
      message: 'Password reset successfully',
      data: customer,
    };
  }

  @Post('resend-otp')
  async resendOtp(@Body() resendOtpDto: ResendOtpDto) {
    const customer = await this.authService.resendOtp(resendOtpDto);
    return {
      message: 'OTP resended successfully',
      data: customer,
    };
  }

  @Post('google-login')
  async loginWithGoogle(@Body() emailDto) {
    const customer = await this.authService.loginWithGoogel(emailDto.email);
    return {
      message: 'Customer logged in successfully',
      data: {
        accessToken: customer,
      },
    };
  }
}
