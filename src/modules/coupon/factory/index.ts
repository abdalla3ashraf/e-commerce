import { MESSAGE } from "@common/constants";
import { Admin, CouponRepository, Seller } from "@models/index";
import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateCouponDto, UpdateCouponDto } from "../dto";
import { Coupon } from "../entities/coupon.entity";

@Injectable()
export class CouponFactoryService {
    constructor(
        private readonly couponRepository: CouponRepository,
    ){}
    
    create( createCouponDto:CreateCouponDto, user:Admin|Seller){
        const coupon = new Coupon()

        coupon.code = createCouponDto.code
        coupon.discountAmount = createCouponDto.discountAmount
        coupon.discountType = createCouponDto.discountType
        coupon.startDate = createCouponDto.startDate
        coupon.endDate = createCouponDto.endDate
        coupon.isActive = createCouponDto.isActive
        coupon.createdBy = user._id
        coupon.updatedBy = user._id

        return coupon
    }

    async update(id:string, updateCouponDto:UpdateCouponDto, user:Admin|Seller){
        const couponExist = await this.couponRepository.getOne({ _id: id });
        if(!couponExist){
            throw new NotFoundException(MESSAGE.coupon.notFound);
        }
        const coupon = new Coupon()

        coupon.code = updateCouponDto.code ?? couponExist.code
        coupon.discountAmount = updateCouponDto.discountAmount ?? couponExist.discountAmount
        coupon.discountType = updateCouponDto.discountType ?? couponExist.discountType
        coupon.startDate = updateCouponDto.startDate ?? couponExist.startDate
        coupon.endDate = updateCouponDto.endDate ?? couponExist.endDate
        coupon.isActive = updateCouponDto.isActive ?? couponExist.isActive
        coupon.createdBy = couponExist.createdBy
        coupon.updatedBy = user._id

        return coupon
    }
}
