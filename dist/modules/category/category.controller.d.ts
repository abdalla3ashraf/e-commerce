import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { CategoryFactoryService } from './factory';
export declare class CategoryController {
    private readonly categoryService;
    private readonly categoryFactoryService;
    constructor(categoryService: CategoryService, categoryFactoryService: CategoryFactoryService);
    create(createCategoryDto: CreateCategoryDto, user: any): Promise<{
        message: string;
        data: (import("mongoose").Document<unknown, {}, import("@models/index").Category, {}, {}> & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        }) | (import("mongoose").Document<unknown, {}, import("@models/index").Category, {}, {}> & {
            _id?: unknown;
        } & Required<{
            _id: unknown;
        }> & {
            __v: number;
        });
    }>;
    findAll(query: any): Promise<{
        message: string;
        data: {
            total: number;
            categories: (import("mongoose").Document<unknown, {}, import("@models/index").Category, {}, {}> & import("@models/index").Category & Required<{
                _id: import("mongoose").Types.ObjectId;
            }> & {
                __v: number;
            })[];
        };
    }>;
    findOne(id: string): Promise<{
        message: string;
        data: import("mongoose").Document<unknown, {}, import("@models/index").Category, {}, {}> & import("@models/index").Category & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        };
    }>;
    update(id: string, updateCategoryDto: UpdateCategoryDto, user: any): Promise<{
        message: string;
        data: (import("mongoose").Document<unknown, {}, import("@models/index").Category, {}, {}> & import("@models/index").Category & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        }) | null;
    }>;
    remove(id: string): Promise<{
        message: string;
        data: (import("mongoose").Document<unknown, {}, import("@models/index").Category, {}, {}> & import("@models/index").Category & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        }) | null;
    }>;
}
