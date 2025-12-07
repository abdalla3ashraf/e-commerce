import { AbstractRepository } from '../abstract.repository';
import { Coupon } from './coupon.schema';
import { Model } from 'mongoose';
export declare class CouponRepository extends AbstractRepository<Coupon> {
    private readonly couponModel;
    constructor(couponModel: Model<Coupon>);
}
