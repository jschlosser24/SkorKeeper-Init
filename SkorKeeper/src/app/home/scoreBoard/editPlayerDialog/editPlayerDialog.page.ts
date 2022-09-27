import { Component, OnInit, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CommonService } from '../../utils/common.service';

export interface PlayerData {
  playerName: string;
  players: string[];
  scores: number[];
  rounds: number;
  edit: boolean;
}

@Component({
  selector: 'app-edit-player-dialog',
  templateUrl: 'editPlayerDialog.page.html',
  styleUrls: ['editPlayerDialog.page.scss'],
})
export class EditPlayerDialogPage implements OnInit {

  playerName: string;
  roundScores: {score: number}[] = [];
  edit: boolean;

  constructor(public dialogRef: MatDialogRef<EditPlayerDialogPage>,
    @Inject(MAT_DIALOG_DATA) public data: PlayerData,
    public commonService: CommonService) {
      this.playerName = data.playerName;
      this.edit = data.edit;
  }

  ngOnInit(): void {
    if (!this.data.scores) {
      let i = 0;
      while (i < this.data.rounds) {
        this.roundScores.push({score: 0});
        i++;
      }
    } else {
      let i = 0;
      while (i < this.data.rounds) {
        this.roundScores.push({score: this.data.scores[i]});
        i++;
      }
    }
  }

  addPlayer = (multiple: boolean) => {
    if (this.data.players.includes(this.playerName.toLowerCase())) {
      this.commonService.presentToast('Player \'' + this.playerName + '\' Already Exists! Please enter a different name.');
    } else {
      this.dialogRef.close({
        playerName: this.playerName.toLowerCase(),
        roundScores: this.roundScores,
        addAnother: multiple
      });
    }
  };

  editPlayer = () => {
    if (this.data.players.includes(this.playerName) && this.playerName !== this.data.playerName) {
      this.commonService.presentToast('Player \'' + this.playerName + '\' Already Exists! Please enter a different name.');
    } else {
      this.dialogRef.close({
        oldPlayerName: this.data.playerName,
        playerName: this.playerName,
        roundScores: this.roundScores
      });
    }
  };

  deletePlayer = () => {
    this.dialogRef.close({
      deletePlayer: true,
      playerName: this.data.playerName,
      roundScores: this.data.scores
    });
  };

  close = (): void => {
    this.dialogRef.close();
  };
}
