import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import { Provider } from '@common/enums';

@Schema({ timestamps: true, discriminatorKey: 'role' })
export class User {
  readonly _id: Types.ObjectId;
  @Prop({ type: String, required: true })
  userName: string;

  @Prop({ type: String, required: true, unique: true })
  email: string;

  @Prop({
    type: String,
    required: function () {
      return this.provider === Provider.LOCAL;
    },
  })
  password: string;

  @Prop(String)
  otp: string;

  @Prop(Date)
  otpExpiry: Date;

  @Prop({ type: Boolean, default: false })
  isVerified: boolean;

  @Prop({ type: String, required: true, enum: Provider, default: Provider.LOCAL })
  provider: Provider;
}

export const userSchema = SchemaFactory.createForClass(User);
