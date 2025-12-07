import { Injectable, NotFoundException } from '@nestjs/common';
import slugify from 'slugify';
import { CreateCategoryDto, UpdateCategoryDto } from '../dto';
import { Category } from '../entities/category.entity';
import { CategoryRepository } from '@models/index';
import { NotFoundError } from 'rxjs';

@Injectable()
export class CategoryFactoryService {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  createCategory(createCategoryDto: CreateCategoryDto, userId: any) {
    const category = new Category();

    category.name = createCategoryDto.name;
    category.slug = slugify(createCategoryDto.name, {
      lower: true,
      strict: true,
      replacement: '_',
    });
    category.createdBy = userId;
    category.updatedBy = userId;
    category.logo = createCategoryDto.logo;

    return category;
  }

  async updateCategory(id: string, updateCategoryDto: UpdateCategoryDto, userId: any) {
    const oldCategory = await this.categoryRepository.getOne({ _id: id });
    if (!oldCategory) throw new NotFoundException('Category not found');

    const category = new Category();

    let name = updateCategoryDto.name || oldCategory.name;
    category.name = name;
    category.slug = slugify(name, {
      lower: true,
      strict: true,
      replacement: '_',
    });
    category.logo = updateCategoryDto.logo || oldCategory.logo;
    category.updatedBy = userId;

    return category;
  }
}
