import { DiscountType } from '@common/enums';
import { Types } from 'mongoose';
export declare class Product {
    readonly _id: Types.ObjectId;
    name: string;
    slug: string;
    description: string;
    brandId: Types.ObjectId;
    categoryId: Types.ObjectId;
    createdBy: Types.ObjectId;
    updatedBy: Types.ObjectId;
    price: number;
    discountAmount: number;
    discountType: DiscountType;
    finalPrice: number;
    stock: number;
    sold: number;
    colors: string[];
    sizes: string[];
}
export declare const productSchema: import("mongoose").Schema<Product, import("mongoose").Model<Product, any, any, any, import("mongoose").Document<unknown, any, Product, any, {}> & Product & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Product, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<Product>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<Product> & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}>;
