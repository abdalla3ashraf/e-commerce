import { Module } from '@nestjs/common';
import { CategoryService } from './category.service';
import { CategoryController } from './category.controller';
import { AuthGuard } from '@common/index';
import { CategoryFactoryService } from './factory';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { CategoryRepository, Category, categorySchema } from '@models/index';
import { MongooseModule } from '@nestjs/mongoose';
import { UserMongoModule } from '@shared/index';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Category.name, schema: categorySchema }]),
    UserMongoModule,
  ],
  controllers: [CategoryController],
  providers: [
    CategoryService,
    CategoryFactoryService,
    ConfigService,
    CategoryRepository,
    AuthGuard,
  ],

  exports: [CategoryService, CategoryFactoryService, CategoryRepository],
})
export class CategoryModule {}
