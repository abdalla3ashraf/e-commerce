import { Brand } from './entities/brand.entity';
import { BrandRepository } from '@models/index';
import { Types } from 'mongoose';
export declare class BrandService {
    private readonly brandRepository;
    constructor(brandRepository: BrandRepository);
    create(brand: Brand): Promise<(import("mongoose").Document<unknown, {}, import("@models/index").Brand, {}, {}> & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }) | (import("mongoose").Document<unknown, {}, import("@models/index").Brand, {}, {}> & {
        _id?: unknown;
    } & Required<{
        _id: unknown;
    }> & {
        __v: number;
    })>;
    findAll(query: any): Promise<{
        total: number;
        categories: (import("mongoose").Document<unknown, {}, import("@models/index").Brand, {}, {}> & import("@models/index").Brand & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        })[];
    }>;
    findOne(id: string | Types.ObjectId): Promise<import("mongoose").Document<unknown, {}, import("@models/index").Brand, {}, {}> & import("@models/index").Brand & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }>;
    update(id: string, brand: Brand): Promise<(import("mongoose").Document<unknown, {}, import("@models/index").Brand, {}, {}> & import("@models/index").Brand & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }) | null>;
    remove(id: string): Promise<(import("mongoose").Document<unknown, {}, import("@models/index").Brand, {}, {}> & import("@models/index").Brand & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }) | null>;
}
