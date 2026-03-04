package cl.test.usermanager.exception;

import cl.test.usermanager.dto.ErrorResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;
import java.util.stream.Collectors;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(UsuarioNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(UsuarioNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
            .body(build("USUARIO_NO_ENCONTRADO", ex.getMessage()));
    }

    @ExceptionHandler(UsuarioConflictException.class)
    public ResponseEntity<ErrorResponse> handleConflict(UsuarioConflictException ex) {
        return ResponseEntity.status(HttpStatus.CONFLICT)
            .body(build("CONFLICTO_DATOS", ex.getMessage()));
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleValidation(MethodArgumentNotValidException ex) {
        String msg = ex.getBindingResult().getFieldErrors().stream()
            .map(FieldError::getDefaultMessage)
            .collect(Collectors.joining("; "));
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
            .body(build("DATOS_INVALIDOS", msg));
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleGeneric(Exception ex) {
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
            .body(build("ERROR_INTERNO", "Ocurrió un error inesperado en el servidor"));
    }

    private ErrorResponse build(String codigo, String mensaje) {
        return ErrorResponse.builder()
            .codigo(codigo)
            .mensaje(mensaje)
            .timestamp(LocalDateTime.now())
            .build();
    }
}
