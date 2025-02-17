package cl.devzaratech.backend.controller;

import cl.devzaratech.backend.dto.UsuarioDTO;
import cl.devzaratech.backend.entity.Usuario;
import cl.devzaratech.backend.service.UsuarioService;
import io.swagger.v3.oas.annotations.Operation;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.text.ParseException;
import java.util.List;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {

    @Autowired
    private UsuarioService usuarioService;

    @GetMapping
    @Operation(summary = "Listar usuarios")
    public List<Usuario> listarUsuarios() {
        return usuarioService.listarUsuarios();
    }

    @GetMapping("/rut/{rut}")
    @Operation(summary = "Buscar usuario por RUT")
    public ResponseEntity<Usuario> buscarUsuarioPorRut(@PathVariable Long rut) {
        return usuarioService.buscarUsuarioPorRut(rut)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/correo/{correo}")
    @Operation(summary = "Buscar usuario por correo")
    public ResponseEntity<Usuario> buscarUsuarioPorCorreo(@PathVariable String correo) {
        return usuarioService.buscarUsuarioPorCorreo(correo)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @Operation(summary = "Crear un usuario")
    public ResponseEntity<?> crearUsuario(@Valid @RequestBody UsuarioDTO dto) throws ParseException {
        return ResponseEntity.ok(usuarioService.crearUsuario(dto));
    }

    @PutMapping("/rut/{rut}")
    @Operation(summary = "Actualizar un usuario por RUT")
    public ResponseEntity<Usuario> actualizarUsuario(@Valid @PathVariable Long rut, @RequestBody UsuarioDTO dto) {
        return usuarioService.actualizarUsuarioPorRut(rut, dto)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/id/{id}")
    @Operation(summary = "Actualizar un usuario por ID")
    public ResponseEntity<Usuario> actualizarUsuarioPorId(@Valid @PathVariable Long id, @RequestBody UsuarioDTO dto) throws ParseException {
        return usuarioService.actualizarUsuarioPorId(id, dto)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/id/{id}")
    @Operation(summary = "Eliminar usuario por ID")
    public ResponseEntity<Void> eliminarUsuarioPorId(@Valid @PathVariable Long id) {
        return usuarioService.eliminarUsuarioPorId(id) ? ResponseEntity.ok().build() : ResponseEntity.notFound().build();
    }

    @DeleteMapping("/rut/{rut}")
    @Operation(summary = "Eliminar usuario por RUT")
    public ResponseEntity<Void> eliminarUsuarioPorRut(@Valid @PathVariable Long rut) {
        return usuarioService.eliminarUsuarioPorRut(rut) ? ResponseEntity.ok().build() : ResponseEntity.notFound().build();
    }

    @DeleteMapping("/correo/{correo}")
    @Operation(summary = "Eliminar usuario por correo")
    public ResponseEntity<Void> eliminarUsuarioPorCorreo(@Valid @PathVariable String correo) {
        return usuarioService.eliminarUsuarioPorCorreo(correo) ? ResponseEntity.ok().build() : ResponseEntity.notFound().build();
    }
}
