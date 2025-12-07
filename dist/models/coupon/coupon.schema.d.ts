import { DiscountType } from "@common/enums";
import { Types } from "mongoose";
export declare class Coupon {
    readonly _id: Types.ObjectId;
    code: string;
    discountAmount: number;
    discountType: DiscountType;
    startDate: Date;
    endDate: Date;
    isActive: boolean;
    createdBy: Types.ObjectId;
    updatedBy: Types.ObjectId;
}
export declare const CouponSchema: import("mongoose").Schema<Coupon, import("mongoose").Model<Coupon, any, any, any, import("mongoose").Document<unknown, any, Coupon, any, {}> & Coupon & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Coupon, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<Coupon>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<Coupon> & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}>;
