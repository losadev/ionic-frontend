import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import {RouterModule} from '@angular/router';
import {CustomFieldsComponent} from './custom-fields/custom-fields.component';
import {ReactiveFormsModule} from '@angular/forms';
import {HeaderComponent} from './header/header.component';
import { QRCodeModule } from 'angularx-qrcode';
import {SiteTitleComponent} from './site-title/site-title.component';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    RouterModule,
    ReactiveFormsModule,
    QRCodeModule,
  ],
  declarations: [
    CustomFieldsComponent,
    HeaderComponent,
    SiteTitleComponent
  ],
  exports: [
    HeaderComponent,
    CustomFieldsComponent,
    SiteTitleComponent
  ]
})
export class ComponentsModule {}