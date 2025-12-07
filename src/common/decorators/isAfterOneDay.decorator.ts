import { registerDecorator, ValidationArguments, ValidationOptions } from 'class-validator';

export function IsAfterOneDay(property: string, validationOptions?: ValidationOptions) {
  return function (object: any, propertyName: string) {
    registerDecorator({
      name: 'isAfterOneDay',
      target: object.constructor,
      propertyName,
      options: validationOptions,
      constraints: [property],
      validator: {
        validate(value: any, args: ValidationArguments) {
          if (!value) return false;

          const [relatedPropertyName] = args.constraints;
          const relatedValue = (args.object as any)[relatedPropertyName];

          if (!relatedValue) return false;

          const oneDay = 24 * 60 * 60 * 1000;

          return value.getTime() >= relatedValue.getTime() + oneDay;
        },
        defaultMessage(args: ValidationArguments) {
          const [relatedProperty] = args.constraints;
          return `${args.property} must be at least one day after ${relatedProperty}`;
        },
      },
    });
  };
}
