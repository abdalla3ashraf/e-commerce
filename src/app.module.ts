import devConfig from '@config/dev.config';
import { AuthModule, CustomerModule } from '@modules/index';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { UserMongoModule, CommonModule } from '@shared/index';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CategoryModule } from './modules/category/category.module';
import { BrandModule } from './modules/brand/brand.module';
import { ProductModule } from './modules/product/product.module';
import { CouponModule } from './modules/coupon/coupon.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [devConfig],
      isGlobal: true,
    }),

    MongooseModule.forRootAsync({
      inject: [ConfigService],

      useFactory: (configService: ConfigService) => ({
        uri: configService.get('db').url,
      }),
    }),

    CommonModule,

    UserMongoModule,

    AuthModule,

    CustomerModule,

    CategoryModule,

    BrandModule,

    ProductModule,

    CouponModule,
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
