import { Category } from './entities/category.entity';
import { CategoryRepository } from '@models/index';
import { Types } from 'mongoose';
export declare class CategoryService {
    private readonly categoryRepository;
    constructor(categoryRepository: CategoryRepository);
    create(category: Category): Promise<(import("mongoose").Document<unknown, {}, import("@models/index").Category, {}, {}> & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }) | (import("mongoose").Document<unknown, {}, import("@models/index").Category, {}, {}> & {
        _id?: unknown;
    } & Required<{
        _id: unknown;
    }> & {
        __v: number;
    })>;
    findAll(query: any): Promise<{
        total: number;
        categories: (import("mongoose").Document<unknown, {}, import("@models/index").Category, {}, {}> & import("@models/index").Category & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        })[];
    }>;
    findOne(id: string | Types.ObjectId): Promise<import("mongoose").Document<unknown, {}, import("@models/index").Category, {}, {}> & import("@models/index").Category & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }>;
    update(id: string, category: Category): Promise<(import("mongoose").Document<unknown, {}, import("@models/index").Category, {}, {}> & import("@models/index").Category & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }) | null>;
    remove(id: string): Promise<(import("mongoose").Document<unknown, {}, import("@models/index").Category, {}, {}> & import("@models/index").Category & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }) | null>;
}
