package com.example.MantenedorDeUsuarios.controller;

import com.example.MantenedorDeUsuarios.dto.UsuarioDTO;
import com.example.MantenedorDeUsuarios.model.Usuario;
import com.example.MantenedorDeUsuarios.service.UsuarioService;
import com.example.MantenedorDeUsuarios.util.ApiResponseOk;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.ExampleObject;
import io.swagger.v3.oas.annotations.tags.Tag;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;

import jakarta.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/v1/usuarios")
@Tag(name = "Usuarios", description = "API para la gestión de usuarios")
@CrossOrigin(origins = "*")
public class UsuarioController {

    @Autowired
    private UsuarioService usuarioService;

    @Operation(summary = "Crear un nuevo usuario")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Usuario creado exitosamente"),
        @ApiResponse(responseCode = "400", description = "Solicitud inválida", content = @Content(
            mediaType = "application/json",
            examples = @ExampleObject(value = "{\"timestamp\":\"2025-02-14T18:12:23.418+00:00\",\"message\":\"Solicitud inválida\",\"details\":\"El campo nombres es obligatorio\",\"path\":\"/api/v1/usuarios\"}")
        ))
        
    })
    @PostMapping
    public Usuario crearUsuario(@Valid @RequestBody UsuarioDTO usuario) {
        return usuarioService.crearUsuario(usuario);
    }

    @Operation(summary = "Obtener todos los usuarios")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Lista de usuarios obtenida exitosamente")
    })
    @GetMapping
    public List<Usuario> obtenerUsuarios() {
        return usuarioService.obtenerUsuarios();
    }

    @Operation(summary = "Obtener un usuario por ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Usuario obtenido exitosamente"),
    })
    @GetMapping("/{id}")
    public Optional<Usuario> obtenerUsuarioPorId(@PathVariable Long id) {
        return usuarioService.obtenerUsuarioPorId(id);
    }

    @Operation(summary = "Actualizar un usuario por ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Usuario actualizado exitosamente"),
        @ApiResponse(responseCode = "400", description = "Solicitud inválida", content = @Content(
            mediaType = "application/json",
            examples = @ExampleObject(value = "{\"timestamp\":\"2025-02-14T18:12:23.418+00:00\",\"message\":\"Solicitud inválida\",\"details\":\"El campo nombres es obligatorio\",\"path\":\"/api/v1/usuarios\"}")
        ))
    })
    @PutMapping("/{id}")
    public Usuario actualizarUsuario(@PathVariable Long id, @RequestBody @Valid UsuarioDTO usuarioActualizado) {
        return usuarioService.actualizarUsuario(id, usuarioActualizado);
    }

    @Operation(summary = "Eliminar un usuario por ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Usuario eliminado exitosamente"),
    })
    @DeleteMapping("/{id}")
    public ApiResponseOk eliminarUsuario(@PathVariable Long id) {
        usuarioService.eliminarUsuario(id);
        return new ApiResponseOk("success");
    }
}