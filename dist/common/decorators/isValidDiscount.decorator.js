"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IsValidDiscount = IsValidDiscount;
const class_validator_1 = require("class-validator");
const index_1 = require("../index");
function IsValidDiscount(discountTypeField, validationOptions) {
    return function (object, propertyName) {
        (0, class_validator_1.registerDecorator)({
            name: 'isValidDiscount',
            target: object.constructor,
            propertyName,
            constraints: [discountTypeField],
            options: validationOptions,
            validator: {
                validate(value, args) {
                    const [discountTypeField] = args.constraints;
                    const discountType = args.object[discountTypeField];
                    if (discountType === index_1.DiscountType.FIXED) {
                        return true;
                    }
                    if (discountType === index_1.DiscountType.PERCENTAGE) {
                        return value <= 100;
                    }
                    return false;
                },
                defaultMessage(args) {
                    const [discountTypeField] = args.constraints;
                    return `${args.property} is invalid based on ${discountTypeField}`;
                },
            },
        });
    };
}
//# sourceMappingURL=isValidDiscount.decorator.js.map