import { Component, inject } from '@angular/core';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-task-form',
  standalone: true,
  templateUrl: './task-form.html',
  styleUrls: ['./task-form.scss'],
  imports: [FormsModule, MatInputModule, MatButtonModule, MatDialogModule],
})
export class TaskFormComponent {
  title = '';

  private dialogRef = inject(MatDialogRef<TaskFormComponent>);

  submit() {
    if (!this.title.trim()) return;

    this.dialogRef.close({
      id: Date.now().toString(),
      title: this.title,
      status: 'todo',
      order: Date.now()
    });
  }

  close() {
    this.dialogRef.close();
  }
}