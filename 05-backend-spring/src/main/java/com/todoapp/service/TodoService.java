package com.todoapp.service;

import com.todoapp.dto.CreateTodoRequest;
import com.todoapp.dto.PatchTodoRequest;
import com.todoapp.dto.TodoResponse;
import com.todoapp.entity.Todo;
import com.todoapp.repository.TodoRepository;
import com.todoapp.util.JsonLog;
import java.util.List;
import java.util.UUID;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class TodoService {

  private static final Logger log = LoggerFactory.getLogger(TodoService.class);

  private final TodoRepository todoRepository;
  private final JsonLog jsonLog;

  public TodoService(TodoRepository todoRepository, JsonLog jsonLog) {
    this.todoRepository = todoRepository;
    this.jsonLog = jsonLog;
  }

  @Transactional(readOnly = true)
  public List<TodoResponse> list() {
    List<TodoResponse> items =
        todoRepository.findAllByOrderByCreatedAtDesc().stream().map(this::toResponse).toList();
    log.info("list todos: count={}, items={}", items.size(), jsonLog.toJson(items));
    return items;
  }

  @Transactional
  public TodoResponse create(CreateTodoRequest body) {
    log.info("create todo request: {}", jsonLog.toJson(body));
    String title = body.getTitle() == null ? "" : body.getTitle().trim();
    if (title.isEmpty()) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "title is required");
    }
    boolean completed = Boolean.TRUE.equals(body.getCompleted());
    Todo todo = new Todo();
    todo.setTitle(title);
    todo.setCompleted(completed);
    Todo saved = todoRepository.save(todo);
    TodoResponse response = toResponse(saved);
    log.info("create todo response: {}", jsonLog.toJson(response));
    return response;
  }

  @Transactional
  public TodoResponse update(UUID id, PatchTodoRequest body) {
    log.info("update todo id={} request: {}", id, jsonLog.toJson(body));
    Todo todo =
        todoRepository
            .findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "not found"));
    if (body.getTitle() != null) {
      String next = body.getTitle().trim();
      if (!next.isEmpty()) {
        todo.setTitle(next);
      }
    }
    if (body.getCompleted() != null) {
      todo.setCompleted(body.getCompleted());
    }
    Todo updated = todoRepository.save(todo);
    TodoResponse response = toResponse(updated);
    log.info("update todo response: {}", jsonLog.toJson(response));
    return response;
  }

  @Transactional
  public TodoResponse toggleCompleted(UUID id) {
    Todo todo =
        todoRepository
            .findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "not found"));
    todo.setCompleted(!todo.isCompleted());
    TodoResponse response = toResponse(todoRepository.save(todo));
    log.info("toggle todo: {}", jsonLog.toJson(response));
    return response;
  }

  @Transactional
  public void delete(UUID id) {
    if (!todoRepository.existsById(id)) {
      throw new ResponseStatusException(HttpStatus.NOT_FOUND, "not found");
    }
    todoRepository.deleteById(id);
    log.info("delete todo: id={}", id);
  }

  private TodoResponse toResponse(Todo t) {
    return new TodoResponse(
        t.getId().toString(),
        t.getTitle(),
        t.isCompleted(),
        t.getCreatedAt().toString());
  }
}
