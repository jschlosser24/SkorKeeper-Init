import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

export interface ConfirmData {
  message: string;
}

@Component({
  selector: 'app-confirm-dialog',
  templateUrl: 'confirmDialog.page.html',
  styleUrls: ['confirmDialog.page.scss'],
})
export class ConfirmDialogPage implements OnInit {

  confirmText: string;

  constructor(private dialogRef: MatDialogRef<ConfirmDialogPage>,
    @Inject(MAT_DIALOG_DATA) public data: ConfirmData) {
      this.confirmText = data.message;
    }

  ngOnInit(): void {}

  confirm = (): void => {
    this.dialogRef.close(true);
  };

  close = (): void => {
    this.dialogRef.close();
  };
}
