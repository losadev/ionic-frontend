import { Component, inject } from '@angular/core';
import {SiteContextService} from '../../services/site-context.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {

  siteService = inject(SiteContextService);

  constructor() { }

}
