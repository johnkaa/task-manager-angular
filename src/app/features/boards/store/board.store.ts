import { signal } from '@angular/core';
import { Task, TaskStatus } from '../models/task.model';

const STORAGE_KEY = 'tasks';

const initialTasks: Task[] = [
  { id: '1', title: 'Make UI', status: 'todo', order: 1 },
  { id: '2', title: 'Add drag & drop', status: 'in-progress', order: 1 },
  { id: '3', title: 'Make deployment', status: 'done', order: 1 },
];

export class BoardStore {
  constructor() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      this.tasks.set(JSON.parse(saved));
    }
  }
  tasks = signal<Task[]>(initialTasks);

  private save(tasks: Task[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  addTask(task: Task) {
    this.tasks.update((tasks) => {
      const updated = [...tasks, task];
      this.save(updated);
      return updated;
    });
  }

  private reorderList(list: Task[], from: number, to: number): Task[] {
    const moved = [...list];
    const [item] = moved.splice(from, 1);
    moved.splice(to, 0, item);

    return moved.map((t, index) => ({
      ...t,
      order: index,
    }));
  }

  private applyOrder(tasks: Task[], updatedSubset: Task[]): Task[] {
    const map = new Map(updatedSubset.map((t) => [t.id, t.order]));

    return tasks.map((task) => (map.has(task.id) ? { ...task, order: map.get(task.id)! } : task));
  }

  reorderTasks(status: TaskStatus, from: number, to: number) {
    this.tasks.update((tasks) => {
      const filtered = tasks.filter((t) => t.status === status).sort((a, b) => a.order - b.order);

      const updatedSubset = this.reorderList(filtered, from, to);

      const updated = this.applyOrder(tasks, updatedSubset);

      this.save(updated);
      return updated;
    });
  }

  moveTask(taskId: string, newStatus: TaskStatus, newIndex: number) {
    this.tasks.update((tasks) => {
      let updated = tasks.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t));

      const filtered = updated
        .filter((t) => t.status === newStatus)
        .sort((a, b) => a.order - b.order);

      const itemIndex = filtered.findIndex((t) => t.id === taskId);

      const updatedSubset = this.reorderList(filtered, itemIndex, newIndex);

      updated = this.applyOrder(updated, updatedSubset);

      this.save(updated);
      return updated;
    });
  }

  removeTask(taskId: string) {
    this.tasks.update((tasks) => {
      const updated = tasks.filter((t) => t.id !== taskId);
      this.save(updated);
      return updated;
    });
  }
}
