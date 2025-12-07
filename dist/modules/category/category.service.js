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
exports.CategoryService = void 0;
const common_1 = require("@nestjs/common");
const index_1 = require("../../models/index");
const constants_1 = require("../../common/constants");
let CategoryService = class CategoryService {
    categoryRepository;
    constructor(categoryRepository) {
        this.categoryRepository = categoryRepository;
    }
    async create(category) {
        const categoryExist = await this.categoryRepository.getOne({ slug: category.slug });
        if (categoryExist)
            throw new common_1.ConflictException(constants_1.MESSAGE.category.alredyExist);
        const createdCategory = await this.categoryRepository.create(category);
        return createdCategory;
    }
    async findAll(query) {
        const categories = await this.categoryRepository.getMany({}, {}, { limit: query.limit, skip: (query.page - 1) * query.limit });
        const total = await this.categoryRepository.countDocuments({});
        if (total === 0)
            throw new common_1.BadRequestException(constants_1.MESSAGE.category.notFound);
        return {
            total,
            categories,
        };
    }
    async findOne(id) {
        const categoryExist = await this.categoryRepository.getOne({ _id: id }, {}, {
            populate: [
                { path: 'createdBy', select: 'userName email' },
                { path: 'updatedBy', select: 'userName email' },
            ],
        });
        if (!categoryExist)
            throw new common_1.BadRequestException(constants_1.MESSAGE.category.notFound);
        return categoryExist;
    }
    async update(id, category) {
        const categoryExist = await this.categoryRepository.getOne({
            slug: category.slug,
            _id: { $ne: id },
        });
        if (categoryExist)
            throw new common_1.ConflictException(constants_1.MESSAGE.category.alredyExist);
        return await this.categoryRepository.findOneAndUpdate({ _id: id }, category, { new: true });
    }
    async remove(id) {
        const categoryExist = await this.categoryRepository.getOne({ _id: id });
        if (!categoryExist)
            throw new common_1.BadRequestException(constants_1.MESSAGE.category.notFound);
        return await this.categoryRepository.findOneAndDelete({ _id: id }, { new: true });
    }
};
exports.CategoryService = CategoryService;
exports.CategoryService = CategoryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [index_1.CategoryRepository])
], CategoryService);
//# sourceMappingURL=category.service.js.map