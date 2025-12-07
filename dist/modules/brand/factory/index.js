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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BrandFactoryService = void 0;
const common_1 = require("@nestjs/common");
const brand_entity_1 = require("../entities/brand.entity");
const slugify_1 = __importDefault(require("slugify"));
const index_1 = require("../../../models/index");
const constants_1 = require("../../../common/constants");
let BrandFactoryService = class BrandFactoryService {
    brandRepository;
    constructor(brandRepository) {
        this.brandRepository = brandRepository;
    }
    create(createBrandDto, user) {
        const brand = new brand_entity_1.Brand();
        console.log({ user });
        brand.name = createBrandDto.name;
        brand.slug = (0, slugify_1.default)(createBrandDto.name);
        brand.createdBy = user._id;
        brand.updatedBy = user._id;
        brand.logo = createBrandDto.logo;
        return brand;
    }
    async update(updateBrandDto, brandId, user) {
        const brandExist = await this.brandRepository.getOne({ _id: brandId });
        if (!brandExist) {
            throw new common_1.NotFoundException(constants_1.MESSAGE.brand.notFound);
        }
        const brand = new brand_entity_1.Brand();
        let name = updateBrandDto.name || brandExist.name;
        brand.name = name;
        brand.slug = (0, slugify_1.default)(name);
        brand.createdBy = brandExist.createdBy;
        brand.updatedBy = user._id;
        brand.logo = updateBrandDto.logo || brandExist.logo;
        return brand;
    }
};
exports.BrandFactoryService = BrandFactoryService;
exports.BrandFactoryService = BrandFactoryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [index_1.BrandRepository])
], BrandFactoryService);
//# sourceMappingURL=index.js.map