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
exports.CouponService = void 0;
const constants_1 = require("../../common/constants");
const index_1 = require("../../models/index");
const common_1 = require("@nestjs/common");
let CouponService = class CouponService {
    couponRepository;
    constructor(couponRepository) {
        this.couponRepository = couponRepository;
    }
    async create(coupon) {
        const couponEntity = await this.couponRepository.getOne({ code: coupon.code });
        if (couponEntity) {
            throw new common_1.ConflictException(constants_1.MESSAGE.coupon.alredyExist);
        }
        return this.couponRepository.create(coupon);
    }
    async findAll(query, user) {
        const coupons = await this.couponRepository.getMany({ $or: [{ createdBy: user._id }, { updatedBy: user._id }] }, {}, { limit: query.limit, skip: query.limit * (query.page - 1), sort: query.sort });
        const total = await this.couponRepository.countDocuments({ $or: [{ createdBy: user._id }, { updatedBy: user._id }] });
        if (total === 0) {
            throw new common_1.NotFoundException(constants_1.MESSAGE.coupon.notFound);
        }
        return { total, coupons };
    }
    async findOne(id) {
        const couponExist = await this.couponRepository.getOne({ _id: id });
        if (!couponExist) {
            throw new common_1.NotFoundException(constants_1.MESSAGE.coupon.notFound);
        }
        return couponExist;
    }
    async update(id, coupon) {
        const couponExist = await this.couponRepository.getOne({ code: coupon.code, _id: { $ne: id } });
        if (couponExist) {
            throw new common_1.ConflictException(constants_1.MESSAGE.coupon.alredyExist);
        }
        return this.couponRepository.findOneAndUpdate({ _id: id }, coupon, { new: true });
    }
    async remove(id) {
        const couponExist = await this.couponRepository.getOne({ _id: id });
        if (!couponExist) {
            throw new common_1.NotFoundException(constants_1.MESSAGE.coupon.notFound);
        }
        return this.couponRepository.findOneAndDelete({ _id: id });
    }
};
exports.CouponService = CouponService;
exports.CouponService = CouponService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [index_1.CouponRepository])
], CouponService);
//# sourceMappingURL=coupon.service.js.map