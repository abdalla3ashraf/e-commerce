import { MESSAGE } from '@common/constants';
import { ObjectId } from 'mongoose';
import { CouponRepository } from '@models/index';
import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Coupon } from './entities/coupon.entity';
import { Admin, Seller } from '@models/index';

@Injectable()
export class CouponService {

  constructor(
    private readonly couponRepository: CouponRepository,
  ){}

  async create( coupon: Coupon) {
    const couponEntity = await this.couponRepository.getOne({ code: coupon.code });
    if(couponEntity){
      throw new ConflictException(MESSAGE.coupon.alredyExist);
    }
    
    return this.couponRepository.create(coupon);
  }

  async findAll( query: any, user: Admin | Seller ) {

    const coupons = await this.couponRepository.getMany({ $or:[{createdBy:user._id},{updatedBy:user._id}]},{},{ limit: query.limit, skip: query.limit * (query.page - 1), sort: query.sort });
    const total = await this.couponRepository.countDocuments({ $or:[{createdBy:user._id},{updatedBy:user._id}] });

    if( total === 0 ){
      throw new NotFoundException(MESSAGE.coupon.notFound);
    }

    return {total,coupons};
  }

  async findOne(id: string|ObjectId) {
    const couponExist = await this.couponRepository.getOne({ _id: id });
    if(!couponExist){
      throw new NotFoundException(MESSAGE.coupon.notFound);
    }
    return couponExist;
  }

  async update(id: string|ObjectId, coupon: Coupon) {
    const couponExist = await this.couponRepository.getOne({ code:coupon.code, _id:{$ne:id} });
    if(couponExist){
      throw new ConflictException(MESSAGE.coupon.alredyExist);
    }
    return this.couponRepository.findOneAndUpdate({ _id: id }, coupon, {new: true});
  }

  async remove(id: string|ObjectId) {
    const couponExist = await this.couponRepository.getOne({ _id: id });
    if(!couponExist){
      throw new NotFoundException(MESSAGE.coupon.notFound);
    }
    return this.couponRepository.findOneAndDelete({ _id: id });
  }
}
