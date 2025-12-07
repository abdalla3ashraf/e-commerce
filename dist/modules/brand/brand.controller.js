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
exports.BrandController = void 0;
const common_1 = require("@nestjs/common");
const brand_service_1 = require("./brand.service");
const create_brand_dto_1 = require("./dto/create-brand.dto");
const update_brand_dto_1 = require("./dto/update-brand.dto");
const factory_1 = require("./factory");
const decorators_1 = require("../../common/decorators");
const index_1 = require("../../models/index");
let BrandController = class BrandController {
    brandService;
    brandFactoryService;
    constructor(brandService, brandFactoryService) {
        this.brandService = brandService;
        this.brandFactoryService = brandFactoryService;
    }
    async create(createBrandDto, user) {
        const brand = this.brandFactoryService.create(createBrandDto, user);
        const createBrand = await this.brandService.create(brand);
        return {
            message: 'Brand created successfully',
            data: createBrand,
        };
    }
    async findAll(query) {
        const brands = await this.brandService.findAll(query);
        return {
            message: 'Brands found successfully',
            data: brands,
        };
    }
    async findOne(id) {
        const brand = await this.brandService.findOne(id);
        return {
            message: 'Brand found successfully',
            data: brand,
        };
    }
    async update(id, updateBrandDto, user) {
        const brand = await this.brandFactoryService.update(updateBrandDto, id, user._id);
        const updateBrand = await this.brandService.update(id, brand);
        return {
            message: 'Brand updated successfully',
            data: updateBrand,
        };
    }
    async remove(id) {
        const deleteBrand = await this.brandService.remove(id);
        return {
            message: 'Brand removed successfully',
            data: deleteBrand,
        };
    }
};
exports.BrandController = BrandController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, decorators_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_brand_dto_1.CreateBrandDto, Object]),
    __metadata("design:returntype", Promise)
], BrandController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BrandController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BrandController.prototype, "findOne", null);
__decorate([
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, decorators_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_brand_dto_1.UpdateBrandDto, Object]),
    __metadata("design:returntype", Promise)
], BrandController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BrandController.prototype, "remove", null);
exports.BrandController = BrandController = __decorate([
    (0, common_1.Controller)('brand'),
    (0, decorators_1.Auth)([index_1.Admin.name]),
    __metadata("design:paramtypes", [brand_service_1.BrandService,
        factory_1.BrandFactoryService])
], BrandController);
//# sourceMappingURL=brand.controller.js.map