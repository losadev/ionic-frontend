import { Component, inject, OnInit } from '@angular/core';
import {SiteContextService} from '../../services/site-context.service';

@Component({
  selector: 'app-site-title',
  templateUrl: './site-title.component.html',
  styleUrls: ['./site-title.component.scss'],
})
export class SiteTitleComponent  implements OnInit {

  siteService = inject(SiteContextService);

  constructor() { }

  ngOnInit() {}

}
