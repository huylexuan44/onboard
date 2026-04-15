package com.todoapp.dto;

public record TodoResponse(String id, String title, boolean completed, String createdAt) {}
