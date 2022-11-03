import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AlertDialogPage } from './alertDialog.page';

const routes: Routes = [
  {
    path: '',
    component: AlertDialogPage,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AlertDialogPageRoutingModule {}
