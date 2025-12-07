import { DiscountType } from '@common/index';
import { Types } from 'mongoose';
import {
  IsArray,
  IsEnum,
  IsMongoId,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  public name: string;
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  public description: string;

  @IsMongoId()
  @IsNotEmpty()
  public brandId: Types.ObjectId;
  @IsMongoId()
  @IsNotEmpty()
  public categoryId: Types.ObjectId;

  @IsNumber()
  @IsNotEmpty()
  public price: number;
  @IsNumber()
  @IsOptional()
  public discountAmount: number;
  @IsNotEmpty()
  @IsOptional()
  @IsEnum(DiscountType)
  public discountType: DiscountType;
  @IsNumber()
  @IsOptional()
  public stock: number;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  public colors: string[];
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  public sizes: string[];
}
