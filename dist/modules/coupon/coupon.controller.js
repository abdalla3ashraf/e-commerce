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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CouponController = void 0;
const decorators_1 = require("../../common/decorators");
const index_1 = require("../../models/index");
const common_1 = require("@nestjs/common");
const coupon_service_1 = require("./coupon.service");
const create_coupon_dto_1 = require("./dto/create-coupon.dto");
const update_coupon_dto_1 = require("./dto/update-coupon.dto");
const factory_1 = require("./factory");
let CouponController = class CouponController {
    couponService;
    couponFactoryService;
    constructor(couponService, couponFactoryService) {
        this.couponService = couponService;
        this.couponFactoryService = couponFactoryService;
    }
    async create(createCouponDto, user) {
        const coupon = this.couponFactoryService.create(createCouponDto, user);
        const createdCoupon = await this.couponService.create(coupon);
        return {
            message: 'Coupon created successfully',
            data: createdCoupon,
        };
    }
    async findAll(query, user) {
        const result = await this.couponService.findAll(query, user);
        return {
            message: 'Coupons found successfully',
            data: result,
        };
    }
    async findOne(id) {
        const coupon = await this.couponService.findOne(id);
        return {
            message: 'Coupon found successfully',
            data: coupon,
        };
    }
    async update(id, updateCouponDto, user) {
        const coupon = await this.couponFactoryService.update(id, updateCouponDto, user);
        const updatedCoupon = await this.couponService.update(id, coupon);
        return {
            message: 'Coupon updated successfully',
            data: updatedCoupon,
        };
    }
    async remove(id) {
        const coupon = await this.couponService.remove(id);
        return {
            message: 'Coupon deleted successfully',
            data: coupon,
        };
    }
};
exports.CouponController = CouponController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, decorators_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_coupon_dto_1.CreateCouponDto, Object]),
    __metadata("design:returntype", Promise)
], CouponController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, decorators_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], CouponController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CouponController.prototype, "findOne", null);
__decorate([
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, decorators_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_coupon_dto_1.UpdateCouponDto, Object]),
    __metadata("design:returntype", Promise)
], CouponController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CouponController.prototype, "remove", null);
exports.CouponController = CouponController = __decorate([
    (0, common_1.Controller)('coupon'),
    (0, decorators_1.Auth)([index_1.Admin.name, index_1.Seller.name]),
    __metadata("design:paramtypes", [coupon_service_1.CouponService,
        factory_1.CouponFactoryService])
], CouponController);
//# sourceMappingURL=coupon.controller.js.map