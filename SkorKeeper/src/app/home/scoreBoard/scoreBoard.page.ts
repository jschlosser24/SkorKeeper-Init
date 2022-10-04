import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { EditPlayerDialogPage } from './editPlayerDialog/editPlayerDialog.page';
import { AddRoundDialogPage } from './addRoundDialog/addRoundDialog.page';
import { Round } from './round';
import { Router } from '@angular/router';
import { ConfirmDialogPage } from 'src/app/commonPages/confirmDialog/confirmDialog.page';

@Component({
  selector: 'app-score-board',
  templateUrl: 'scoreBoard.page.html',
  styleUrls: ['scoreBoard.page.scss'],
})
export class ScoreBoardPage implements OnInit {

  displayedColumns: string[] = [];
  players: string[] = [];
  dataSource: MatTableDataSource<Round> = new MatTableDataSource<Round>();

  constructor(public dialog: MatDialog) {
  }

  // Should set it up so that it is like the example on mat table
  // [{"Joe": 15, "Abby": 22},
  //  {"Joe": 12, "Abby": 18}]
  // And then put the total at the bottom

  ngOnInit(): void {
    const scoreBoardData = localStorage.getItem('scoreBoardData');
    if (scoreBoardData) {
      this.dataSource.data = JSON.parse(scoreBoardData);
      if (this.dataSource.data.length > 0) {
        this.displayedColumns.push('labels');
        for (const key of Object.keys(this.dataSource.data[0])) {
          this.players.push(key);
          this.displayedColumns.push(key);
        }
      }
    }
  }

  getTotal = (player: string) => {
    if (player === 'players') {
      return 'Total';
    }
    return this.dataSource.data.map(p => p[player]).reduce((acc, value) => Number(acc) + Number(value), 0);
  };

  getPlayerScores = (player: string): number[] => {
    let playerScores: number[] = [];
    playerScores = this.dataSource.data.map(p => p[player]);
    return playerScores;
  };

  addPlayer = () => {
    const dialogRef = this.dialog.open(EditPlayerDialogPage, {
      width: '90%',
      height: 'auto',
      data: {
        players: this.players,
        rounds: this.dataSource.data.length,
        edit: false
      },
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        if (!this.displayedColumns.includes('labels')) {
          this.displayedColumns.push('labels');
        }
        this.players.push(result.playerName);
        this.displayedColumns.push(result.playerName);
        let i = 0;
        if (result.roundScores) {
          for (const roundScore of result.roundScores) {
            this.dataSource.data[i][result.playerName] = roundScore.score;
            i++;
          }
        }
        if (result.addAnother) {
          this.addPlayer();
        }
        this.saveData();
      }
    });
  };

  editPlayer = (player: string) => {
    const playerScores: number[] = this.getPlayerScores(player);
    const dialogRef = this.dialog.open(EditPlayerDialogPage, {
      width: '90%',
      height: 'auto',
      data: {
        playerName: player,
        players: this.players,
        scores: playerScores,
        rounds: this.dataSource.data.length,
        edit: true
      },
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        if (result.deletePlayer) {
          this.players.splice(this.players.indexOf(result.playerName), 1);
          this.displayedColumns.splice(this.displayedColumns.indexOf(result.playerName), 1);
          if (this.players.length === 0) {
            this.displayedColumns = [];
            this.dataSource.data = [];
          }
          let i = 0;
          if (result.roundScores) {
            for (const roundScore of result.roundScores) {
              delete this.dataSource.data[i][result.playerName];
              i++;
            }
          }
          this.saveData();
        } else {
          const oldPlayerIndex = this.players.indexOf(result.oldPlayerName);
          const oldPlayerIndexColumn = this.displayedColumns.indexOf(result.oldPlayerName);
          this.players[oldPlayerIndex] = result.playerName;
          this.displayedColumns[oldPlayerIndexColumn] = result.playerName;
          let i = 0;
          if (result.roundScores) {
            for (const roundScore of result.roundScores) {
              delete this.dataSource.data[i][result.playerName];
              this.dataSource.data[i][result.playerName] = roundScore.score;
              i++;
            }
          }
          this.saveData();
        }
      }
    });
  };

  addRound = () => {
    const dialogRef = this.dialog.open(AddRoundDialogPage, {
      width: '90%',
      height: 'auto',
      data: {
        players: this.players
      },
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        if (result.round) {
          const data = this.dataSource.data;
          data.push(result.round);
          this.dataSource.data = data;
          this.saveData();
        }
      }
    });
  };

  newGame = () => {
    const dialogRef = this.dialog.open(ConfirmDialogPage, {
      width: '90%',
      height: 'auto',
      data: {
        message: 'Are you sure you want to create a new game?'
      },
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.players = [];
        this.displayedColumns = [];
        this.dataSource.data = [];
        this.saveData();
      }
    });
  };

  saveData = () => {
    localStorage.setItem('scoreBoardData', JSON.stringify(this.dataSource.data));
  };
}
