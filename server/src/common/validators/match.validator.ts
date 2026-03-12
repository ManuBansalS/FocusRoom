import { ValidationArguments, ValidatorConstraintInterface, ValidatorConstraint } from "class-validator";

@ValidatorConstraint({name:'Match'})
export class MatchValidator implements ValidatorConstraintInterface{
    validate(value:any, args:ValidationArguments){
        const[relatedProperty] = args.constraints;
        const relativeValue = (args.object as any)[relatedProperty];
        return value === relativeValue;
    }
}