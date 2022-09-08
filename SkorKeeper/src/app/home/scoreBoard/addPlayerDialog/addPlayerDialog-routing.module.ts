import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddPlayerDialogPage } from './addPlayerDialog.page';

const routes: Routes = [
  {
    path: '',
    component: AddPlayerDialogPage,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AddPlayerDialogPageRoutingModule {}
