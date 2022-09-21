import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddRoundDialogPage } from './addRoundDialog.page';

const routes: Routes = [
  {
    path: '',
    component: AddRoundDialogPage,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AddRoundDialogPageRoutingModule {}
