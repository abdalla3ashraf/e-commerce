import { Module } from '@nestjs/common';
import { BrandService } from './brand.service';
import { BrandController } from './brand.controller';
import { BrandRepository, Brand, brandSchema } from '@models/index';
import { MongooseModule } from '@nestjs/mongoose';
import { BrandFactoryService } from './factory';
import { UserMongoModule } from '@shared/index';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Brand.name, schema: brandSchema }]),
    UserMongoModule,
  ],
  controllers: [BrandController],
  providers: [BrandService, BrandFactoryService, BrandRepository],

  exports: [BrandService, BrandFactoryService, BrandRepository],
})
export class BrandModule {}
