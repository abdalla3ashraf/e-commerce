import { ObjectId } from 'mongoose';
import { CouponRepository } from '@models/index';
import { Coupon } from './entities/coupon.entity';
import { Admin, Seller } from '@models/index';
export declare class CouponService {
    private readonly couponRepository;
    constructor(couponRepository: CouponRepository);
    create(coupon: Coupon): Promise<(import("mongoose").Document<unknown, {}, import("@models/index").Coupon, {}, {}> & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }) | (import("mongoose").Document<unknown, {}, import("@models/index").Coupon, {}, {}> & {
        _id?: unknown;
    } & Required<{
        _id: unknown;
    }> & {
        __v: number;
    })>;
    findAll(query: any, user: Admin | Seller): Promise<{
        total: number;
        coupons: (import("mongoose").Document<unknown, {}, import("@models/index").Coupon, {}, {}> & import("@models/index").Coupon & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
    }>;
    findOne(id: string | ObjectId): Promise<import("mongoose").Document<unknown, {}, import("@models/index").Coupon, {}, {}> & import("@models/index").Coupon & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    update(id: string | ObjectId, coupon: Coupon): Promise<(import("mongoose").Document<unknown, {}, import("@models/index").Coupon, {}, {}> & import("@models/index").Coupon & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null>;
    remove(id: string | ObjectId): Promise<(import("mongoose").Document<unknown, {}, import("@models/index").Coupon, {}, {}> & import("@models/index").Coupon & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | null>;
}
