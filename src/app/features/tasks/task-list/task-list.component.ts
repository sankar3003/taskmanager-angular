import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { TaskService } from 'src/app/core/services/task.service';
import { Task } from 'src/app/model/task.model';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.scss']
})
export class TaskListComponent {
 tasks$!: Observable<Task[]>;

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.tasks$ = this.taskService.getTasks();
  }

  deleteTask(id: string) {
    this.taskService.deleteTask(id);
  }
}
