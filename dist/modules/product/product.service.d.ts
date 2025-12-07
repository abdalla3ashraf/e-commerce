import { Product } from './entities/product.entity';
import { ProductRepository } from '@models/index';
import { Types } from 'mongoose';
export declare class ProductService {
    private readonly productRepository;
    constructor(productRepository: ProductRepository);
    create(product: Product, user: any): Promise<(import("mongoose").Document<unknown, {}, import("@models/index").Product, {}, {}> & import("@models/index").Product & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }) | (import("mongoose").Document<unknown, {}, import("@models/index").Product, {}, {}> & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }) | (import("mongoose").Document<unknown, {}, import("@models/index").Product, {}, {}> & {
        _id?: unknown;
    } & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }) | null>;
    findAll(query: any): Promise<{
        total: number;
        products: (import("mongoose").Document<unknown, {}, import("@models/index").Product, {}, {}> & import("@models/index").Product & Required<{
            _id: Types.ObjectId;
        }> & {
            __v: number;
        })[];
    }>;
    findOne(id: string | Types.ObjectId): Promise<import("mongoose").Document<unknown, {}, import("@models/index").Product, {}, {}> & import("@models/index").Product & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }>;
    update(id: string | Types.ObjectId, product: Product, user: any): Promise<(import("mongoose").Document<unknown, {}, import("@models/index").Product, {}, {}> & import("@models/index").Product & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }) | null>;
    remove(id: string, user: any): Promise<import("mongoose").Document<unknown, {}, import("@models/index").Product, {}, {}> & import("@models/index").Product & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }>;
}
