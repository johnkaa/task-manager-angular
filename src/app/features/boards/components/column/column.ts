import { CdkDropList, CdkDrag, CdkDragDrop } from '@angular/cdk/drag-drop';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Task, TaskStatus } from '../../models/task.model';
import { TaskCardComponent } from '../task-card/task-card';
import { NgFor } from '@angular/common';
import { TaskDropEvent } from '../../models/task-drop.model';

@Component({
  selector: 'app-column',
  standalone: true,
  templateUrl: './column.html',
  styleUrls: ['./column.scss'],
  imports: [CdkDropList, CdkDrag, TaskCardComponent, NgFor],
})
export class ColumnComponent {
  @Input() title!: string;
  @Input() status!: TaskStatus;
  @Input() tasks: Task[] = [];

  @Output() taskDropped = new EventEmitter<TaskDropEvent>();

  @Output() taskDeleted = new EventEmitter<string>();

  get filteredTasks() {
    return this.tasks
      .filter(t => t.status === this.status)
      .sort((a, b) => a.order - b.order);
  }

onDrop(event: CdkDragDrop<Task[]>) {
  const task = event.item.data;

  const previousStatus = event.previousContainer.id as TaskStatus;
  const newStatus = event.container.id as TaskStatus;

  this.taskDropped.emit({
    taskId: task.id,
    previousStatus,
    newStatus,
    previousIndex: event.previousIndex,
    newIndex: event.currentIndex,
  });
}

  onDelete(taskId: string) {
    this.taskDeleted.emit(taskId);
  }
}