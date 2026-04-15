import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class TodoService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:3000/api/todos';

  list() {
    return this.http.get<Todo[]>(this.baseUrl);
  }

  create(title: string) {
    return this.http.post<Todo>(this.baseUrl, { title });
  }

  update(id: string, body: Partial<Pick<Todo, 'title' | 'completed'>>) {
    return this.http.patch<Todo>(`${this.baseUrl}/${id}`, body);
  }

  delete(id: string) {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
