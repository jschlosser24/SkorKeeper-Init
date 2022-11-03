import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

export interface AlertData {
  message: string;
  contentString: string;
  contentList: string[];
}

@Component({
  selector: 'app-alert-dialog',
  templateUrl: 'alertDialog.page.html',
  styleUrls: ['alertDialog.page.scss'],
})
export class AlertDialogPage implements OnInit {

  alertText = '';
  alertContent = '';
  alertContentList: string[] = [];

  constructor(private dialogRef: MatDialogRef<AlertDialogPage>,
    @Inject(MAT_DIALOG_DATA) public data: AlertData) {
      this.alertText = data.message;
      this.alertContent = data.contentString;
      this.alertContentList = data.contentList;
    }

  ngOnInit(): void {}

  confirm = (): void => {
    this.dialogRef.close();
  };
}
