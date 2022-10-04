import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-spinner',
  templateUrl: 'spinner.page.html',
  styleUrls: ['spinner.page.scss'],
})
export class SpinnerPage implements OnInit {

  playersTextArea: string;
  players: string[] = [];
  result: string;

  constructor(private route: Router) {}

  ngOnInit(): void {
  }

  spin = () => {
    this.players = this.playersTextArea.split(/\r?\n/);
    const value = Math.floor(Math.random() * this.players.length);
    this.result = this.players[value];
  };

  back = () => {
    this.route.navigate(['/home']);
  };
}
