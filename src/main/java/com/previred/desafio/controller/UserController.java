package com.previred.desafio.controller;

import com.previred.desafio.api.UsersApi;
import com.previred.desafio.api.model.UserRequest;
import com.previred.desafio.api.model.UserResponse;
import com.previred.desafio.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class UserController implements UsersApi {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @Override
    public ResponseEntity<List<UserResponse>> getAllUsers() {
        List<com.previred.desafio.model.UserResponse> users = userService.getAllUsers();
        List<UserResponse> apiUsers = users.stream()
                .map(this::toApiResponse)
                .toList();
        return ResponseEntity.ok(apiUsers);
    }

    @Override
    public ResponseEntity<UserResponse> getUserById(Long id) {
        com.previred.desafio.model.UserResponse user = userService.getUserById(id);
        return ResponseEntity.ok(toApiResponse(user));
    }

    @Override
    public ResponseEntity<UserResponse> createUser(UserRequest apiRequest) {
        com.previred.desafio.model.UserRequest request = toInternalRequest(apiRequest);
        com.previred.desafio.model.UserResponse user = userService.createUser(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(toApiResponse(user));
    }

    @Override
    public ResponseEntity<UserResponse> updateUser(Long id, UserRequest apiRequest) {
        com.previred.desafio.model.UserRequest request = toInternalRequest(apiRequest);
        com.previred.desafio.model.UserResponse user = userService.updateUser(id, request);
        return ResponseEntity.ok(toApiResponse(user));
    }

    @Override
    public ResponseEntity<Void> deleteUser(Long id) {
        userService.deleteUser(id);
        return ResponseEntity.noContent().build();
    }

    private com.previred.desafio.model.UserRequest toInternalRequest(UserRequest apiRequest) {
        return com.previred.desafio.model.UserRequest.builder()
                .nombres(apiRequest.getNombres())
                .apellidos(apiRequest.getApellidos())
                .rut(apiRequest.getRut())
                .dv(apiRequest.getDv())
                .fechaNacimiento(apiRequest.getFechaNacimiento())
                .correoElectronico(apiRequest.getCorreoElectronico())
                .contrasena(apiRequest.getContrasena())
                .build();
    }

    private UserResponse toApiResponse(com.previred.desafio.model.UserResponse response) {
        UserResponse apiResponse = new UserResponse();
        apiResponse.setId(response.getId());
        apiResponse.setNombres(response.getNombres());
        apiResponse.setApellidos(response.getApellidos());
        apiResponse.setRut(response.getRut());
        apiResponse.setDv(response.getDv());
        apiResponse.setFechaNacimiento(response.getFechaNacimiento());
        apiResponse.setCorreoElectronico(response.getCorreoElectronico());
        return apiResponse;
    }
}
