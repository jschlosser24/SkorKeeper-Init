import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { SpinnerPage } from './spinner.page';

import { SpinnerPageRoutingModule } from './spinner-routing.module';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { AlertDialogPageModule } from 'src/app/commonPages/alertDialog/alertDialog.module';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SpinnerPageRoutingModule,
    MatButtonModule,
    MatInputModule,
    MatIconModule,
    MatListModule,
    AlertDialogPageModule
  ],
  declarations: [SpinnerPage]
})
export class SpinnerPageModule {}
