package com.todoapp.util;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Component;

@Component
public class JsonLog {

  private final ObjectMapper objectMapper;

  public JsonLog(ObjectMapper objectMapper) {
    this.objectMapper = objectMapper;
  }

  /** Serialize object/list sang JSON cho log; lỗi thì fallback {@link String#valueOf}. */
  public String toJson(Object value) {
    if (value == null) {
      return "null";
    }
    try {
      return objectMapper.writeValueAsString(value);
    } catch (JsonProcessingException e) {
      return String.valueOf(value);
    }
  }
}
