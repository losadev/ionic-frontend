import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import {VisitSuccessPage} from './pages/visit-success/visit-success.page';
import {AppInitPage} from './pages/app-init/app-init.page';
import {ErrorPage} from './pages/error/error.page';
import {SuccessPageGuard} from './guards/success-page.guard';

const routes: Routes = [
  {
    path: '',
    component: AppInitPage,
    pathMatch: 'full',
  },
  {
    path: 'visit-success',
    component: VisitSuccessPage,
    canActivate: [SuccessPageGuard],
  },
  {
    path: '**',
    data: {
      message: '¡Ups! Esta ruta no existe o se ha movido. Vuelve al inicio para seguir explorando.'
    },
    component: ErrorPage,
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { 
      preloadingStrategy: PreloadAllModules, 
      bindToComponentInputs: true 
    })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
