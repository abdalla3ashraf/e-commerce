import { Injectable, BadRequestException, ConflictException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { Category } from './entities/category.entity';
import { CategoryRepository } from '@models/index';
import { Types } from 'mongoose';
import { MESSAGE } from '@common/constants';

@Injectable()
export class CategoryService {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async create(category: Category) {
    const categoryExist = await this.categoryRepository.getOne({ slug: category.slug });
    if (categoryExist) throw new ConflictException(MESSAGE.category.alredyExist);

    const createdCategory = await this.categoryRepository.create(category);
    return createdCategory;
  }

  async findAll(query: any) {
    const categories = await this.categoryRepository.getMany(
      {},
      {},
      { limit: query.limit, skip: (query.page - 1) * query.limit },
    );
    const total = await this.categoryRepository.countDocuments({});
    if (total === 0) throw new BadRequestException(MESSAGE.category.notFound);

    return {
      total,
      categories,
    };
  }

  async findOne(id: string | Types.ObjectId) {
    const categoryExist = await this.categoryRepository.getOne(
      { _id: id },
      {},
      {
        populate: [
          { path: 'createdBy', select: 'userName email' },
          { path: 'updatedBy', select: 'userName email' },
        ],
      },
    );
    if (!categoryExist) throw new BadRequestException(MESSAGE.category.notFound);
    return categoryExist;
  }

  async update(id: string, category: Category) {
    const categoryExist = await this.categoryRepository.getOne({
      slug: category.slug,
      _id: { $ne: id },
    });
    if (categoryExist) throw new ConflictException(MESSAGE.category.alredyExist);

    return await this.categoryRepository.findOneAndUpdate({ _id: id }, category, { new: true });
  }

  async remove(id: string) {
    const categoryExist = await this.categoryRepository.getOne({ _id: id });
    if (!categoryExist) throw new BadRequestException(MESSAGE.category.notFound);

    return await this.categoryRepository.findOneAndDelete({ _id: id }, { new: true });
  }
}
