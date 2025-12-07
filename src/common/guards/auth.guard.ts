import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UserRepository } from '@models/index';
import { PUBLIC } from '@common/decorators';
import { Reflector } from '@nestjs/core';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService,
    private readonly userRepository: UserRepository,
    private readonly reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride(PUBLIC, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) return true;

    const request = context.switchToHttp().getRequest();
    const { authorization } = request.headers;

    if (!authorization) {
      throw new UnauthorizedException('No authorization header found');
    }

    let data;
    try {
      data = this.jwtService.verify<{
        _id: string;
        role: string;
        email: string;
      }>(authorization, { secret: this.configService.get('jwt').SECRET });
    } catch (error) {
      throw new UnauthorizedException('Invalid token');
    }

    if (!data) {
      throw new UnauthorizedException('Invalid token');
    }

    const customerExist = await this.userRepository.getOne({ _id: data._id });

    if (!customerExist) {
      throw new UnauthorizedException('User not found');
    }

    const { password, otp, otpExpiry, ...customer } = JSON.parse(JSON.stringify(customerExist));

    request.user = customer;
    return true;
  }
}
