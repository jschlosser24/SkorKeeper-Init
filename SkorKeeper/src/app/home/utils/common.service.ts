import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ToastController } from '@ionic/angular';

@Injectable({ providedIn: 'root' })
export class CommonService {

  constructor(public toastController: ToastController,
    public dialog: MatDialog) {

  }

  async presentToast(toastMessage: string, toastDuration: number = 2000) {
    const toast = await this.toastController.create({
      message: toastMessage,
      duration: toastDuration
    });
    toast.present();
  }

  async delay(ms: number = 1000) {
    return new Promise( resolve => setTimeout(resolve, ms) );
}
}
