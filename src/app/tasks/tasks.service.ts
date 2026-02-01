import { Injectable } from "@angular/core";
import { dummyTasks } from "../dummy-tasks";
import { type NewTask } from "./task/task.model";

@Injectable({ providedIn: 'root' })
export class TasksService {
  private tasks = dummyTasks;

  getUserTasks(userId: string) {
    return this.tasks.filter((t) => userId === t.userId);
  }

  addTask(taskData: NewTask, userId: string) {
    this.tasks.unshift({
      id: new Date().getTime().toString(),
      userId: userId,
      title: taskData.title,
      summary: taskData.summary,
      dueDate: taskData.dueDate
    });
  }

  removeTask(id: string) {
    this.tasks = this.tasks.filter((t) => t.id !== id)
  }
}