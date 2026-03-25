import { TaskStatus } from "./task.model";

export interface TaskDropEvent {
  taskId: string;
  previousStatus: TaskStatus;
  newStatus: TaskStatus;
  previousIndex: number;
  newIndex: number;
} 