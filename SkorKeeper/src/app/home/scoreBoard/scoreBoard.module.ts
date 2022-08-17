import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { ScoreBoardPage } from './scoreBoard.page';

import { ScoreBoardPageRoutingModule } from './scoreBoard-routing.module';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ScoreBoardPageRoutingModule,
    MatTableModule,
    MatButtonModule
  ],
  declarations: [ScoreBoardPage]
})
export class ScoreBoardPageModule {}
