import { CouponRepository, CouponSchema, Coupon } from '@models/index';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CouponController } from './coupon.controller';
import { CouponService } from './coupon.service';
import { CouponFactoryService } from './factory';
import { UserMongoModule } from '@shared/index';

@Module({
  imports: [
    UserMongoModule,
    MongooseModule.forFeature([{ name: Coupon.name, schema: CouponSchema }])
  ],
  controllers: [CouponController],
  providers: [
    CouponService,
    CouponRepository,
    CouponFactoryService,
  ],
  exports: [CouponService,CouponRepository,CouponFactoryService]
})
export class CouponModule {}
