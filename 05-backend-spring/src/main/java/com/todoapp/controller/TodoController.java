package com.todoapp.controller;

import com.todoapp.dto.CreateTodoRequest;
import com.todoapp.dto.PatchTodoRequest;
import com.todoapp.dto.TodoResponse;
import com.todoapp.service.TodoService;
import java.util.List;
import java.util.UUID;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/todos")
public class TodoController {

  private static final Logger log = LoggerFactory.getLogger(TodoController.class);

  private final TodoService todoService;

  public TodoController(TodoService todoService) {
    this.todoService = todoService;
  }

  @GetMapping
  public List<TodoResponse> list() {
    log.info("API GET /api/todos");
    return todoService.list();
  }

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public TodoResponse create(@RequestBody CreateTodoRequest body) {
    log.info("API POST /api/todos");
    return todoService.create(body);
  }

  @PatchMapping("/{id}")
  public TodoResponse patch(@PathVariable UUID id, @RequestBody PatchTodoRequest body) {
    log.info("API PATCH /api/todos/{}", id);
    return todoService.update(id, body);
  }

  @DeleteMapping("/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void delete(@PathVariable UUID id) {
    log.info("API DELETE /api/todos/{}", id);
    todoService.delete(id);
  }
}
