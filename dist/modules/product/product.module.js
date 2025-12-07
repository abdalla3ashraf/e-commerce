"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductModule = void 0;
const index_1 = require("../../models/index");
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const index_2 = require("../../shared/index");
const factory_1 = require("./factory");
const product_controller_1 = require("./product.controller");
const product_service_1 = require("./product.service");
const category_module_1 = require("../category/category.module");
const brand_module_1 = require("../brand/brand.module");
let ProductModule = class ProductModule {
};
exports.ProductModule = ProductModule;
exports.ProductModule = ProductModule = __decorate([
    (0, common_1.Module)({
        imports: [
            index_2.UserMongoModule,
            mongoose_1.MongooseModule.forFeature([
                { name: index_1.Product.name, schema: index_1.productSchema },
                { name: index_1.Category.name, schema: index_1.categorySchema },
                { name: index_1.Brand.name, schema: index_1.brandSchema },
            ]),
            category_module_1.CategoryModule,
            brand_module_1.BrandModule,
        ],
        controllers: [product_controller_1.ProductController],
        providers: [product_service_1.ProductService, factory_1.ProductFactoryService, index_1.ProductRepository],
        exports: [product_service_1.ProductService, factory_1.ProductFactoryService, index_1.ProductRepository],
    })
], ProductModule);
//# sourceMappingURL=product.module.js.map