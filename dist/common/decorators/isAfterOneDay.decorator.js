"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IsAfterOneDay = IsAfterOneDay;
const class_validator_1 = require("class-validator");
function IsAfterOneDay(property, validationOptions) {
    return function (object, propertyName) {
        (0, class_validator_1.registerDecorator)({
            name: 'isAfterOneDay',
            target: object.constructor,
            propertyName,
            options: validationOptions,
            constraints: [property],
            validator: {
                validate(value, args) {
                    if (!value)
                        return false;
                    const [relatedPropertyName] = args.constraints;
                    const relatedValue = args.object[relatedPropertyName];
                    if (!relatedValue)
                        return false;
                    const oneDay = 24 * 60 * 60 * 1000;
                    return value.getTime() >= relatedValue.getTime() + oneDay;
                },
                defaultMessage(args) {
                    const [relatedProperty] = args.constraints;
                    return `${args.property} must be at least one day after ${relatedProperty}`;
                },
            },
        });
    };
}
//# sourceMappingURL=isAfterOneDay.decorator.js.map