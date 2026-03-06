package cl.martini.backend.mapper;

import cl.martini.backend.dto.UsuarioRequest;
import cl.martini.backend.dto.UsuarioResponse;
import cl.martini.backend.model.Usuario;
import org.springframework.stereotype.Component;

@Component
public class UsuarioMapper {

    public Usuario toEntity(UsuarioRequest request) {
        return Usuario.builder()
                .nombres(request.nombres())
                .apellidos(request.apellidos())
                .rut(request.rut())
                .dv(request.dv())
                .fechaNacimiento(request.fechaNacimiento())
                .correoElectronico(request.correoElectronico())
                .contrasena(request.contrasena())
                .build();
    }

    public void updateEntity(UsuarioRequest request, Usuario entity) {
        entity.setNombres(request.nombres());
        entity.setApellidos(request.apellidos());
        entity.setRut(request.rut());
        entity.setDv(request.dv());
        entity.setFechaNacimiento(request.fechaNacimiento());
        entity.setCorreoElectronico(request.correoElectronico());
        entity.setContrasena(request.contrasena());
    }

    public UsuarioResponse toResponse(Usuario entity) {
        return new UsuarioResponse(
                entity.getId(),
                entity.getNombres(),
                entity.getApellidos(),
                entity.getRut(),
                entity.getDv(),
                entity.getFechaNacimiento(),
                entity.getCorreoElectronico()
        );
    }
}