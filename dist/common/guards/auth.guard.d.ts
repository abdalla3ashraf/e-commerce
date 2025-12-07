import { CanActivate, ExecutionContext } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UserRepository } from '@models/index';
import { Reflector } from '@nestjs/core';
export declare class AuthGuard implements CanActivate {
    private readonly configService;
    private readonly jwtService;
    private readonly userRepository;
    private readonly reflector;
    constructor(configService: ConfigService, jwtService: JwtService, userRepository: UserRepository, reflector: Reflector);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
