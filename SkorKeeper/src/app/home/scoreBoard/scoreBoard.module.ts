import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { ScoreBoardPage } from './scoreBoard.page';

import { ScoreBoardPageRoutingModule } from './scoreBoard-routing.module';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule } from '@angular/material/dialog';
import { EditPlayerDialogPageModule } from './editPlayerDialog/editPlayerDialog.module';
import { AddRoundDialogPageModule } from './addRoundDialog/addRoundDialog.module';
import { ConfirmDialogPageModule } from 'src/app/commonPages/confirmDialog/confirmDialog.module';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ScoreBoardPageRoutingModule,
    MatDialogModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    EditPlayerDialogPageModule,
    AddRoundDialogPageModule,
    ConfirmDialogPageModule
  ],
  declarations: [ScoreBoardPage]
})
export class ScoreBoardPageModule {}
