import { CanActivateFn, Router } from '@angular/router';
import {AppInitPage} from '../pages/app-init/app-init.page';
import {inject} from '@angular/core';

export const appInitGuard: CanActivateFn = (route, state) => {
  // esto vai asi, hay usar un servicio.
  const appInit = inject(AppInitPage);
  const router  = inject(Router);

  // si entra nunha pagina distinta de '/' , redirecciona e ahi xa inicializa a app.
  if(!appInit.initalize()) {
    return router.navigate(['']);
  }
  
  return true;
};
