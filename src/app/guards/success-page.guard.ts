import { CanActivateFn, RedirectCommand, Router } from '@angular/router';
import {VisitSuccessService} from '../services/visit-success.service';
import {inject} from '@angular/core';
import {SiteContextService} from '../services/site-context.service';

export const SuccessPageGuard: CanActivateFn = (route, state) => {
  const successVisitSrv = inject(VisitSuccessService);
  const router = inject(Router);
  const siteContextService = inject(SiteContextService);
  console.log(siteContextService.getSite()?.id)

  if(!successVisitSrv.showPage) {

    return router.createUrlTree(['/'],{
      queryParams: {
        ...route.queryParams,
        returnUrl: state.url,
      }
    });
  }

  return true;
};
