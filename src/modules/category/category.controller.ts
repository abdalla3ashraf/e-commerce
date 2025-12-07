import { Auth, Public, User } from '@common/index';
import { Admin } from '@models/index';
import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Query } from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { CategoryFactoryService } from './factory';

@Controller('category')
@Auth([Admin.name])
export class CategoryController {
  constructor(
    private readonly categoryService: CategoryService,
    private readonly categoryFactoryService: CategoryFactoryService,
  ) {}

  @Post()
  async create(@Body() createCategoryDto: CreateCategoryDto, @User() user: any) {
    console.log({ user });
    const categoryEntity = this.categoryFactoryService.createCategory(createCategoryDto, user._id);
    const createdCategory = await this.categoryService.create(categoryEntity);
    return {
      message: 'Category created successfully',
      data: createdCategory,
    };
  }

  @Public()
  @Get()
  async findAll(@Query() query: any) {
    const categories = await this.categoryService.findAll(query);
    return {
      message: 'Categories found successfully',
      data: categories,
    };
  }

  @Public()
  @Get(':id')
  async findOne(@Param('id') id: string) {
    const category = await this.categoryService.findOne(id);
    return {
      message: 'Category found successfully',
      data: category,
    };
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateCategoryDto: UpdateCategoryDto,
    @User() user: any,
  ) {
    const categoryEntity = await this.categoryFactoryService.updateCategory(
      id,
      updateCategoryDto,
      user._id,
    );
    const updatedCategory = await this.categoryService.update(id, categoryEntity);
    return {
      message: 'Category updated successfully',
      data: updatedCategory,
    };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const deletedCategory = await this.categoryService.remove(id);
    return {
      message: 'Category deleted successfully',
      data: deletedCategory,
    };
  }
}
