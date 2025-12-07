import { DiscountType } from "@common/index";
import { Types } from "mongoose";

export class Coupon {
        readonly _id: Types.ObjectId;
    
        code:string;
    
        discountAmount:number;
        
        discountType:DiscountType;
    
        startDate:Date;
        
        endDate:Date;
        
        isActive:boolean;
    
        createdBy: Types.ObjectId;
        
        updatedBy: Types.ObjectId;
        
}
