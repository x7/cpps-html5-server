package org.awesome.routes.admin;

import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.Map;

@RestControllerAdvice
public class AdminErrorHandler {
    @ExceptionHandler(AdminException.class)
    public ResponseEntity<?> sendError(AdminException error) {
        return ResponseEntity.status(error.getStatus()).cacheControl(CacheControl.noStore()).body(Map.of("error", error.getMessage()));
    }
}
