import { registerDecorator, ValidateByOptions, ValidationOptions } from "class-validator";
import { MatchValidator } from "../validators/match.validator";

export function Match(property: string, validationOptions?: ValidationOptions) {
    return function(object: Object, propertyName: string){
        registerDecorator({
            name: 'Match',
            target: object.constructor,
            propertyName: propertyName,
            constraints: [property],
            options: validationOptions,
            validator: MatchValidator,
        });
    };
}