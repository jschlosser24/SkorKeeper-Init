import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-score-board',
  templateUrl: 'FlipCoin.page.html',
  styleUrls: ['FlipCoin.page.scss'],
})
export class FlipCoinPage implements OnInit {

  result: string;

  constructor() {}

  ngOnInit(): void {

  }

  flipCoin() {
    const value = Math.floor(Math.random() * 2);
    if (value === 0) {
      this.result = 'Heads';
    } else {
      this.result = 'Tails';
    }
  }

}
