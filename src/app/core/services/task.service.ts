import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Task } from 'src/app/model/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
 private tasks$ = new BehaviorSubject<Task[]>([
    { id: '1', title: 'First Task', status: 'todo', priority: 'high' },
  ]);

  getTasks() {
    return this.tasks$.asObservable();
  }

  addTask(task: Task) {
    this.tasks$.next([...this.tasks$.value, task]);
  }

  updateTask(id: string, updates: Partial<Task>) {
    this.tasks$.next(
      this.tasks$.value.map(t => t.id === id ? { ...t, ...updates } : t)
    );
  }

  deleteTask(id: string) {
    this.tasks$.next(this.tasks$.value.filter(t => t.id !== id));
  }
}
