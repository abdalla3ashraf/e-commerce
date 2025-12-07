import { Types } from 'mongoose';
export declare class Customer {
    readonly _id: Types.ObjectId;
    userName: string;
    email: string;
    password?: string;
    otp: string;
    otpExpiry: Date;
    isVerified: boolean;
}
