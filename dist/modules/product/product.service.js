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
exports.ProductService = void 0;
const common_1 = require("@nestjs/common");
const index_1 = require("../../models/index");
const index_2 = require("../../common/index");
let ProductService = class ProductService {
    productRepository;
    constructor(productRepository) {
        this.productRepository = productRepository;
    }
    async create(product, user) {
        const productExist = await this.productRepository.getOne({
            slug: product.slug,
            $or: [{ createdBy: user._id }, { updatedBy: user._id }],
        });
        if (productExist)
            return await this.update(productExist._id, product, user);
        return await this.productRepository.create(product);
    }
    async findAll(query) {
        const products = await this.productRepository.getMany({}, {}, { limit: query.limit, skip: (query.page - 1) * query.limit });
        const total = await this.productRepository.countDocuments({});
        if (total === 0)
            throw new common_1.NotFoundException(index_2.MESSAGE.product.notFound);
        return { total, products };
    }
    async findOne(id) {
        const productExist = await this.productRepository.getOne({ _id: id });
        if (!productExist)
            throw new common_1.NotFoundException(index_2.MESSAGE.product.notFound);
        return productExist;
    }
    async update(id, product, user) {
        const productExist = await this.productRepository.getOne({
            slug: product.slug,
            $or: [{ createdBy: user._id }, { updatedBy: user._id }],
        });
        if (!productExist)
            throw new common_1.NotFoundException(index_2.MESSAGE.product.notFound);
        product.stock += productExist.stock;
        product.colors = (0, index_2.mergeUnique)(productExist.colors, product.colors);
        product.sizes = (0, index_2.mergeUnique)(productExist.sizes, product.sizes);
        return await this.productRepository.findOneAndUpdate({
            _id: id,
            $or: [{ createdBy: user._id }, { updatedBy: user._id }],
        }, product, { new: true });
    }
    async remove(id, user) {
        const productExist = await this.productRepository.findOneAndDelete({
            _id: id,
            $or: [{ createdBy: user._id }, { updatedBy: user._id }],
        });
        if (!productExist)
            throw new common_1.NotFoundException(index_2.MESSAGE.product.notFound);
        await this.productRepository.findOneAndDelete({ _id: id });
        return productExist;
    }
};
exports.ProductService = ProductService;
exports.ProductService = ProductService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [index_1.ProductRepository])
], ProductService);
//# sourceMappingURL=product.service.js.map