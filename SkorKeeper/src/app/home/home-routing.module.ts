import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ScoreBoardPage } from './scoreBoard/scoreBoard.page';
import { HomePage } from './home.page';
import { FlipCoinPage } from './flipCoin/flipCoin.page';

const routes: Routes = [
  {
    path: '',
    component: HomePage,
    children: [
      {path: 'scoreBoard', component: ScoreBoardPage},
      {path: 'flipCoin', component: FlipCoinPage}
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomePageRoutingModule {}
