import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { PickerPage } from './picker.page';

import { PickerPageRoutingModule } from './picker-routing.module';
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
    PickerPageRoutingModule,
    MatButtonModule,
    MatInputModule,
    MatIconModule,
    MatListModule,
    AlertDialogPageModule
  ],
  declarations: [PickerPage]
})
export class PickerPageModule {}
