import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TaskService } from 'src/app/core/services/task.service';

@Component({
  selector: 'app-task-create',
  templateUrl: './task-create.component.html',
  styleUrls: ['./task-create.component.scss']
})
export class TaskCreateComponent {
  title = '';
  priority = 'medium';

  constructor(private taskService: TaskService, private router: Router) {}

  saveTask() {
    this.taskService.addTask({
      id: Date.now().toString(),
      title: this.title,
      status: 'todo',
      priority: this.priority,
      createdAt: new Date(),
    } as any);
    this.router.navigate(['/tasks/task-list']);
  }
}
