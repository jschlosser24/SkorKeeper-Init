import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FlipCoinPage } from './flipCoin.page';

const routes: Routes = [
  {
    path: '',
    component: FlipCoinPage,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FlipCoinPageRoutingModule {}
