import { Component, OnInit } from '@angular/core';
import { CommonService } from '../utils/common.service';

@Component({
  selector: 'app-flip-coin',
  templateUrl: 'flipCoin.page.html',
  styleUrls: ['flipCoin.page.scss'],
})
export class FlipCoinPage implements OnInit {

  result: string;
  loadingResult = false;

  constructor(private commonService: CommonService) {}

  ngOnInit(): void {

  }

  async flipCoin() {
    this.result = null;
    this.loadingResult = true;
    await this.commonService.delay();
    const value = Math.floor(Math.random() * 2);
    if (value === 0) {
      this.result = 'Heads';
    } else {
      this.result = 'Tails';
    }
    this.loadingResult = false;
  }
}
