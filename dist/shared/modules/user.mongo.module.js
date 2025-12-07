"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserMongoModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const models_1 = require("../../models");
let UserMongoModule = class UserMongoModule {
};
exports.UserMongoModule = UserMongoModule;
exports.UserMongoModule = UserMongoModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                {
                    name: models_1.User.name,
                    schema: models_1.userSchema,
                    discriminators: [
                        { name: models_1.Seller.name, schema: models_1.sellerSchema },
                        { name: models_1.Admin.name, schema: models_1.adminSchema },
                        { name: models_1.Customer.name, schema: models_1.customerSchema },
                    ],
                },
            ]),
        ],
        providers: [models_1.SellerRepository, models_1.AdminRepository, models_1.CustomerRepository, models_1.UserRepository],
        exports: [models_1.SellerRepository, models_1.AdminRepository, models_1.CustomerRepository, models_1.UserRepository],
    })
], UserMongoModule);
//# sourceMappingURL=user.mongo.module.js.map