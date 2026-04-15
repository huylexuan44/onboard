package com.todoapp.controller;

import com.todoapp.dto.CreateTodoRequest;
import com.todoapp.service.TodoService;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

@Controller
@RequestMapping("/mvc/todos")
public class TodoMvcController {

  private final TodoService todoService;

  public TodoMvcController(TodoService todoService) {
    this.todoService = todoService;
  }

  @GetMapping
  public String list(Model model) {
    model.addAttribute("todos", todoService.list());
    return "mvc/todos";
  }

  @PostMapping
  public String create(
      @RequestParam(required = false, defaultValue = "") String title, RedirectAttributes redirect) {
    String trimmed = title.trim();
    if (trimmed.isEmpty()) {
      redirect.addFlashAttribute("error", "title is required");
      return "redirect:/mvc/todos";
    }
    CreateTodoRequest body = new CreateTodoRequest();
    body.setTitle(trimmed);
    todoService.create(body);
    return "redirect:/mvc/todos";
  }

  @PostMapping("/{id}/toggle")
  public String toggle(@PathVariable UUID id, RedirectAttributes redirect) {
    try {
      todoService.toggleCompleted(id);
    } catch (ResponseStatusException ex) {
      if (ex.getStatusCode().equals(HttpStatus.NOT_FOUND)) {
        redirect.addFlashAttribute("error", "not found");
      } else {
        throw ex;
      }
    }
    return "redirect:/mvc/todos";
  }

  @PostMapping("/{id}/delete")
  public String delete(@PathVariable UUID id, RedirectAttributes redirect) {
    try {
      todoService.delete(id);
    } catch (ResponseStatusException ex) {
      if (ex.getStatusCode().equals(HttpStatus.NOT_FOUND)) {
        redirect.addFlashAttribute("error", "not found");
      } else {
        throw ex;
      }
    }
    return "redirect:/mvc/todos";
  }
}
