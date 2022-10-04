import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { SpinnerPage } from './spinner.page';

import { SpinnerPageRoutingModule } from './spinner-routing.module';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SpinnerPageRoutingModule,
    MatButtonModule,
    MatInputModule,
    MatIconModule
  ],
  declarations: [SpinnerPage]
})
export class SpinnerPageModule {}
