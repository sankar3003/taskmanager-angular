import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TasksComponent } from './tasks.component';
import { TaskCreateComponent } from './task-create/task-create.component';
import { TaskListComponent } from './task-list/task-list.component';
import { TaskDetailComponent } from './task-detail/task-detail.component';

const routes: Routes = [

  { path: '', component: TasksComponent,
    children:[
{ path: 'task-create', component: TaskCreateComponent },
{ path: 'task-list', component: TaskListComponent },
{ path: 'task-detail', component: TaskDetailComponent },
 { path: '', redirectTo: 'task-create', pathMatch: 'full' },
    ]
   },



];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TasksRoutingModule { }
