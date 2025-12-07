import { BrandRepository, CategoryRepository, ProductRepository } from '@models/index';
import { Injectable, NotFoundException } from '@nestjs/common';
import { ObjectId } from 'mongodb';
import slugify from 'slugify';
import { CreateProductDto, UpdateProductDto } from '../dto/index';
import { Product } from '../entities/product.entity';
import { MESSAGE } from '@common/constants';
import { CategoryService } from '@modules/category/category.service';
import { BrandService } from '@modules/brand/brand.service';

@Injectable()
export class ProductFactoryService {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly categoryService: CategoryService,
    private readonly brandService: BrandService,
  ) {}

  async create(createProductDto: CreateProductDto, user: any) {
    
    await this.categoryService.findOne(createProductDto.categoryId);
    await this.brandService.findOne(createProductDto.brandId);

    const product = new Product();

    product.name = createProductDto.name;
    product.slug = slugify(createProductDto.name);
    product.description = createProductDto.description;

    product.brandId = new ObjectId(createProductDto.brandId);
    product.categoryId = new ObjectId(createProductDto.categoryId);
    product.createdBy = user._id;
    product.updatedBy = user._id;

    product.price = createProductDto.price;
    product.discountAmount = createProductDto.discountAmount;
    product.discountType = createProductDto.discountType;
    product.stock = createProductDto.stock;
    product.sold = 0;

    product.colors = createProductDto.colors;
    product.sizes = createProductDto.sizes;

    return product;
  }

  async update(id: string, updateProductDto: UpdateProductDto, user: any) {
    const productExist = await this.productRepository.getOne({ _id: new ObjectId(id) });
    if (!productExist) throw new NotFoundException(MESSAGE.product.notFound);

    const product = new Product();
    const name = updateProductDto.name || productExist.name;
    product.name = name;
    product.slug = slugify(name);
    product.description = updateProductDto.description || productExist.description;

    product.brandId = new ObjectId(updateProductDto.brandId || productExist.brandId);
    product.categoryId = new ObjectId(updateProductDto.categoryId || productExist.categoryId);
    product.createdBy = productExist.createdBy;
    product.updatedBy = user._id;

    product.price = updateProductDto.price || productExist.price;
    product.discountAmount = updateProductDto.discountAmount || productExist.discountAmount;
    product.discountType = updateProductDto.discountType || productExist.discountType;
    product.stock = updateProductDto.stock || productExist.stock;
    product.sold = productExist.sold;

    product.colors = [...productExist.colors, ...(updateProductDto.colors || [])];
    product.sizes = [...productExist.sizes, ...(updateProductDto.sizes || [])];

    return product;
  }
}
