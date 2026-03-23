import { Injectable } from '@angular/core';
import { Todo } from './todo.model';

@Injectable({ providedIn: 'root' })
export class TodoService {
  private nextId = 1;
  private todos: Todo[] = [];

  getAll(): Todo[] {
    return this.todos;
  }

  add(title: string): void {
    this.todos.push({ id: this.nextId++, title: title.trim(), completed: false, createdAt: new Date() });
  }

  toggle(id: number): void {
    const todo = this.todos.find(t => t.id === id);
    if (todo) todo.completed = !todo.completed;
  }

  update(id: number, title: string): void {
    const todo = this.todos.find(t => t.id === id);
    if (todo) todo.title = title.trim();
  }

  delete(id: number): void {
    this.todos = this.todos.filter(t => t.id !== id);
  }

  clearCompleted(): void {
    this.todos = this.todos.filter(t => !t.completed);
  }

  get activeCount(): number {
    return this.todos.filter(t => !t.completed).length;
  }
}
