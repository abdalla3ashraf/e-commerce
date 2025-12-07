import { BrandService } from './brand.service';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';
import { BrandFactoryService } from './factory';
export declare class BrandController {
    private readonly brandService;
    private readonly brandFactoryService;
    constructor(brandService: BrandService, brandFactoryService: BrandFactoryService);
    create(createBrandDto: CreateBrandDto, user: any): Promise<{
        message: string;
        data: (import("mongoose").Document<unknown, {}, import("@models/index").Brand, {}, {}> & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        }) | (import("mongoose").Document<unknown, {}, import("@models/index").Brand, {}, {}> & {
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
            categories: (import("mongoose").Document<unknown, {}, import("@models/index").Brand, {}, {}> & import("@models/index").Brand & Required<{
                _id: import("mongoose").Types.ObjectId;
            }> & {
                __v: number;
            })[];
        };
    }>;
    findOne(id: string): Promise<{
        message: string;
        data: import("mongoose").Document<unknown, {}, import("@models/index").Brand, {}, {}> & import("@models/index").Brand & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        };
    }>;
    update(id: string, updateBrandDto: UpdateBrandDto, user: any): Promise<{
        message: string;
        data: (import("mongoose").Document<unknown, {}, import("@models/index").Brand, {}, {}> & import("@models/index").Brand & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        }) | null;
    }>;
    remove(id: string): Promise<{
        message: string;
        data: (import("mongoose").Document<unknown, {}, import("@models/index").Brand, {}, {}> & import("@models/index").Brand & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        }) | null;
    }>;
}
