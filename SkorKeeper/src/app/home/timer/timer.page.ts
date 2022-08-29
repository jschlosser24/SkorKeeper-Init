import { Component, OnInit } from '@angular/core';
import { ToastController } from '@ionic/angular';


@Component({
  selector: 'app-timer',
  templateUrl: 'timer.page.html',
  styleUrls: ['timer.page.scss'],
})
export class TimerPage implements OnInit {

  setTime: number;
  time: number;
  interval: any;
  started: boolean;

  constructor(public toastController: ToastController) {}

  ngOnInit(): void {
    this.setTime = 60;
    this.time = 60;
    this.started = false;
  }

  async presentToast() {
    const toast = await this.toastController.create({
      message: 'Time is up!',
      duration: 2000
    });
    toast.present();
  }

  updateMaxTime = (updatedValue: number) => {
    this.time = updatedValue;
    this.setTime = updatedValue;
  };

  start = () => {
    this.started = true;
    if (this.started) {
      this.interval = setInterval(() => {
        if(this.time > 0) {
          this.time--;
        } else {
          this.presentToast();
          this.stop();
          this.time = this.setTime;
        }
      },1000);
    }
  };

  stop = () => {
    this.started = false;
    clearInterval(this.interval);
  };

  reset = () => {
    this.stop();
    this.time = this.setTime;
  };

}
