import {Injectable, signal, Signal} from '@angular/core';
import {RestService} from './rest.service';
import {CustomField, CustomFieldsResponse} from '../types/custom-fields.types';
import {stringValidators} from '../validators/string-validator';
import {FormGroup, NonNullableFormBuilder,Validators} from '@angular/forms';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CustomFieldsService {

  customFields =  signal<CustomField[]|null>(null);
  observable$!: Observable<any>

  constructor(protected restService: RestService) { }

  setValidators(customFields: CustomField[]|null ,formControl: FormGroup, fb: NonNullableFormBuilder): void {

    if(!customFields) {
      return;
    }
    
    customFields.forEach((cf: CustomField) => {

      let validators;
      const field_type = cf.field_type;
      const isRequired = cf.required ? true:false;
      
      if(field_type != 'number') {
        const max = field_type == 'textarea' ? 255:100;
        validators = stringValidators(isRequired, 1, max);
      
      }else {
        validators = [Validators.pattern('^\\d+$'), Validators.max(15)];
        if(isRequired) {
          validators.push(Validators.required);
        }
      }

      const step1 = formControl?.get('step1') as FormGroup;
      step1.addControl(`cf_${cf.id}`, fb.control('',validators));
      
    });
    
  }

  set(customFields: CustomField[]) {
    this.customFields.set(customFields);
  }

  get() {
    return this.customFields();
  }
}
