import { Types } from 'mongoose';
import { Provider } from '@common/enums';
export declare class Admin {
    readonly _id: Types.ObjectId;
    name: string;
    email: string;
    password?: string;
    otp: string;
    otpExpiry: Date;
    isVerified: boolean;
    provider: Provider;
}
export declare const adminSchema: import("mongoose").Schema<Admin, import("mongoose").Model<Admin, any, any, any, import("mongoose").Document<unknown, any, Admin, any, {}> & Admin & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Admin, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<Admin>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<Admin> & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}>;
