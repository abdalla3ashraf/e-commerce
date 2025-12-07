import { Auth, Public, User } from '@common/decorators';
import { Admin, Seller } from '@models/index';
import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductFactoryService } from './factory';
import { ProductService } from './product.service';

@Controller('product')
@Auth([Admin.name, Seller.name])
export class ProductController {
  constructor(
    private readonly productService: ProductService,
    private readonly productFactoryService: ProductFactoryService,
  ) {}

  @Post()
  async create(@Body() createProductDto: CreateProductDto, @User() user: Admin | Seller) {
    const product = await this.productFactoryService.create(createProductDto, user);
    const createdProduct = await this.productService.create(product, user);
    return {
      message: 'Product created successfully',
      data: createdProduct,
    };
  }

  @Get()
  @Public()
  async findAll(@Query() query: any) {
    const products = await this.productService.findAll(query);
    return {
      message: 'Products found successfully',
      data: products,
    };
  }

  @Public()
  @Get(':id')
  async findOne(@Param('id') id: string) {
    const product = await this.productService.findOne(id);
    return {
      message: 'Product found successfully',
      data: product,
    };
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
    @User() user: Admin | Seller,
  ) {
    const product = await this.productFactoryService.update(id, updateProductDto, user);
    const updatedProduct = await this.productService.update(id, product, user);
    return {
      message: 'Product updated successfully',
      data: updatedProduct,
    };
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @User() user: Admin | Seller) {
    const deletedProduct = await this.productService.remove(id, user);
    return {
      message: 'Product deleted successfully',
      data: deletedProduct,
    };
  }
}
