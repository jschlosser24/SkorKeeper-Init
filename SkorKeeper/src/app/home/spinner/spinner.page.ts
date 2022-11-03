import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AlertDialogPage } from 'src/app/commonPages/alertDialog/alertDialog.page';

@Component({
  selector: 'app-spinner',
  templateUrl: 'spinner.page.html',
  styleUrls: ['spinner.page.scss'],
})
export class SpinnerPage implements OnInit {

  @ViewChild('playerInput')
  playerInputElement: ElementRef;

  player: string;
  players: string[] = [];
  result: string;

  constructor(public dialog: MatDialog) {}

  ngOnInit(): void {
  }

  add = () => {
    this.players.push(this.player);
    this.player = null;
    setTimeout(() => {
      this.playerInputElement.nativeElement.focus();
    }, 0);
  };

  removePlayer = (player: string) => {
    const index = this.players.indexOf(player);
    this.players.splice(index, 1);
  };

  spin = () => {
    const value = Math.floor(Math.random() * this.players.length);
    this.dialog.open(AlertDialogPage, {
      width: '90%',
      height: 'auto',
      data: {
        message: 'Spinner result is: ',
        contentString: this.players[value]
      },
    });
  };

  order = () => {
    const shuffled = [...this.players];
    shuffled.sort(() => Math.random() - 0.5);
    this.dialog.open(AlertDialogPage, {
      width: '90%',
      height: 'auto',
      data: {
        message: 'Order result is: ',
        contentList: shuffled
      },
    });
  };

  clear = () => {
    this.players = [];
  };
}
