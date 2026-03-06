package com.previred.desafio.mapper;

import com.previred.desafio.entity.User;
import com.previred.desafio.model.UserRequest;
import com.previred.desafio.model.UserResponse;

public class UserMapper {

    private UserMapper() {
    }

    public static UserResponse toResponse(User user) {
        return UserResponse.builder()
                .id(user.getId())
                .nombres(user.getNombres())
                .apellidos(user.getApellidos())
                .rut(user.getRut())
                .dv(user.getDv())
                .fechaNacimiento(user.getFechaNacimiento())
                .correoElectronico(user.getCorreoElectronico())
                .build();
    }

    public static User toEntity(UserRequest request) {
        return User.builder()
                .nombres(request.getNombres())
                .apellidos(request.getApellidos())
                .rut(request.getRut())
                .dv(request.getDv())
                .fechaNacimiento(request.getFechaNacimiento())
                .correoElectronico(request.getCorreoElectronico())
                .build();
    }

    public static void updateEntity(User user, UserRequest request) {
        user.setNombres(request.getNombres());
        user.setApellidos(request.getApellidos());
        user.setRut(request.getRut());
        user.setDv(request.getDv());
        user.setFechaNacimiento(request.getFechaNacimiento());
        user.setCorreoElectronico(request.getCorreoElectronico());
    }
}
