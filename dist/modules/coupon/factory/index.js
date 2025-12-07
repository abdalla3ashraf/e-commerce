"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CouponFactoryService = void 0;
const constants_1 = require("../../../common/constants");
const index_1 = require("../../../models/index");
const common_1 = require("@nestjs/common");
const coupon_entity_1 = require("../entities/coupon.entity");
let CouponFactoryService = class CouponFactoryService {
    couponRepository;
    constructor(couponRepository) {
        this.couponRepository = couponRepository;
    }
    create(createCouponDto, user) {
        const coupon = new coupon_entity_1.Coupon();
        coupon.code = createCouponDto.code;
        coupon.discountAmount = createCouponDto.discountAmount;
        coupon.discountType = createCouponDto.discountType;
        coupon.startDate = createCouponDto.startDate;
        coupon.endDate = createCouponDto.endDate;
        coupon.isActive = createCouponDto.isActive;
        coupon.createdBy = user._id;
        coupon.updatedBy = user._id;
        return coupon;
    }
    async update(id, updateCouponDto, user) {
        const couponExist = await this.couponRepository.getOne({ _id: id });
        if (!couponExist) {
            throw new common_1.NotFoundException(constants_1.MESSAGE.coupon.notFound);
        }
        const coupon = new coupon_entity_1.Coupon();
        coupon.code = updateCouponDto.code ?? couponExist.code;
        coupon.discountAmount = updateCouponDto.discountAmount ?? couponExist.discountAmount;
        coupon.discountType = updateCouponDto.discountType ?? couponExist.discountType;
        coupon.startDate = updateCouponDto.startDate ?? couponExist.startDate;
        coupon.endDate = updateCouponDto.endDate ?? couponExist.endDate;
        coupon.isActive = updateCouponDto.isActive ?? couponExist.isActive;
        coupon.createdBy = couponExist.createdBy;
        coupon.updatedBy = user._id;
        return coupon;
    }
};
exports.CouponFactoryService = CouponFactoryService;
exports.CouponFactoryService = CouponFactoryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [index_1.CouponRepository])
], CouponFactoryService);
//# sourceMappingURL=index.js.map