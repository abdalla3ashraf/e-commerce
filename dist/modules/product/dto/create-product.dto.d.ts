import { DiscountType } from '@common/index';
import { Types } from 'mongoose';
export declare class CreateProductDto {
    name: string;
    description: string;
    brandId: Types.ObjectId;
    categoryId: Types.ObjectId;
    price: number;
    discountAmount: number;
    discountType: DiscountType;
    stock: number;
    colors: string[];
    sizes: string[];
}
