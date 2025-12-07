import { Admin, Seller } from '@models/index';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductFactoryService } from './factory';
import { ProductService } from './product.service';
export declare class ProductController {
    private readonly productService;
    private readonly productFactoryService;
    constructor(productService: ProductService, productFactoryService: ProductFactoryService);
    create(createProductDto: CreateProductDto, user: Admin | Seller): Promise<{
        message: string;
        data: (import("mongoose").Document<unknown, {}, import("@models/index").Product, {}, {}> & import("@models/index").Product & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        }) | (import("mongoose").Document<unknown, {}, import("@models/index").Product, {}, {}> & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        }) | (import("mongoose").Document<unknown, {}, import("@models/index").Product, {}, {}> & {
            _id?: unknown;
        } & Required<{
            _id: unknown;
        }> & {
            __v: number;
        }) | null;
    }>;
    findAll(query: any): Promise<{
        message: string;
        data: {
            total: number;
            products: (import("mongoose").Document<unknown, {}, import("@models/index").Product, {}, {}> & import("@models/index").Product & Required<{
                _id: import("mongoose").Types.ObjectId;
            }> & {
                __v: number;
            })[];
        };
    }>;
    findOne(id: string): Promise<{
        message: string;
        data: import("mongoose").Document<unknown, {}, import("@models/index").Product, {}, {}> & import("@models/index").Product & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        };
    }>;
    update(id: string, updateProductDto: UpdateProductDto, user: Admin | Seller): Promise<{
        message: string;
        data: (import("mongoose").Document<unknown, {}, import("@models/index").Product, {}, {}> & import("@models/index").Product & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        }) | null;
    }>;
    remove(id: string, user: Admin | Seller): Promise<{
        message: string;
        data: import("mongoose").Document<unknown, {}, import("@models/index").Product, {}, {}> & import("@models/index").Product & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        };
    }>;
}
