import { NgModule } from '@angular/core';
import { RouteReuseStrategy } from '@angular/router';
import { IonicModule, IonicRouteStrategy } from '@ionic/angular';
import {VisitPage} from './visit/visit.page';
import {ReactiveFormsModule} from '@angular/forms';
import {ComponentsModule} from '../components/components.module';
import { Router } from '@angular/router';
import {AsyncPipe} from '@angular/common';
import {QRCodeModule} from 'angularx-qrcode';
import {VisitSuccessPage} from './visit-success/visit-success.page';
import {KeyValuePipe} from '@angular/common';
import {ErrorPage} from './error/error.page';
import {AppInitPage} from './app-init/app-init.page';

@NgModule({
  declarations: [
    VisitPage, 
    VisitSuccessPage,
    ErrorPage,
    AppInitPage,
  ],
  imports: [
    ReactiveFormsModule,
    IonicModule,
    AsyncPipe,
    ComponentsModule,
    QRCodeModule,
    KeyValuePipe
  ],
  providers: [
    Router,
    {
      provide: RouteReuseStrategy,
      useClass: IonicRouteStrategy
    }
  ],
})
export class PagesModule {}