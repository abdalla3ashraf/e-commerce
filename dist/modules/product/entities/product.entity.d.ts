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
