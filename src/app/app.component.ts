import { Component } from '@angular/core'
import { Task } from '../models/task'

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {

  tasks: Task[] = []

  addTask(task: Task) {
    this.tasks.push(task)
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter(t => t.id !== id)
  }

}