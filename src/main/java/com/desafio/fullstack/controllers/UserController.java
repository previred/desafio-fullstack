package com.desafio.fullstack.controllers;

import com.desafio.fullstack.entities.User;
import com.desafio.fullstack.models.UserDTO;
import com.desafio.fullstack.models.UserUpdateDTO;
import com.desafio.fullstack.services.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;

import java.util.List;
import java.util.Optional;

import static com.desafio.fullstack.validation.Validaciones.validation;

@RestController
@RequestMapping("api/users")
@Tag(name = "User", description = "API de gestión de usuarios")
public class UserController {
    @Autowired
    private UserService service;

    @GetMapping
    @Operation(summary = "Listar todos los usuarios", operationId = "list")
    public List<UserDTO> list(){
        return service.findAll();
    }

    @PostMapping
    @Operation(summary = "Crear usuario", operationId = "create")
    public ResponseEntity<?> create(@Valid @RequestBody UserDTO userDTO, BindingResult result){
        if (result.hasFieldErrors()) {
            return validation(result);
        }

        return ResponseEntity.status(HttpStatus.CREATED).body(service.save(userDTO));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Actualizar usuario", operationId = "update")
    public ResponseEntity<?> update(@Valid @RequestBody UserUpdateDTO userUpdateDTO, BindingResult result, @PathVariable Long id) {

        Optional<User> userOptional = service.update(id, userUpdateDTO);
        if (userOptional.isPresent()) {
            return ResponseEntity.status(HttpStatus.CREATED).body(userOptional.get());
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Eliminar usuario", operationId = "delete")
    public ResponseEntity<?> delete(@PathVariable Long id){
        Optional<User> userOptional = service.delete(id);
        if(userOptional.isPresent()){
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
