import { Component, OnInit, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ToastController } from '@ionic/angular';

export interface PlayerData {
  playerName: string;
  players: string[];
  scores: number[];
}

@Component({
  selector: 'app-edit-player-dialog',
  templateUrl: 'editPlayerDialog.page.html',
  styleUrls: ['editPlayerDialog.page.scss'],
})
export class EditPlayerDialogPage implements OnInit {

  playerName: string;
  players: string[];
  scores: number[];

  constructor(public dialogRef: MatDialogRef<EditPlayerDialogPage>,
    @Inject(MAT_DIALOG_DATA) public data: PlayerData,
    public toastController: ToastController) {
      this.playerName = data.playerName;
      this.players = data.players;
      this.scores = data.scores;
  }

  ngOnInit(): void {
  }

  async presentToast() {
    const toast = await this.toastController.create({
      message: 'Player \'' + this.playerName + '\' Already Exists! Please enter a different name.',
      duration: 2000
    });
    toast.present();
  }

  editPlayer = () => {
    if (this.data.players.includes(this.playerName) && this.playerName !== this.data.playerName) {
      this.presentToast();
    } else {
      this.dialogRef.close({
        oldPlayerName: this.data.playerName,
        playerName: this.playerName,
        scores: this.scores
      });
    }
  };

  deletePlayer = () => {
    this.dialogRef.close({
      deletePlayer: true,
      playerName: this.data.playerName,
      scores: this.data.scores
    });
  };

  close = (): void => {
    this.dialogRef.close();
  };
}
