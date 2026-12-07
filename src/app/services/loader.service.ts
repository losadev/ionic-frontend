
import { Injectable, inject, signal } from '@angular/core';
import { LoadingController } from '@ionic/angular';

type Mode = 'ios' | 'md';

@Injectable({
  providedIn: 'root'
})
export class LoaderService {

  private loadingController = inject(LoadingController);

  private loadingElement?: HTMLIonLoadingElement;

  mode = signal<Mode>('ios');

  async show(message: string): Promise<void> {

    // Evitar crear varios loaders
    if (this.loadingElement) {
      return;
    }

    this.loadingElement = await this.loadingController.create({
      spinner: 'circular',
      mode: this.mode(),
      message: message,
      backdropDismiss: false
    });

    await this.loadingElement.present();
  }

  async stop(): Promise<void> {

    if (!this.loadingElement) {
      return;
    }

    const loading = this.loadingElement;

    await loading.dismiss();

    this.loadingElement = undefined;
  }
}

