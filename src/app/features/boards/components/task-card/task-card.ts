import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../../models/task.model';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-task-card',
  standalone: true,
  templateUrl: './task-card.html',
  styleUrls: ['./task-card.scss'],
  imports: [MatCardModule, MatIconModule]
})
export class TaskCardComponent {
  @Input() task!: Task;

  @Output() delete = new EventEmitter<string>();

  onDelete() {
    this.delete.emit(this.task.id);
  }
}