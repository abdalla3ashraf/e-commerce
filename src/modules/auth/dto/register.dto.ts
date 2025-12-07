import { IsDate, IsEmail, IsNotEmpty, IsString, ValidateIf } from 'class-validator';
import { Transform } from 'class-transformer';
import { Provider } from '@common/enums';

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  userName: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ValidateIf((user) => user.provider === Provider.LOCAL || !user.provider)
  @IsString()
  password?: string;

  // @Transform(({ value }) => new Date(value))
  // @IsDate() @IsNotEmpty()
  // dob: Date;
}
