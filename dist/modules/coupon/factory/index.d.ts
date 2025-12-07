import { Admin, CouponRepository, Seller } from "@models/index";
import { CreateCouponDto, UpdateCouponDto } from "../dto";
import { Coupon } from "../entities/coupon.entity";
export declare class CouponFactoryService {
    private readonly couponRepository;
    constructor(couponRepository: CouponRepository);
    create(createCouponDto: CreateCouponDto, user: Admin | Seller): Coupon;
    update(id: string, updateCouponDto: UpdateCouponDto, user: Admin | Seller): Promise<Coupon>;
}
