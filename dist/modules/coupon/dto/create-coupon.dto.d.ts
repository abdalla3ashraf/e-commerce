import { DiscountType } from "@common/index";
export declare class CreateCouponDto {
    code: string;
    discountAmount: number;
    discountType: DiscountType;
    startDate: Date;
    endDate: Date;
    isActive: boolean;
}
