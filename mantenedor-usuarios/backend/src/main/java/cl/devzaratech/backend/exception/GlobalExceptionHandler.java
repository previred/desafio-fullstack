package cl.devzaratech.backend.exception;

import jakarta.validation.ConstraintViolationException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.io.IOException;
import java.text.ParseException;

import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicInteger;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(IOException.class)
    public ResponseEntity<Map<String, String>> handleIOException(IOException ex) {
        Map<String, String> errorResponse = new HashMap<>();
        errorResponse.put("error", ex.getMessage());
        return new ResponseEntity<>(errorResponse, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String, Object>> handleGeneralException(Exception ex) {
        List<String> errorDetails = Arrays.asList("Ha ocurrido un error inesperado: " + ex.getMessage());
        Map<String, Object> response = new HashMap<>();
        response.put("error", "Error interno en el servidor");
        response.put("details", ex.getMessage());
        return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
    }


    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, Object>> handleValidationExceptions(MethodArgumentNotValidException ex) {
        Map<String, Object> response = new HashMap<>();

        // Tomamos el primer error de validacion encontrado

        Map<String, String> errors = new HashMap<>();

        AtomicInteger counter = new AtomicInteger(1); ; // Comienza el contador en 1 o 0 segun lo necesites
        ex.getBindingResult().getAllErrors().forEach((error) -> {
            String fieldName = "Error " + counter.getAndIncrement();// Concatenamos el contador para numerar los errores;
            String errorMessage = error.getDefaultMessage();
            errors.put(fieldName, errorMessage);
        });

        response.put("error", "Validacion fallida");
        response.put("details", errors);

        return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(ConstraintViolationException.class)
    public ResponseEntity<Map<String, Object>> handleValidationExceptions(ConstraintViolationException ex) {
        Map<String, Object> response = new HashMap<>();
        response.put("error", "Validacion fallida por campos que no cumplen con integridad de datos en capa de persistencia");
        response.put("details", ex.getMessage());
        return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<Map<String, String>> handleDuplicateKeyException(DataIntegrityViolationException ex) {
        Map<String, String> response = new HashMap<>();

        // Extraer el mensaje interno de SQL
        String message = ex.getRootCause() != null ? ex.getRootCause().getMessage() : ex.getMessage();

        // Buscar si la restriccion violada es de RUT o de correo
        if (message.contains("USUARIOS(CORREO_ELECTRONICO")) {
            response.put("error", "El correo electronico ya esta registrado.");
        } else if (message.contains("USUARIOS(RUT")) {
            response.put("error", "El RUT ya esta registrado.");
        } else {
            response.put("error", "Error de integridad en la base de datos.");
        }

        return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
    }

    // Captura errores de parseo de datos
    @ExceptionHandler(ParseException.class)
    public ResponseEntity<Map<String, String>> handleParseException(ParseException ex) {
        Map<String, String> response = new HashMap<>();
        response.put("error", ex.getMessage());
        response.put("details", ex.getMessage());
        return ResponseEntity.badRequest().body(response);
    }
}
