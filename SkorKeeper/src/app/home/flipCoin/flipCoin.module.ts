import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { FlipCoinPage } from './flipCoin.page';

import { FlipCoinPageRoutingModule } from './flipCoin-routing.module';
import { MatButtonModule } from '@angular/material/button';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FlipCoinPageRoutingModule,
    MatButtonModule
  ],
  declarations: [FlipCoinPage]
})
export class FlipCoinPageModule {}
