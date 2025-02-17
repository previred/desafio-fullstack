package com.example.prueba.controller;

import com.example.prueba.models.RequestUsuarioDTO;
import com.example.prueba.models.ResponseStatusDTO;
import com.example.prueba.models.ResponseUsuarioDTO;
import com.example.prueba.service.IUserService;
import com.example.prueba.service.UserServiceImpl;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/usuarios")
@Tag(name = "Usuarios", description = "API para la gestión de usuarios")
public class UserController {

    private final IUserService userService;

    public UserController(UserServiceImpl userService) {
        this.userService = userService;
    }

    @PostMapping("/crear")
    @Operation(
            summary = "Crear un nuevo usuario",
            description = "Registra un nuevo usuario en la base de datos.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "Usuario creado correctamente", content = @Content(schema = @Schema(implementation = ResponseUsuarioDTO.class))),
                    @ApiResponse(responseCode = "400", description = "Error en la validación de los datos"),
                    @ApiResponse(responseCode = "500", description = "Error interno del servidor")
            }
    )
    public ResponseEntity<ResponseUsuarioDTO> createUser(@RequestBody RequestUsuarioDTO usuarioDTO) {
        return ResponseEntity.ok(userService.createUser(usuarioDTO));
    }

    @GetMapping("/obtener/all")
    @Operation(
            summary = "Obtener la lista de usuarios",
            description = "Devuelve una lista con todos los usuarios registrados en la base de datos.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "Lista obtenida correctamente"),
                    @ApiResponse(responseCode = "500", description = "Error interno del servidor")
            }
    )
    public ResponseEntity<List<ResponseUsuarioDTO>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @GetMapping("/obtener/{rut}")
    @Operation(
            summary = "Obtener un usuario por RUT",
            description = "Busca y devuelve un usuario basado en su RUT.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "Usuario encontrado"),
                    @ApiResponse(responseCode = "404", description = "Usuario no encontrado")
            }
    )
    public ResponseEntity<ResponseUsuarioDTO> getUserByRut(
            @Parameter(description = "RUT del usuario a buscar", example = "12345678-9") @PathVariable String rut) {
        return ResponseEntity.ok(userService.getUserByRut(rut));
    }

    @PutMapping("/actualizar")
    @Operation(
            summary = "Actualizar un usuario",
            description = "Actualiza los datos de un usuario existente basado en su RUT.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "Usuario actualizado correctamente"),
                    @ApiResponse(responseCode = "400", description = "Error en la validación de los datos"),
                    @ApiResponse(responseCode = "404", description = "Usuario no encontrado")
            }
    )
    public ResponseEntity<ResponseUsuarioDTO> updateUser(
            @Parameter(description = "RUT del usuario a actualizar", example = "12345678-9")
            @RequestBody RequestUsuarioDTO usuarioDTO) {
        return ResponseEntity.ok(userService.updateUser(usuarioDTO));
    }

    @DeleteMapping("/eliminar/{rut}")
    @Operation(
            summary = "Eliminar un usuario",
            description = "Elimina un usuario basado en su RUT.",
            responses = {
                    @ApiResponse(responseCode = "204", description = "Usuario eliminado correctamente"),
                    @ApiResponse(responseCode = "404", description = "Usuario no encontrado")
            }
    )
    public ResponseEntity<ResponseStatusDTO> deleteUser(
            @Parameter(description = "RUT del usuario a eliminar", example = "12345678-9") @PathVariable String rut) {
        ResponseStatusDTO res = userService.deleteUser(rut);
        return ResponseEntity.ok(res);
    }
}
