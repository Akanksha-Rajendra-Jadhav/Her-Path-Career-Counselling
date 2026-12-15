package com.herpath.web;

import org.springframework.http.*;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

public class ApiException extends RuntimeException {
    public final HttpStatus status;
    public ApiException(HttpStatus status, String message) { super(message); this.status = status; }

    @RestControllerAdvice
    public static class Handler {
        @ExceptionHandler(ApiException.class)
        ResponseEntity<Map<String, String>> api(ApiException e) { return ResponseEntity.status(e.status).body(Map.of("message", e.getMessage())); }

        @ExceptionHandler(MethodArgumentNotValidException.class)
        ResponseEntity<Map<String, String>> invalid(MethodArgumentNotValidException e) {
            String m = e.getBindingResult().getFieldErrors().stream().findFirst().map(f -> f.getDefaultMessage()).orElse("Invalid request.");
            return ResponseEntity.badRequest().body(Map.of("message", m));
        }
    }
}
