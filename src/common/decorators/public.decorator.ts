import { SetMetadata } from '@nestjs/common';

export const PUBLIC = 'PUBLIC';
export const Public = () => {
  console.log('Public decorator called');
  return SetMetadata(PUBLIC, true);
};
