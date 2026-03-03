import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskFormComponent } from './task-form/task-form';
import { TaskListComponent } from './task-list/task-list';
import { CardComponent } from './card/card';

export interface Task {
  title: string;
  done: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TaskFormComponent, TaskListComponent, CardComponent],
  templateUrl: './app.html'
})
export class AppComponent implements OnInit, OnDestroy {

  tasks: Task[] = [];
  timer: any;

  
  ngOnInit() {
    this.tasks = JSON.parse(localStorage.getItem('tasks') || '[]');

    this.timer = setInterval(() => {
      console.log("Running...");
    }, 5000);
  }

  addTask(title: string) {
    this.tasks.push({ title, done: false });
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

 
  ngOnDestroy() {
    clearInterval(this.timer);
  }
}