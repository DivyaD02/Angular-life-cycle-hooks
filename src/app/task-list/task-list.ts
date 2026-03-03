import {
  Component,
  Input,
  OnChanges,
  DoCheck,
  AfterViewChecked,
  SimpleChanges,
  ElementRef,
  ViewChild
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../app';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-list.html'
})
export class TaskListComponent
  implements OnChanges, DoCheck, AfterViewChecked {

  @Input() tasks: Task[] = [];
  @ViewChild('scrollMe') container!: ElementRef;

  
  ngOnChanges(changes: SimpleChanges) {
    console.log('Tasks changed');
  }

 
  ngDoCheck() {
    console.log('Do cheeck.');
  }

  toggle(task: Task) {
    task.done = !task.done;
  }

 
  ngAfterViewChecked() {
    this.container.nativeElement.scrollTop =
      this.container.nativeElement.scrollHeight;
  }
}