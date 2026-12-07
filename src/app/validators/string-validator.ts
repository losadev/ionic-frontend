import {ValidatorFn, Validators} from "@angular/forms";

export function stringValidators(required : boolean, min: number, max: number, extraValidator?: ValidatorFn) : ValidatorFn[] {
  
  const validators: ValidatorFn[] = [];

  if(required) {
    validators.push(Validators.required);
  }

  if(extraValidator) {
    validators.push(extraValidator);
  }

  validators.push(Validators.minLength(min));
  validators.push(Validators.maxLength(max));

  return validators;

}