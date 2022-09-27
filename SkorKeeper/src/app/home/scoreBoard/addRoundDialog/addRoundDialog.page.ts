import { Component, OnInit, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Round } from '../round';

export interface RoundData {
  players: string[];
}

@Component({
  selector: 'app-add-player-dialog',
  templateUrl: 'addRoundDialog.page.html',
  styleUrls: ['addRoundDialog.page.scss'],
})
export class AddRoundDialogPage implements OnInit {

  round: Round = {};

  constructor(public dialogRef: MatDialogRef<AddRoundDialogPage>,
    @Inject(MAT_DIALOG_DATA) public data: RoundData) {
  }

  ngOnInit(): void {
    for (const player of this.data.players) {
      this.round[player] = 0;
    }
  }

  addRound = () => {
    this.dialogRef.close({
      round: this.round
    });
  };

  close = (): void => {
    this.dialogRef.close();
  };
}
