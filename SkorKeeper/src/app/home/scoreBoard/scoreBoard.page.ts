import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { AddPlayerDialogPage } from './addPlayerDialog/addPlayerDialog.page';
import { MatDialog } from '@angular/material/dialog';
import { EditPlayerDialogPage } from './editPlayerDialog/editPlayerDialog.page';

@Component({
  selector: 'app-score-board',
  templateUrl: 'scoreBoard.page.html',
  styleUrls: ['scoreBoard.page.scss'],
})
export class ScoreBoardPage implements OnInit {

  displayedColumns: string[] = [];
  players: string[] = [];
  dataSource: MatTableDataSource<any> = new MatTableDataSource<any>();

  constructor(public dialog: MatDialog) {
    this.displayedColumns = ['labels'];
  }

  // Should set it up so that it is like the example on mat table
  // [{"Joe": 15, "Abby": 22},
  //  {"Joe": 12, "Abby": 18}]
  // And then put the total at the bottom

  ngOnInit(): void {

  }

  getTotal = (player: string) => {
    if (player === 'players') {
      return 'Total';
    }
    return this.dataSource.data.map(p => p[player]).reduce((acc, value) => acc + value, 0);
  };

  getPlayerScores = (player: string): number[] => {
    let playerScores: number[] = [];
    playerScores = this.dataSource.data.map(p => p[player]);
    return playerScores;
  };

  addPlayer = () => {
    const dialogRef = this.dialog.open(AddPlayerDialogPage, {
      width: '90%',
      height: 'auto',
      data: {
        players: this.players,
        rounds: this.dataSource.data.length
      },
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('Add player was closed');
      if (result) {
        this.players.push(result.playerName);
        this.displayedColumns.push(result.playerName);
        let i = 0;
        if (result.scores) {
          for (const score of result.scores) {
            this.dataSource.data[i][result.playerName] = score;
            i++;
          }
        }
      }
    });
  };

  editPlayerName = (player: string) => {
    const playerScores: number[] = this.getPlayerScores(player);
    const dialogRef = this.dialog.open(EditPlayerDialogPage, {
      width: '90%',
      height: 'auto',
      data: {
        playerName: player,
        players: this.players,
        scores: playerScores
      },
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('Edit player was closed');
      if (result) {
        if (result.deletePlayer) {
          this.players.splice(this.players.indexOf(result.playerName), 1);
          this.displayedColumns.splice(this.displayedColumns.indexOf(result.playerName), 1);
          let i = 0;
          if (result.scores) {
            for (const score of result.scores) {
              delete this.dataSource.data[i][result.playerName];
              i++;
            }
          }
        } else {
          const oldPlayerIndex = this.players.indexOf(result.oldPlayerName);
          const oldPlayerIndexColumn = this.displayedColumns.indexOf(result.oldPlayerName);
          this.players[oldPlayerIndex] = result.playerName;
          this.displayedColumns[oldPlayerIndexColumn] = result.playerName;
          let i = 0;
          if (result.scores) {
            for (const score of result.scores) {
              delete this.dataSource.data[i][result.playerName];
              this.dataSource.data[i][result.playerName] = score;
              i++;
            }
          }
        }
      }
    });
  };


}
