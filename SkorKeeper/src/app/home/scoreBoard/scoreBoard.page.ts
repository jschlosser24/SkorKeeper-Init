import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-score-board',
  templateUrl: 'scoreBoard.page.html',
  styleUrls: ['scoreBoard.page.scss'],
})
export class ScoreBoardPage implements OnInit {

  displayedColumns: string[] = [];
  players: string[] = [];
  dataSource: MatTableDataSource<any> = new MatTableDataSource<any>();

  constructor() {
    this.displayedColumns = ['labels', 'joe', 'abby'];
    this.players = ['joe', 'abby'];
    this.dataSource = new MatTableDataSource<any>([{joe: 12, abby: 22}, {joe: 15, abby: 30}]);
  }

  // Should set it up so that it is like the example on mat table
  // [{"Joe": 15, "Abby": 22},
  //  {"Joe": 12, "Abby": 18}]
  // And then put the total at the bottom

  ngOnInit(): void {

  }

  getTotal(player: string) {
    if (player === 'players') {
      return 'Total';
    }
    return this.dataSource.data.map(p => p[player]).reduce((acc, value) => acc + value, 0);
  }

  // For when you add a player with the same name then throw an error message and make them enter a new name.

}
