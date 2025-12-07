import { CreateCategoryDto, UpdateCategoryDto } from '../dto';
import { Category } from '../entities/category.entity';
import { CategoryRepository } from '@models/index';
export declare class CategoryFactoryService {
    private readonly categoryRepository;
    constructor(categoryRepository: CategoryRepository);
    createCategory(createCategoryDto: CreateCategoryDto, userId: any): Category;
    updateCategory(id: string, updateCategoryDto: UpdateCategoryDto, userId: any): Promise<Category>;
}
