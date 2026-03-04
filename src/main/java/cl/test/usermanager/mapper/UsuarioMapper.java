package cl.test.usermanager.mapper;

import cl.test.usermanager.dto.UsuarioRequest;
import cl.test.usermanager.dto.UsuarioResponse;
import cl.test.usermanager.model.Usuario;
import org.springframework.stereotype.Component;

/**
 * Componente de mapeo entre la entidad Usuario y sus DTOs.
 * Centraliza toda la lógica de conversión, manteniendo
 * la separación entre la capa de persistencia y la API.
 */
@Component
public class UsuarioMapper {

    public UsuarioResponse toResponse(Usuario usuario) {
        return UsuarioResponse.builder()
            .id(usuario.getId())
            .nombres(usuario.getNombres())
            .apellidos(usuario.getApellidos())
            .rut(usuario.getRut())
            .dv(usuario.getDv())
            .fechaNacimiento(usuario.getFechaNacimiento())
            .correoElectronico(usuario.getCorreoElectronico())
            .build();
    }

    public Usuario toEntity(UsuarioRequest request) {
        return Usuario.builder()
            .nombres(request.getNombres())
            .apellidos(request.getApellidos())
            .rut(request.getRut())
            .dv(request.getDv().toUpperCase())
            .fechaNacimiento(request.getFechaNacimiento())
            .correoElectronico(request.getCorreoElectronico())
            .contrasena(request.getContrasena())
            .build();
    }

    public void updateEntity(Usuario usuario, UsuarioRequest request) {
        usuario.setNombres(request.getNombres());
        usuario.setApellidos(request.getApellidos());
        usuario.setRut(request.getRut());
        usuario.setDv(request.getDv().toUpperCase());
        usuario.setFechaNacimiento(request.getFechaNacimiento());
        usuario.setCorreoElectronico(request.getCorreoElectronico());
        usuario.setContrasena(request.getContrasena());
    }
}
