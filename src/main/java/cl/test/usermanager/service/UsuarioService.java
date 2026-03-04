package cl.test.usermanager.service;

import cl.test.usermanager.dto.UsuarioRequest;
import cl.test.usermanager.dto.UsuarioResponse;

import java.util.List;

/**
 * Contrato de la capa de servicio para el CRUD de usuarios.
 * El Controller depende de esta interfaz, no de la implementación concreta.
 */
public interface UsuarioService {

    List<UsuarioResponse> obtenerTodos();

    UsuarioResponse obtenerPorId(Long id);

    UsuarioResponse crear(UsuarioRequest request);

    UsuarioResponse actualizar(Long id, UsuarioRequest request);

    void eliminar(Long id);
}
