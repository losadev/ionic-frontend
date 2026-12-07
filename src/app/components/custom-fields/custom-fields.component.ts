import { Component, Input } from '@angular/core';
import {CustomField} from '../../types/custom-fields.types';
import {ControlContainer,FormGroupName} from '@angular/forms';

@Component({
  selector: 'app-custom-fields',
  templateUrl: './custom-fields.component.html',
  styleUrls: ['./custom-fields.component.scss'],
  
  viewProviders: [
    {
      provide: ControlContainer, // que dependencia proporciono?
      useExisting: FormGroupName // indica que este componente debe utilizar un formgroupname existente como proveedor de controlcontainer
    }
  ]
})
export class CustomFieldsComponent {

  @Input() customFields: CustomField[]=[];

}
