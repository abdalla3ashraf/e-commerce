import { Types } from 'mongoose';
import { Provider } from '@common/enums';
export declare class Seller {
    readonly _id: Types.ObjectId;
    userName: string;
    email: string;
    password?: string;
    otp: string;
    otpExpiry: Date;
    isVerified: boolean;
    provider: Provider;
    phoneNumber: string;
}
export declare const sellerSchema: import("mongoose").Schema<Seller, import("mongoose").Model<Seller, any, any, any, import("mongoose").Document<unknown, any, Seller, any, {}> & Seller & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Seller, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<Seller>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<Seller> & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}>;
