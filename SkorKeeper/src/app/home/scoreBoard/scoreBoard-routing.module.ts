import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ScoreBoardPage } from './scoreBoard.page';

const routes: Routes = [
  {
    path: '',
    component: ScoreBoardPage,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ScoreBoardPageRoutingModule {}
