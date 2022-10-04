import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { TimerPage } from './timer.page';

import { TimerPageRoutingModule } from './timer-routing.module';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { CommonService } from '../utils/common.service';
import { MatIconModule } from '@angular/material/icon';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TimerPageRoutingModule,
    MatButtonModule,
    MatInputModule,
    MatIconModule
  ],
  declarations: [TimerPage],
  providers: [CommonService]
})
export class TimerPageModule {}
