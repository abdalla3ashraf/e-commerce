import { PUBLIC, ROLES } from '@common/decorators';
import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const isPublic = this.reflector.get(PUBLIC, context.getHandler());

    if (isPublic) return true;

    const request = context.switchToHttp().getRequest();
    const roles = this.reflector.getAllAndOverride(ROLES, [
      context.getClass(),
      context.getHandler(),
    ]);

    if (!roles.includes(request.user.role)) {
      throw new UnauthorizedException('you are not allowed');
    }
    return true;
  }
}
