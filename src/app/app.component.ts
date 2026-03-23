import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf, NgClass } from '@angular/common';
import { TodoService } from './todo.service';
import { Todo } from './todo.model';

type FilterType = 'all' | 'active' | 'completed';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf, NgClass],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  newTitle = '';
  filter: FilterType = 'all';
  editingId: number | null = null;
  editTitle = '';

  constructor(public todoService: TodoService) {}

  get filteredTodos(): Todo[] {
    const all = this.todoService.getAll();
    if (this.filter === 'active') return all.filter(t => !t.completed);
    if (this.filter === 'completed') return all.filter(t => t.completed);
    return all;
  }

  addTodo(): void {
    if (this.newTitle.trim()) {
      this.todoService.add(this.newTitle);
      this.newTitle = '';
    }
  }

  startEdit(todo: Todo): void {
    this.editingId = todo.id;
    this.editTitle = todo.title;
  }

  saveEdit(id: number): void {
    if (this.editTitle.trim()) {
      this.todoService.update(id, this.editTitle);
    }
    this.editingId = null;
  }

  cancelEdit(): void {
    this.editingId = null;
  }

  setFilter(f: FilterType): void {
    this.filter = f;
  }
}
