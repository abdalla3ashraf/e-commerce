import { Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import { Provider } from '@common/enums';

@Schema({
  timestamps: true,
  discriminatorKey: 'role',
})
export class Admin {
  readonly _id: Types.ObjectId;
  name: string;
  email: string;
  password?: string;
  otp: string;
  otpExpiry: Date;
  isVerified: boolean;
  provider: Provider;
}

export const adminSchema = SchemaFactory.createForClass(Admin);
