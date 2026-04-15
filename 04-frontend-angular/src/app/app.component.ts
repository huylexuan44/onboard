import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Todo, TodoService } from './todo.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  private readonly todoService = inject(TodoService);

  readonly todos = signal<Todo[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);
  newTitle = '';

  ngOnInit(): void {
    this.loadTodos();
  }

  loadTodos(): void {
    this.loading.set(true);
    this.error.set(null);
    this.todoService.list().subscribe({
      next: (items) => {
        this.todos.set(items);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Không kết nối được API. Chạy backend: npm run dev trong thư mục backend.');
        this.loading.set(false);
      },
    });
  }

  addTodo(): void {
    const title = this.newTitle.trim();
    if (!title) return;
    this.todoService.create(title).subscribe({
      next: (todo) => {
        this.todos.update((list) => [todo, ...list]);
        this.newTitle = '';
        this.error.set(null);
      },
      error: () => this.error.set('Thêm todo thất bại.'),
    });
  }

  toggleTodo(todo: Todo): void {
    this.todoService.update(todo.id, { completed: !todo.completed }).subscribe({
      next: (updated) => {
        this.todos.update((list) => list.map((t) => (t.id === updated.id ? updated : t)));
      },
    });
  }

  removeTodo(id: string): void {
    this.todoService.delete(id).subscribe({
      next: () => {
        this.todos.update((list) => list.filter((t) => t.id !== id));
      },
    });
  }
}
