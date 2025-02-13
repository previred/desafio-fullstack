package com.example.adminUsuarios.controller;

import com.example.adminUsuarios.dto.UsuarioDto;
import com.example.adminUsuarios.service.UsuarioService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Date;
import java.util.List;

@RestController
@RequestMapping("adminusuario")
@Tag(name = "Usuarios", description = "Operaciones relacionadas con usuarios")
public class UsuarioController {

    @Autowired
    UsuarioService usuarioService;

    @PostMapping(value = "/usuario")
    @Operation(
            summary = "Crear un nuevo usuario",
            description = "Este endpoint permite registrar un nuevo usuario en el sistema."
    )
    public ResponseEntity<?> createUsuario(
            @RequestParam(value = "nombres") String nombres,
            @RequestParam(value = "apellidos") String apellidos,
            @RequestParam(value = "rut") Long rut,
            @RequestParam(value = "dv") String dv,
            @RequestParam(value = "fechaNacimiento") @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss") Date fechaNacimiento,
            @RequestParam(value = "correoElectronico") String correoElectronico,
            @RequestParam(value = "contrasena") String contrasena) {

        UsuarioDto usuarioDto = new UsuarioDto(null,nombres,apellidos,rut,dv,fechaNacimiento,correoElectronico,contrasena);
        return ResponseEntity.ok(usuarioService.saveUsuario(usuarioDto));
    }

    @PutMapping(value = "/usuario")
    @Operation(
            summary = "Editar un usuario",
            description = "Este endpoint editar un usuario ya creado en el sistema."
    )
    public ResponseEntity<?> updateUsuario(
            @RequestParam(value = "id") Long id,
            @RequestParam(value = "nombres") String nombres,
            @RequestParam(value = "apellidos") String apellidos,
            @RequestParam(value = "rut") Long rut,
            @RequestParam(value = "dv") String dv,
            @RequestParam(value = "fechaNacimiento") @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss") Date fechaNacimiento,
            @RequestParam(value = "correoElectronico") String correoElectronico,
            @RequestParam(value = "contrasena") String contrasena) {

        UsuarioDto usuarioDto = usuarioService.getUsuarioById(id);

        if(usuarioDto!=null){
            if (nombres != null) {
                usuarioDto.setNombres(nombres);
            }
            if (apellidos != null) {
                usuarioDto.setApellidos(apellidos);
            }
            if (rut != null) {
                usuarioDto.setRut(rut);
            }
            if (dv != null) {
                usuarioDto.setDv(dv);
            }
            if (fechaNacimiento != null) {
                usuarioDto.setFechaNacimiento(fechaNacimiento);
            }
            if (correoElectronico != null) {
                usuarioDto.setCorreoElectronico(correoElectronico);
            }
            if (contrasena != null) {
                usuarioDto.setContrasena(contrasena);
            }
            return ResponseEntity.ok(usuarioService.saveUsuario(usuarioDto));
        }else{
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("El id de usuario ingresado no existe.");
        }
    }

    @GetMapping(value = "/usuario/{id}")
    @Operation(
            summary = "Obtener un usuario por id",
            description = "Este endpoint permite obtener un ususario por su id."
    )
    public ResponseEntity<?> getUsuarioByID(@PathVariable(value="id") long id) {

        UsuarioDto usuarioDto = usuarioService.getUsuarioById(id);
        if(usuarioDto!=null){
            return ResponseEntity.ok(usuarioDto);
        }else{
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("El id de usuario ingresado no existe.");
        }
    }

    @GetMapping(value = "/usuario/list")
    @Operation(
            summary = "Obtener lista de usuarios",
            description = "Este endpoint permite ontener una lista de todos los usuarios creados en el sistema."
    )
    public List<UsuarioDto> getListUsuario() {
        return usuarioService.getListUsuario();
    }

    @DeleteMapping(value = "/usuario/{id}")
    @Operation(
            summary = "Eliminar un usuario por id",
            description = "Este endpoint permite eliminar un ususario por su id."
    )
    public ResponseEntity<?> deleteUsuarioById(@PathVariable(value="id") long id) {

        UsuarioDto usuarioDto = usuarioService.getUsuarioById(id);

        if(usuarioDto!=null){
            if(usuarioService.deleteUsuarioById(id)){
                return ResponseEntity.ok("El usuario fue eliminado exitosamente");
            }else{
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                        .body("El usuarioo no pudo ser eliminado.");
            }
        }else{
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("El usuario que intenta eliminar no existe.");
        }
    }
}
