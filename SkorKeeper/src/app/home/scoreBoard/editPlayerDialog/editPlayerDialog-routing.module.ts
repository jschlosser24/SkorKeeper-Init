import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EditPlayerDialogPage } from './editPlayerDialog.page';

const routes: Routes = [
  {
    path: '',
    component: EditPlayerDialogPage,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EditPlayerDialogPageRoutingModule {}
