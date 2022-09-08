import { Component, OnInit, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ToastController } from '@ionic/angular';

export interface PlayerData {
  players: string[];
  rounds: number;
}

@Component({
  selector: 'app-add-player-dialog',
  templateUrl: 'addPlayerDialog.page.html',
  styleUrls: ['addPlayerDialog.page.scss'],
})
export class AddPlayerDialogPage implements OnInit {

  playerName: string;
  scores: number[];

  constructor(public dialogRef: MatDialogRef<AddPlayerDialogPage>,
    @Inject(MAT_DIALOG_DATA) public data: PlayerData,
    public toastController: ToastController) {
  }

  ngOnInit(): void {
    let i = 0;
    while (i < this.data.rounds) {
      this.scores[i] = 0;
      i++;
    }
  }

  counter(i: number) {
    return new Array(i);
  }

  async presentToast() {
    const toast = await this.toastController.create({
      message: 'Player \'' + this.playerName + '\' Already Exists! Please enter a different name.',
      duration: 2000
    });
    toast.present();
  }

  addPlayer = () => {
    if (this.data.players.includes(this.playerName)) {
      this.presentToast();
    } else {
      this.dialogRef.close({
        playerName: this.playerName,
        scores: this.scores
      });
    }
  };

  close = (): void => {
    this.dialogRef.close();
  };
}
