import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { EditPlayerDialogPage } from './editPlayerDialog.page';

import { EditPlayerDialogPageRoutingModule } from './editPlayerDialog-routing.module';
import { MatDialogModule } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonService } from '../../utils/common.service';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EditPlayerDialogPageRoutingModule,
    MatDialogModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  declarations: [EditPlayerDialogPage],
  providers: [CommonService]
})
export class EditPlayerDialogPageModule {}
