import { Component, Input, Output, EventEmitter } from '@angular/core'
import { Task } from '../../models/task'

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html'
})
export class TaskListComponent {

  @Input() tasks: Task[] = []
  @Output() deleteTask = new EventEmitter<number>()

  remove(id: number) {
    this.deleteTask.emit(id)
  }

}