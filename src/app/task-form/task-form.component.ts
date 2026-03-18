import { Component, Output, EventEmitter } from '@angular/core'
import { Task } from '../../models/task'

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html'
})
export class TaskFormComponent {

  title = ''
  priority = 'Media'

  @Output() taskCreated = new EventEmitter<Task>()

  addTask() {

    if(this.title.trim() === '') return

    const newTask: Task = {
      id: Date.now(),
      title: this.title,
      priority: this.priority
    }

    this.taskCreated.emit(newTask)

    this.title = ''
    this.priority = 'Media'
  }

}