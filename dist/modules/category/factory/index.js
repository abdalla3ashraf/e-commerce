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
exports.CategoryFactoryService = void 0;
const common_1 = require("@nestjs/common");
const slugify_1 = __importDefault(require("slugify"));
const category_entity_1 = require("../entities/category.entity");
const index_1 = require("../../../models/index");
let CategoryFactoryService = class CategoryFactoryService {
    categoryRepository;
    constructor(categoryRepository) {
        this.categoryRepository = categoryRepository;
    }
    createCategory(createCategoryDto, userId) {
        const category = new category_entity_1.Category();
        category.name = createCategoryDto.name;
        category.slug = (0, slugify_1.default)(createCategoryDto.name, {
            lower: true,
            strict: true,
            replacement: '_',
        });
        category.createdBy = userId;
        category.updatedBy = userId;
        category.logo = createCategoryDto.logo;
        return category;
    }
    async updateCategory(id, updateCategoryDto, userId) {
        const oldCategory = await this.categoryRepository.getOne({ _id: id });
        if (!oldCategory)
            throw new common_1.NotFoundException('Category not found');
        const category = new category_entity_1.Category();
        let name = updateCategoryDto.name || oldCategory.name;
        category.name = name;
        category.slug = (0, slugify_1.default)(name, {
            lower: true,
            strict: true,
            replacement: '_',
        });
        category.logo = updateCategoryDto.logo || oldCategory.logo;
        category.updatedBy = userId;
        return category;
    }
};
exports.CategoryFactoryService = CategoryFactoryService;
exports.CategoryFactoryService = CategoryFactoryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [index_1.CategoryRepository])
], CategoryFactoryService);
//# sourceMappingURL=index.js.map