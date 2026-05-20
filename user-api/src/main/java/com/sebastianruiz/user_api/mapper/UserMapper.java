package com.sebastianruiz.user_api.mapper;

import com.sebastianruiz.user_api.dto.UserRequestDTO;
import com.sebastianruiz.user_api.dto.UserResponseDTO;
import com.sebastianruiz.user_api.entity.User;

public class UserMapper {

    private UserMapper() {
    }

    public static User toEntity(UserRequestDTO dto) {
        return User.builder()
                .nombres(dto.getNombres())
                .apellidos(dto.getApellidos())
                .rut(dto.getRut())
                .dv(dto.getDv())
                .fechaNacimiento(dto.getFechaNacimiento())
                .correoElectronico(dto.getCorreoElectronico())
                .contrasena(dto.getContrasena())
                .build();
    }

    public static UserResponseDTO toResponseDTO(User user) {
        return UserResponseDTO.builder()
                .id(user.getId())
                .nombres(user.getNombres())
                .apellidos(user.getApellidos())
                .rut(user.getRut())
                .dv(user.getDv())
                .fechaNacimiento(user.getFechaNacimiento())
                .correoElectronico(user.getCorreoElectronico())
                .build();
    }
}