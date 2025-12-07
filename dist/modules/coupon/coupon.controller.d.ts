import { Admin, Seller } from '@models/index';
import { CouponService } from './coupon.service';
import { CreateCouponDto } from './dto/create-coupon.dto';
import { UpdateCouponDto } from './dto/update-coupon.dto';
import { CouponFactoryService } from './factory';
export declare class CouponController {
    private readonly couponService;
    private readonly couponFactoryService;
    constructor(couponService: CouponService, couponFactoryService: CouponFactoryService);
    create(createCouponDto: CreateCouponDto, user: Admin | Seller): Promise<{
        message: string;
        data: (import("mongoose").Document<unknown, {}, import("@models/index").Coupon, {}, {}> & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        }) | (import("mongoose").Document<unknown, {}, import("@models/index").Coupon, {}, {}> & {
            _id?: unknown;
        } & Required<{
            _id: unknown;
        }> & {
            __v: number;
        });
    }>;
    findAll(query: any, user: Admin | Seller): Promise<{
        message: string;
        data: {
            total: number;
            coupons: (import("mongoose").Document<unknown, {}, import("@models/index").Coupon, {}, {}> & import("@models/index").Coupon & Required<{
                _id: import("mongoose").Types.ObjectId;
            }> & {
                __v: number;
            })[];
        };
    }>;
    findOne(id: string): Promise<{
        message: string;
        data: import("mongoose").Document<unknown, {}, import("@models/index").Coupon, {}, {}> & import("@models/index").Coupon & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        };
    }>;
    update(id: string, updateCouponDto: UpdateCouponDto, user: Admin | Seller): Promise<{
        message: string;
        data: (import("mongoose").Document<unknown, {}, import("@models/index").Coupon, {}, {}> & import("@models/index").Coupon & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        }) | null;
    }>;
    remove(id: string): Promise<{
        message: string;
        data: (import("mongoose").Document<unknown, {}, import("@models/index").Coupon, {}, {}> & import("@models/index").Coupon & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        }) | null;
    }>;
}
