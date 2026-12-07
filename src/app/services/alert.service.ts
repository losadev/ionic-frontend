import { Injectable } from '@angular/core';
import {AlertController} from '@ionic/angular';
import {AlertConstants} from '../constants/alert.constants';
import {AlertTypes} from '../types/alert.types';

@Injectable({
  providedIn: 'root'
})
export class AlertService {

  constructor(protected alertController: AlertController) { }

  async presentAlert(message: string, action : AlertTypes) {

    const cssClass = action === AlertConstants.ERROR ? AlertConstants.ERROR:AlertConstants.SUCCESS;

    const alert = await this.alertController.create({
      header: message,
      buttons: ['Cerrar'],
      cssClass: `app-alert-${cssClass}`,
    });

    await alert.present();
  }

}
