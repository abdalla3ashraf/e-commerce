import { DiscountType } from '@common/enums';
import { Brand } from '../brand/brand.schema';
import { Category } from '../category/category.schema';
import { User } from '../common/user.schema';
import { Prop, Schema, SchemaFactory, Virtual } from '@nestjs/mongoose';
import { get, SchemaTypes, Types } from 'mongoose';

@Schema({
  timestamps: true,
  toObject: { virtuals: true, getters: true },
  toJSON: { virtuals: true, getters: true },
})
export class Product {
  readonly _id: Types.ObjectId;

  //===============string
  @Prop({ type: String, required: true, trim: true })
  name: string;

  @Prop({ type: String, required: true, trim: true })
  slug: string;

  @Prop({ type: String, required: true, trim: true })
  description: string;

  //===============ids
  @Prop({ type: SchemaTypes.ObjectId, ref: Brand.name, required: true })
  brandId: Types.ObjectId;

  @Prop({ type: SchemaTypes.ObjectId, ref: Category.name, required: true })
  categoryId: Types.ObjectId;

  @Prop({ type: SchemaTypes.ObjectId, ref: User.name, required: true })
  createdBy: Types.ObjectId;

  @Prop({ type: SchemaTypes.ObjectId, ref: User.name, required: true })
  updatedBy: Types.ObjectId;

  //===============numders
  @Prop({ type: Number, required: true, min: 1 })
  price: number;

  @Prop({ type: Number, default: 0, min: 0 })
  discountAmount: number; //20 fixied amount or percentage

  @Prop({ type: Number, enum: DiscountType, default: DiscountType.FIXED })
  discountType: DiscountType;

  @Virtual({
    get: function (this: Product) {
      if (this.discountType === DiscountType.FIXED) return this.price - (this.discountAmount || 0);
      return this.price - (this.price * (this.discountAmount || 0)) / 100;
    },
  })
  finalPrice: number; //virtual field

  @Prop({ type: Number, default: 1, min: 0 })
  stock: number;

  @Prop({ type: Number, min: 0 })
  sold: number;

  //===============spcifications
  @Prop([String])
  colors: string[];

  @Prop([String])
  sizes: string[];
}

export const productSchema = SchemaFactory.createForClass(Product);
