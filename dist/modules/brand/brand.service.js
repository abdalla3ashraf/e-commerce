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
exports.BrandService = void 0;
const common_1 = require("@nestjs/common");
const index_1 = require("../../models/index");
const constants_1 = require("../../common/constants");
let BrandService = class BrandService {
    brandRepository;
    constructor(brandRepository) {
        this.brandRepository = brandRepository;
    }
    async create(brand) {
        const brandExist = await this.brandRepository.getOne({ slug: brand.slug });
        if (brandExist) {
            throw new common_1.ConflictException(constants_1.MESSAGE.brand.alredyExist);
        }
        return await this.brandRepository.create(brand);
    }
    async findAll(query) {
        const categories = await this.brandRepository.getMany({}, {}, { limit: query.limit, skip: (query.page - 1) * query.limit });
        const total = await this.brandRepository.countDocuments({});
        if (total === 0)
            throw new common_1.NotFoundException(constants_1.MESSAGE.brand.notFound);
        return {
            total,
            categories,
        };
    }
    async findOne(id) {
        const brandExist = await this.brandRepository.getOne({ _id: id });
        if (!brandExist) {
            throw new common_1.NotFoundException(constants_1.MESSAGE.brand.notFound);
        }
        return brandExist;
    }
    async update(id, brand) {
        const brandExist = await this.brandRepository.getOne({ slug: brand.slug, _id: { $ne: id } });
        if (brandExist) {
            throw new common_1.ConflictException(constants_1.MESSAGE.brand.alredyExist);
        }
        return this.brandRepository.findOneAndUpdate({ _id: id }, brand, { new: true });
    }
    async remove(id) {
        const brandExist = await this.brandRepository.getOne({ _id: id });
        if (!brandExist) {
            throw new common_1.NotFoundException(constants_1.MESSAGE.brand.notFound);
        }
        return this.brandRepository.findOneAndDelete({ _id: id }, { new: true });
    }
};
exports.BrandService = BrandService;
exports.BrandService = BrandService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [index_1.BrandRepository])
], BrandService);
//# sourceMappingURL=brand.service.js.map