import { RegisterDto } from '../dto/register.dto';
import { Customer } from '../entities/auth.entity';
import { generateOtp } from '@common/index';
import * as bcrypt from 'bcrypt';
import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthFactoryService {
  async createCustomer(registerDto: RegisterDto) {
    const customer = new Customer();

    customer.userName = registerDto.userName;
    customer.email = registerDto.email;
    customer.password = registerDto.password
      ? await bcrypt.hash(registerDto.password, 10)
      : undefined;
    customer.otp = generateOtp().toString();
    customer.otpExpiry = new Date(Date.now() + 60 * 60 * 1000);
    customer.isVerified = false;

    return customer;
  }
}
