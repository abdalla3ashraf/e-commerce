import {
  Injectable,
  ConflictException,
  NotFoundException,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { AuthFactoryService } from './factory';
import { Customer } from './entities/auth.entity';
import { CustomerRepository, UserRepository } from '@models/index';
import { sendMail, generateOtp, Provider } from '@common/index';
import { ConfirmEmailDto, LoginDto, ResendOtpDto, ResetPasswordDto } from './dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { OAuth2Client } from 'google-auth-library';

@Injectable()
export class AuthService {
  constructor(
    private readonly configService: ConfigService,
    private readonly authFactoryService: AuthFactoryService,
    private readonly customerRepository: CustomerRepository,
    private readonly userRepository: UserRepository,
    private readonly jwtService: JwtService,
    private readonly oAuth2Client: OAuth2Client,
  ) {}

  async register(customer: Customer) {
    const customerExist = await this.customerRepository.getOne({ email: customer.email });
    if (customerExist) throw new ConflictException('User already exists');

    const createdCustomer = await this.customerRepository.create(customer);
    //send email
    await sendMail({
      to: customer.email,
      subject: 'Verify your email',
      html: `<h1>Your Otp is ${customer.otp}</h1>`,
    });

    const { password, otp, otpExpiry, ...customerData } = JSON.parse(
      JSON.stringify(createdCustomer),
    );

    return customerData;
  }

  async login(loginDto: LoginDto) {
    const customer = await this.userRepository.getOne({ email: loginDto.email });

    const isPasswordMatch = await bcrypt.compare(loginDto.password, customer?.password || '');

    if (!customer || !isPasswordMatch) throw new UnauthorizedException('Invalid credentials');
    if (!customer.isVerified) throw new UnauthorizedException('not veryfied Acount');

    const token = await this.jwtService.signAsync(
      { _id: customer._id, role: Customer.name, email: customer.email },
      {
        secret: this.configService.get('jwt').SECRET,
        expiresIn: '1d',
      },
    );

    return token;
  }

  async confirmEmail(confirmEmailDto: ConfirmEmailDto) {
    //cheack if user exist
    const userExisr = await this.customerRepository.getOne({ email: confirmEmailDto.email });
    if (!userExisr) throw new NotFoundException('invalid account');

    if (!confirmEmailDto.otp || confirmEmailDto.otp !== userExisr.otp)
      throw new ConflictException('invalid OTP');

    if (new Date() > userExisr.otpExpiry) throw new ConflictException('otp expired');

    const confermedUserModel = this.customerRepository.findOneAndUpdate(
      { email: userExisr.email },
      {
        isVerified: true,
        $unset: { otp: 1, otpExpiry: 1 },
      },
      { new: true },
    );

    const { password, otp, otpExpiry, ...confermedUser } = JSON.parse(
      JSON.stringify(confermedUserModel),
    );

    return confermedUser;
  }

  async resetPassword(resetPasswordDto: ResetPasswordDto) {
             //cheack if user exist
    const userExisr = await this.customerRepository.getOne({ email: resetPasswordDto.email });
    if (!userExisr) throw new NotFoundException('invalid account');

    if (!resetPasswordDto.otp || resetPasswordDto.otp !== userExisr.otp)
      throw new ConflictException('invalid OTP');

    if (new Date() > userExisr.otpExpiry) throw new ConflictException('otp expired');

    const newPasswordHash = await bcrypt.hash(resetPasswordDto.newPassword, 10);
    const confermedUserModel = this.customerRepository.findOneAndUpdate(
      { email: userExisr.email },
      {
        password: newPasswordHash,
        $unset: { otp: 1, otpExpiry: 1 },
      },
      { new: true },
    );

    const { password, otp, otpExpiry, ...userData } = JSON.parse(
      JSON.stringify(confermedUserModel),
    );

    return userData;
  }

  async resendOtp(resendOtpDto: ResendOtpDto) {
    console.log({ email: resendOtpDto.email });
    //cheack if user exist
    const userExisr = await this.customerRepository.getOne({ email: resendOtpDto.email });
    if (!userExisr) throw new NotFoundException('invalid account');

              //generate new otp
    const customerOtp = generateOtp().toString();
    const customerOtpExpiry = Date.now();

    const confermedUserModel = await this.customerRepository.findOneAndUpdate(
      { email: userExisr.email },
      {
        otp: customerOtp,
        otpExpiry: customerOtpExpiry,
      },
      { new: true },
    );

    await sendMail({
      to: userExisr.email,
      subject: 'Verify your email',
      html: `<h1>Your Otp is ${customerOtp}</h1>`,
    });

    const { password, otp, otpExpiry, ...userData } = JSON.parse(
      JSON.stringify(confermedUserModel),
    );

    return userData;
  }

  async loginWithGoogel(idToken: string) {
    

    return 'token';
  }
}
