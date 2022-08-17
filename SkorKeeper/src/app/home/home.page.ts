import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

  constructor(private route: Router) {}

  goToPage(page: string) {
    switch(page) {
      case 'scoreBoard':
        this.route.navigate(['/scoreBoard']);
        break;
      case 'flipCoin':
        this.route.navigate(['/flipCoin']);
        break;
    }
  }

}
