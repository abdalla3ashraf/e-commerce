import { DiscountType, IsAfterOneDay, IsValidDiscount } from "@common/index";
import { Type } from "class-transformer";
import { IsBoolean, IsDate, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, Length, MinDate } from "class-validator";

export class CreateCouponDto {
    
    @IsString()
    @IsNotEmpty()
    @Length(5, 5)
    code:string;
    
    @Type(() => Number)
    @IsNumber()
    @IsNotEmpty()
    @IsValidDiscount('discountType', {
        message: 'Percentage discount cannot exceed 100%'
    })
    discountAmount:number;
    
    @IsEnum(DiscountType)
    discountType:DiscountType;
    
    @Type(() => Date)
    @IsDate()
    @MinDate( () => new Date(Date.now() - ( 24 * 60 * 60 * 1000)), {
        message: 'startDate must be today or later',
    })
    startDate:Date;
    
    @Type(() => Date)
    @IsDate()
    @IsAfterOneDay('startDate', {
        message: 'endDate must be at least one day after startDate'
    })
    endDate:Date;
    
    @Type(() => Boolean)
    @IsOptional()
    @IsBoolean()
    isActive:boolean;

        
}
