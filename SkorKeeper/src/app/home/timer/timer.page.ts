import { Component, OnInit } from '@angular/core';
import { CommonService } from '../utils/common.service';


@Component({
  selector: 'app-timer',
  templateUrl: 'timer.page.html',
  styleUrls: ['timer.page.scss'],
})
export class TimerPage implements OnInit {

  time: number;
  interval: any;
  started: boolean;
  hours = 0;
  minutes = 1;
  seconds = 0;
  displayTime;

  constructor(public commonService: CommonService) {}

  ngOnInit(): void {
    this.getTimeFromInputs();
    this.started = false;
  }

  getTimeFromInputs = () => {
    this.time = this.hours*60*60 + this.minutes*60 + this.seconds;
    this.getDisplayTime();
  };

  getDisplayTime = () => {
    this.displayTime = new Date(this.time * 1000).toISOString().slice(11, 19);
  };

  start = () => {
    this.started = true;
    if (this.started) {
      this.interval = setInterval(() => {
        if (this.time > 0) {
          this.time--;
          this.getDisplayTime();
        } else {
          this.commonService.presentToast('Time is up!');
          this.stop();
          this.getTimeFromInputs();
        }
      }, 1000);
    }
  };

  stop = () => {
    this.started = false;
    clearInterval(this.interval);
  };

  reset = () => {
    this.stop();
    this.getTimeFromInputs();
  };
}
