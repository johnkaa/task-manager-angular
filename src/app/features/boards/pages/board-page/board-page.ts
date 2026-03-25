import { Component } from '@angular/core';
import { BoardStore } from '../../store/board.store';
import { Task, TaskStatus } from '../../models/task.model';
import { MatDialog } from '@angular/material/dialog';
import { TaskFormComponent } from '../../components/task-form/task-form';
import { ColumnComponent } from '../../components/column/column';
import { MatButtonModule } from '@angular/material/button';
import { TaskDropEvent } from '../../models/task-drop.model';

@Component({
  selector: 'app-board-page',
  standalone: true,
  templateUrl: './board-page.html',
  styleUrls: ['./board-page.scss'],
  providers: [BoardStore],
  imports: [ColumnComponent, MatButtonModule]
})
export class BoardPageComponent {
  constructor(
    public store: BoardStore,
    private dialog: MatDialog
  ) {}

  openCreateTask() {
    const ref = this.dialog.open(TaskFormComponent, {
      width: '400px',
      panelClass: "custom-dialog"
    });

    ref.afterClosed().subscribe(result => {
      if (result) {
        this.store.addTask(result);
      }
    });
  }

  onTaskDrop(event: TaskDropEvent) {
  if (event.previousStatus === event.newStatus) {
    // reorder внутри колонки
    this.store.reorderTasks(
      event.newStatus,
      event.previousIndex,
      event.newIndex
    );
  } else {
    // перемещение между колонками
    this.store.moveTask(
      event.taskId,
      event.newStatus,
      event.newIndex
    );
  }
}
onTaskDelete(taskId: string) {
  this.store.removeTask(taskId);
}
}