package com.sebastianruiz.user_api.controller;

import com.sebastianruiz.user_api.dto.ApiResponseDTO;
import com.sebastianruiz.user_api.dto.UserRequestDTO;
import com.sebastianruiz.user_api.dto.UserResponseDTO;
import com.sebastianruiz.user_api.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
@Tag(name = "Users", description = "Operaciones CRUD para el mantenedor de usuarios")
public class UserController {

    private final UserService userService;

    @PostMapping
    @Operation(summary = "Crear usuario")
    public ResponseEntity<ApiResponseDTO<UserResponseDTO>> create(@Valid @RequestBody UserRequestDTO dto) {
        UserResponseDTO created = userService.create(dto);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponseDTO.success("Usuario creado exitosamente", 201, created));
    }

    @GetMapping
    @Operation(summary = "Obtener todos los usuarios")
    public ResponseEntity<ApiResponseDTO<List<UserResponseDTO>>> findAll() {
        return ResponseEntity.ok(
                ApiResponseDTO.success("Usuarios listados exitosamente", 200, userService.findAll()));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Obtener usuario por ID")
    public ResponseEntity<ApiResponseDTO<UserResponseDTO>> findById(@PathVariable Long id) {
        return ResponseEntity.ok(
                ApiResponseDTO.success("Usuario encontrado", 200, userService.findById(id)));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Actualizar usuario")
    public ResponseEntity<ApiResponseDTO<UserResponseDTO>> update(@PathVariable Long id,
            @Valid @RequestBody UserRequestDTO dto) {
        return ResponseEntity.ok(
                ApiResponseDTO.success("Usuario actualizado exitosamente", 200, userService.update(id, dto)));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Eliminar usuario")
    public ResponseEntity<ApiResponseDTO<Void>> delete(@PathVariable Long id) {
        userService.delete(id);
        return ResponseEntity.ok(
                ApiResponseDTO.success("Usuario eliminado exitosamente", 200, null));
    }
}