import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-score-board',
  templateUrl: 'Spinner.page.html',
  styleUrls: ['Spinner.page.scss'],
})
export class SpinnerPage implements OnInit {

  playersTextArea: string;
  players: string[] = [];
  result: string;

  constructor() {}

  ngOnInit(): void {
  }

  spin = () => {
    this.players = this.playersTextArea.split(/\r?\n/);
    const value = Math.floor(Math.random() * this.players.length);
    this.result = this.players[value];
  };

}
