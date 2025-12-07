import {
  Brand,
  Category,
  Product,
  ProductRepository,
  productSchema,
  brandSchema,
  categorySchema,
  CategoryRepository,
  BrandRepository,
} from '@models/index';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UserMongoModule } from '@shared/index';
import { ProductFactoryService } from './factory';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';
import { CategoryModule } from '@modules/category/category.module';
import { BrandModule } from '@modules/brand/brand.module';

@Module({
  imports: [
    UserMongoModule,
    MongooseModule.forFeature([
      { name: Product.name, schema: productSchema },
      { name: Category.name, schema: categorySchema },
      { name: Brand.name, schema: brandSchema },
    ]),
    CategoryModule,
    BrandModule,
  ],
  controllers: [ProductController],
  providers: [ProductService, ProductFactoryService, ProductRepository],

  exports: [ProductService, ProductFactoryService, ProductRepository],
})
export class ProductModule {}
