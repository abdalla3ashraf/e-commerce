import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import { Provider } from '@common/enums';

@Schema({
  timestamps: true,
  discriminatorKey: 'role',
})
export class Seller {
  readonly _id: Types.ObjectId;
  userName: string;
  email: string;
  password?: string;
  otp: string;
  otpExpiry: Date;
  isVerified: boolean;
  provider: Provider;

  @Prop(String)
  phoneNumber: string;
}

export const sellerSchema = SchemaFactory.createForClass(Seller);
