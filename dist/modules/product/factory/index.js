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
exports.ProductFactoryService = void 0;
const index_1 = require("../../../models/index");
const common_1 = require("@nestjs/common");
const mongodb_1 = require("mongodb");
const slugify_1 = __importDefault(require("slugify"));
const product_entity_1 = require("../entities/product.entity");
const constants_1 = require("../../../common/constants");
const category_service_1 = require("../../category/category.service");
const brand_service_1 = require("../../brand/brand.service");
let ProductFactoryService = class ProductFactoryService {
    productRepository;
    categoryService;
    brandService;
    constructor(productRepository, categoryService, brandService) {
        this.productRepository = productRepository;
        this.categoryService = categoryService;
        this.brandService = brandService;
    }
    async create(createProductDto, user) {
        await this.categoryService.findOne(createProductDto.categoryId);
        await this.brandService.findOne(createProductDto.brandId);
        const product = new product_entity_1.Product();
        product.name = createProductDto.name;
        product.slug = (0, slugify_1.default)(createProductDto.name);
        product.description = createProductDto.description;
        product.brandId = new mongodb_1.ObjectId(createProductDto.brandId);
        product.categoryId = new mongodb_1.ObjectId(createProductDto.categoryId);
        product.createdBy = user._id;
        product.updatedBy = user._id;
        product.price = createProductDto.price;
        product.discountAmount = createProductDto.discountAmount;
        product.discountType = createProductDto.discountType;
        product.stock = createProductDto.stock;
        product.sold = 0;
        product.colors = createProductDto.colors;
        product.sizes = createProductDto.sizes;
        return product;
    }
    async update(id, updateProductDto, user) {
        const productExist = await this.productRepository.getOne({ _id: new mongodb_1.ObjectId(id) });
        if (!productExist)
            throw new common_1.NotFoundException(constants_1.MESSAGE.product.notFound);
        const product = new product_entity_1.Product();
        const name = updateProductDto.name || productExist.name;
        product.name = name;
        product.slug = (0, slugify_1.default)(name);
        product.description = updateProductDto.description || productExist.description;
        product.brandId = new mongodb_1.ObjectId(updateProductDto.brandId || productExist.brandId);
        product.categoryId = new mongodb_1.ObjectId(updateProductDto.categoryId || productExist.categoryId);
        product.createdBy = productExist.createdBy;
        product.updatedBy = user._id;
        product.price = updateProductDto.price || productExist.price;
        product.discountAmount = updateProductDto.discountAmount || productExist.discountAmount;
        product.discountType = updateProductDto.discountType || productExist.discountType;
        product.stock = updateProductDto.stock || productExist.stock;
        product.sold = productExist.sold;
        product.colors = [...productExist.colors, ...(updateProductDto.colors || [])];
        product.sizes = [...productExist.sizes, ...(updateProductDto.sizes || [])];
        return product;
    }
};
exports.ProductFactoryService = ProductFactoryService;
exports.ProductFactoryService = ProductFactoryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [index_1.ProductRepository,
        category_service_1.CategoryService,
        brand_service_1.BrandService])
], ProductFactoryService);
//# sourceMappingURL=index.js.map