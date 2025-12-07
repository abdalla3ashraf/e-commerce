import { Model } from 'mongoose';
import { AbstractRepository } from '../abstract.repository';
import { Category } from './category.schema';
export declare class CategoryRepository extends AbstractRepository<Category> {
    private readonly categoryModel;
    constructor(categoryModel: Model<Category>);
}
