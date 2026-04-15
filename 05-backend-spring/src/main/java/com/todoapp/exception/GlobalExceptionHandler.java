package com.todoapp.exception;

import java.util.Map;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.server.ResponseStatusException;

@RestControllerAdvice
public class GlobalExceptionHandler {

  private static final Logger log = LoggerFactory.getLogger(GlobalExceptionHandler.class);

  @ExceptionHandler(ResponseStatusException.class)
  public ResponseEntity<Map<String, String>> handleStatus(ResponseStatusException ex) {
    String reason = ex.getReason() != null ? ex.getReason() : ex.getStatusCode().toString();
    HttpStatusCode status = ex.getStatusCode();
    if (status.is4xxClientError()) {
      log.warn("HTTP {} — {}", status.value(), reason);
    } else {
      log.error("HTTP {} — {}", status.value(), reason);
    }
    return ResponseEntity.status(ex.getStatusCode()).body(Map.of("error", reason));
  }
}
