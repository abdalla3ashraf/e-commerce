import { registerDecorator, ValidationArguments, ValidationOptions } from 'class-validator';
import { DiscountType } from '@common/index';

export function IsValidDiscount(discountTypeField: string, validationOptions?: ValidationOptions) {
  return function (object: any, propertyName: string) {
    registerDecorator({
      name: 'isValidDiscount',
      target: object.constructor,
      propertyName,
      constraints: [discountTypeField],
      options: validationOptions,
      validator: {
        validate(value: any, args: ValidationArguments) {
          const [discountTypeField] = args.constraints;
          const discountType = (args.object as any)[discountTypeField];

          
          
          if (discountType === DiscountType.FIXED) {
            return true;
          }

          
          if (discountType === DiscountType.PERCENTAGE) {
            return value <= 100;
          }

          return false;
        },
        defaultMessage(args: ValidationArguments) {
          const [discountTypeField] = args.constraints;
          return `${args.property} is invalid based on ${discountTypeField}`;
        },
      },
    });
  };
}
