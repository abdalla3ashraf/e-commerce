"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryModule = void 0;
const common_1 = require("@nestjs/common");
const category_service_1 = require("./category.service");
const category_controller_1 = require("./category.controller");
const index_1 = require("../../common/index");
const factory_1 = require("./factory");
const config_1 = require("@nestjs/config");
const index_2 = require("../../models/index");
const mongoose_1 = require("@nestjs/mongoose");
const index_3 = require("../../shared/index");
let CategoryModule = class CategoryModule {
};
exports.CategoryModule = CategoryModule;
exports.CategoryModule = CategoryModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([{ name: index_2.Category.name, schema: index_2.categorySchema }]),
            index_3.UserMongoModule,
        ],
        controllers: [category_controller_1.CategoryController],
        providers: [
            category_service_1.CategoryService,
            factory_1.CategoryFactoryService,
            config_1.ConfigService,
            index_2.CategoryRepository,
            index_1.AuthGuard,
        ],
        exports: [category_service_1.CategoryService, factory_1.CategoryFactoryService, index_2.CategoryRepository],
    })
], CategoryModule);
//# sourceMappingURL=category.module.js.map