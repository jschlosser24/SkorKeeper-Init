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
    EditPlayerDialogPageModule,
    AddRoundDialogPageModule
  ],
  declarations: [ScoreBoardPage]
})
export class ScoreBoardPageModule {}
