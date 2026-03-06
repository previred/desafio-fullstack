package cl.martini.backend.service;

import cl.martini.backend.dto.UsuarioRequest;
import cl.martini.backend.dto.UsuarioResponse;
import java.util.List;

public interface UsuarioService {

    List<UsuarioResponse> findAll();
    UsuarioResponse findById(Long id);
    UsuarioResponse create(UsuarioRequest request);
    UsuarioResponse update(Long id, UsuarioRequest request);
    void delete(Long id);
}