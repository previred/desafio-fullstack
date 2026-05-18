package cl.desafio.fullstack.backend.application.mapper;

import cl.desafio.fullstack.backend.application.dto.CreateUserRequest;
import cl.desafio.fullstack.backend.application.dto.UpdateUserRequest;
import cl.desafio.fullstack.backend.application.dto.UserResponse;
import cl.desafio.fullstack.backend.domain.model.UserEntity;
import org.springframework.lang.NonNull;

public final class UserMapper {

    private UserMapper() {
    }

    public static @NonNull UserEntity toEntity(@NonNull CreateUserRequest request) {
        UserEntity entity = new UserEntity();
        entity.setNombres(request.nombres());
        entity.setApellidos(request.apellidos());
        entity.setRut(request.rut());
        entity.setDv(request.dv());
        entity.setFechaNacimiento(request.fechaNacimiento());
        entity.setCorreoElectronico(request.correoElectronico());
        entity.setContrasena(request.contrasena());
        return entity;
    }

    public static void updateEntity(@NonNull UserEntity entity, @NonNull UpdateUserRequest request) {
        entity.setNombres(request.nombres());
        entity.setApellidos(request.apellidos());
        entity.setRut(request.rut());
        entity.setDv(request.dv());
        entity.setFechaNacimiento(request.fechaNacimiento());
        entity.setCorreoElectronico(request.correoElectronico());
        entity.setContrasena(request.contrasena());
    }

    public static @NonNull UserResponse toResponse(@NonNull UserEntity entity) {
        return new UserResponse(
                entity.getId(),
                entity.getNombres(),
                entity.getApellidos(),
                entity.getRut(),
                entity.getDv(),
                entity.getFechaNacimiento(),
                entity.getCorreoElectronico(),
                entity.getContrasena()
        );
    }
}
