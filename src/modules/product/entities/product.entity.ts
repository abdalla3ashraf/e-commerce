import { DiscountType } from '@common/enums';
import { Types } from 'mongoose';

export class Product {
  readonly _id: Types.ObjectId;

  public name: string;
  public slug: string;
  public description: string;

  public brandId: Types.ObjectId;
  public categoryId: Types.ObjectId;
  public createdBy: Types.ObjectId;
  public updatedBy: Types.ObjectId;

  public price: number;
  public discountAmount: number;
  public discountType: DiscountType;
  public finalPrice: number;
  public stock: number;
  public sold: number;

  public colors: string[];
  public sizes: string[];
}
