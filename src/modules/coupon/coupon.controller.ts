import { Auth, User } from '@common/decorators';
import { Admin, Seller } from '@models/index';
import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Query } from '@nestjs/common';
import { CouponService } from './coupon.service';
import { CreateCouponDto } from './dto/create-coupon.dto';
import { UpdateCouponDto } from './dto/update-coupon.dto';
import { CouponFactoryService } from './factory';

@Controller('coupon')
@Auth([Admin.name, Seller.name])
export class CouponController {
  constructor(
    private readonly couponService: CouponService, 
    private readonly couponFactoryService: CouponFactoryService
  ) {}

  @Post()
  async create(@Body() createCouponDto: CreateCouponDto, @User() user: Admin | Seller) {
    const coupon = this.couponFactoryService.create(createCouponDto, user);
    const createdCoupon = await this.couponService.create(coupon);
    return {
      message: 'Coupon created successfully',
      data: createdCoupon,
    }
  }

  @Get()
  async findAll(@Query() query: any, @User() user: Admin | Seller) {
    const result = await this.couponService.findAll(query, user);
    return {
      message: 'Coupons found successfully',
      data: result,
    }
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const coupon = await this.couponService.findOne(id);
    return {
      message: 'Coupon found successfully',
      data: coupon,
    }
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() updateCouponDto: UpdateCouponDto, @User() user: Admin | Seller) {
    const coupon = await this.couponFactoryService.update(id, updateCouponDto, user);
    const updatedCoupon = await this.couponService.update(id, coupon);
    return {
      message: 'Coupon updated successfully',
      data: updatedCoupon,
    }
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const coupon = await this.couponService.remove(id);
    return {
      message: 'Coupon deleted successfully',
      data: coupon,
    }
  }
}
