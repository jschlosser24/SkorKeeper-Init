import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { FlipCoinPage } from './home/flipCoin/flipCoin.page';
import { HomePage } from './home/home.page';
import { ScoreBoardPage } from './home/scoreBoard/scoreBoard.page';
import { SpinnerPage } from './home/spinner/spinner.page';
import { TimerPage } from './home/timer/timer.page';

const routes: Routes = [
  {
    path: 'home',
    component: HomePage,
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: 'scoreBoard',
    component: ScoreBoardPage,
    loadChildren: () => import('./home/scoreBoard/scoreBoard.module').then( m => m.ScoreBoardPageModule)
  },
  {
    path: 'flipCoin',
    component: FlipCoinPage,
    loadChildren: () => import('./home/flipCoin/flipCoin.module').then( m => m.FlipCoinPageModule)
  },
  {
    path: 'spinner',
    component: SpinnerPage,
    loadChildren: () => import('./home/spinner/spinner.module').then( m => m.SpinnerPageModule)
  },
  {
    path: 'timer',
    component: TimerPage,
    loadChildren: () => import('./home/timer/timer.module').then( m => m.TimerPageModule)
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
