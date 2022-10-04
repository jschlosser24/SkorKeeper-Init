import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-flip-coin',
  templateUrl: 'flipCoin.page.html',
  styleUrls: ['flipCoin.page.scss'],
})
export class FlipCoinPage implements OnInit {

  result: string;

  constructor(private route: Router) {}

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

  back = () => {
    this.route.navigate(['/home']);
  };
}
