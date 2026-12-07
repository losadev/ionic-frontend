import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { lastValueFrom } from 'rxjs';
import { CustomFieldsService } from '../../services/custom-fields.service';
import { RestService } from '../../services/rest.service';
import { environment } from '../../../environments/environment';
import { VisitorService } from '../../services/visitor.service';
import { LoaderService } from '../../services/loader.service';
import { Platform } from '@ionic/angular';
import { SiteContextService } from '../../services/site-context.service';
import {DepsResponse} from '../../types/deps.types';
import {SiteResponse} from '../../types/site.types';
import {HttpErrorResponse} from '@angular/common/http';

type Status = 'loading' | 'loaded' | 'error';

@Component({
  selector: 'app-init',
  templateUrl: './app-init.page.html',
  styleUrls: ['./app-init.page.scss'],
  standalone: false,
})
export class AppInitPage {

  restService         = inject(RestService);
  visitorService      = inject(VisitorService);
  customFieldsService = inject(CustomFieldsService);
  status              = signal<Status>('loading');
  route               = inject(ActivatedRoute);
  loader              = inject(LoaderService);
  platform            = inject(Platform);
  siteContextService  = inject(SiteContextService);
  initalize           = signal<boolean>(false);
  errorMessage        = signal<string|null>(null);
  id!: string;

  constructor() {
    this.init();
  }

  async init(): Promise<void> {

    try {

      await this.platform.ready();

      this.initStyle();
      await this.loader.show('Cargando datos');

      this.id = this.getIdFromUrl();

      await this.getSessionCookie();
      await this.checkValidSite();
      await this.getDeps();
      
      this.status.set('loaded');

    } catch (error: unknown) {
  
      const errorResponse = error as HttpErrorResponse;

      this.errorMessage.set(errorResponse.error.message);
      this.status.set('error');

    } finally {

      await this.loader.stop();

    }
  }

  initStyle() {
    if(this.platform.is('ios')) {
      this.loader.mode.set('ios');
    }
  }

  async getDeps() : Promise<void> {

    const deps = await lastValueFrom(this.restService.post<DepsResponse>(`${environment.apiUrl}/visits/deps/`, {}, true, { id: this.id }));
    const data = deps.data;

    if(data.visitor) {
      this.visitorService.set(data.visitor);
    }

    if(data.custom_fields) {
      this.customFieldsService.set(data.custom_fields);
    }
  
  }

  async checkValidSite() {
    const res = await lastValueFrom(this.restService.get<SiteResponse>(`${environment.apiUrl}/sites/show/${this.id}`,{},true));
    if(res.success && res.data) {
      this.siteContextService.setSite(res.data);
    }
  }

  async getSessionCookie() : Promise<void> {

    await lastValueFrom(this.restService.get(`${environment.baseUrl}/sanctum/csrf-cookie`,{},true));
  }

  getIdFromUrl() : string {
      const id = this.route.snapshot.queryParamMap.get('id');
      if (!id /*|| !/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id))*/) {
       throw new Error('Error inesperado');
      }
      
      return id;
  }
}