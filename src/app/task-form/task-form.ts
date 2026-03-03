import { Component, EventEmitter, Output, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-form.html'
})
export class TaskFormComponent implements AfterViewInit {

  @Output() taskAdded = new EventEmitter<string>();
  @ViewChild('taskInput') input!: ElementRef;

  
  ngAfterViewInit() {
    this.input.nativeElement.focus();
  }

  add(value: string) {
    if (!value.trim()) return;
    this.taskAdded.emit(value);
    this.input.nativeElement.value = '';
  }
}