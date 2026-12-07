import { Injectable, signal } from '@angular/core';
import {Site} from '../types/site.types';

@Injectable({
  providedIn: 'root',
})
export class SiteContextService {
  private readonly site = signal<Site | null>(null);

  setSite(site: Site): void {
    this.site.set(site);
  }

  getSite(): Site | null {
    return this.site();
  }
}
