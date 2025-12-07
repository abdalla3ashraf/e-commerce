import { SetMetadata } from '@nestjs/common';

export const ROLES = 'ROLES';
export const Roles = (roles: string[]) => {
  if (!roles || !roles.length) SetMetadata(ROLES, []);
  return SetMetadata(ROLES, roles);
};
