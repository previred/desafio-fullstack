package com.example.usercrudapi.dtos.response;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
@AllArgsConstructor
@SuppressWarnings("unused")
public class ErrorDto {
    private int status;
    private String message;
    private List<String> errors;
    private LocalDateTime timestamp;
}
