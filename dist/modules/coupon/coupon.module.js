"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CouponModule = void 0;
const index_1 = require("../../models/index");
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const coupon_controller_1 = require("./coupon.controller");
const coupon_service_1 = require("./coupon.service");
const factory_1 = require("./factory");
const index_2 = require("../../shared/index");
let CouponModule = class CouponModule {
};
exports.CouponModule = CouponModule;
exports.CouponModule = CouponModule = __decorate([
    (0, common_1.Module)({
        imports: [
            index_2.UserMongoModule,
            mongoose_1.MongooseModule.forFeature([{ name: index_1.Coupon.name, schema: index_1.CouponSchema }])
        ],
        controllers: [coupon_controller_1.CouponController],
        providers: [
            coupon_service_1.CouponService,
            index_1.CouponRepository,
            factory_1.CouponFactoryService,
        ],
        exports: [coupon_service_1.CouponService, index_1.CouponRepository, factory_1.CouponFactoryService]
    })
], CouponModule);
//# sourceMappingURL=coupon.module.js.map