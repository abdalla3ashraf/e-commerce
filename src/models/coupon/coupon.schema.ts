import { Schema, SchemaFactory, Prop } from "@nestjs/mongoose";
import { DiscountType } from "@common/enums";
import { SchemaTypes, Types } from "mongoose";



@Schema({timestamps:true})
export class Coupon {
    readonly _id: Types.ObjectId;

    @Prop({type:String,required:true, unique:true})
    code:string;

    @Prop({type:Number,required:true})
    discountAmount:number;
    
    @Prop({type:String,enum:DiscountType,required:true, default:DiscountType.FIXED})
    discountType:DiscountType;

    @Prop({type:Date,required:true,default:Date.now})
    startDate:Date;
    
    @Prop({type:Date,required:true})
    endDate:Date;
    
    @Prop({type:Boolean,default:true})
    isActive:boolean;

    @Prop({type:SchemaTypes.ObjectId,ref:'User',required:true})
    createdBy: Types.ObjectId;
    
    @Prop({type:SchemaTypes.ObjectId,ref:'User',required:true})
    updatedBy: Types.ObjectId;

}

export const CouponSchema = SchemaFactory.createForClass(Coupon);