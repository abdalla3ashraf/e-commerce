import { Controller, Get, Post, Body, Put, Param, Delete, Query } from '@nestjs/common';
import { BrandService } from './brand.service';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';
import { BrandFactoryService } from './factory';
import { Auth, User } from '@common/decorators';
import { Admin } from '@models/index';

@Controller('brand')
@Auth([Admin.name])
export class BrandController {
  constructor(
    private readonly brandService: BrandService,
    private readonly brandFactoryService: BrandFactoryService,
  ) {}

  @Post()
  async create(@Body() createBrandDto: CreateBrandDto, @User() user: any) {
    const brand = this.brandFactoryService.create(createBrandDto, user);
    const createBrand = await this.brandService.create(brand);
    return {
      message: 'Brand created successfully',
      data: createBrand,
    };
  }

  @Get()
  async findAll(@Query() query: any) {
    const brands = await this.brandService.findAll(query);
    return {
      message: 'Brands found successfully',
      data: brands,
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const brand = await this.brandService.findOne(id);
    return {
      message: 'Brand found successfully',
      data: brand,
    };
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() updateBrandDto: UpdateBrandDto, @User() user: any) {
    const brand = await this.brandFactoryService.update(updateBrandDto, id, user._id);
    const updateBrand = await this.brandService.update(id, brand);
    return {
      message: 'Brand updated successfully',
      data: updateBrand,
    };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const deleteBrand = await this.brandService.remove(id);
    return {
      message: 'Brand removed successfully',
      data: deleteBrand,
    };
  }
}
