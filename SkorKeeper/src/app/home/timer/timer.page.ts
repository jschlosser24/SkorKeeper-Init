import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonService } from '../utils/common.service';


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

  constructor(public commonService: CommonService,
    private route: Router) {}

  ngOnInit(): void {
    this.setTime = 60;
    this.time = 60;
    this.started = false;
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
          this.commonService.presentToast('Time is up!');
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

  back = () => {
    this.route.navigate(['/home']);
  };
}
