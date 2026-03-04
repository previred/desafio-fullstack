package cl.test.usermanager.service;

import cl.test.usermanager.dto.UsuarioRequest;
import cl.test.usermanager.dto.UsuarioResponse;
import cl.test.usermanager.exception.UsuarioConflictException;
import cl.test.usermanager.exception.UsuarioNotFoundException;
import cl.test.usermanager.mapper.UsuarioMapper;
import cl.test.usermanager.model.Usuario;
import cl.test.usermanager.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Implementación de la lógica de negocio para el CRUD de usuarios.
 *
 * Estrategia @Transactional:
 *   – readOnly=true a nivel de clase → optimiza lecturas con Hibernate
 *   – @Transactional sin readOnly en métodos de escritura → permite flush
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional(readOnly = true)
public class UsuarioServiceImpl implements UsuarioService {

    private final UsuarioRepository usuarioRepository;
    private final UsuarioMapper usuarioMapper;

    @Override
    public List<UsuarioResponse> obtenerTodos() {
        log.debug("Listando todos los usuarios");
        return usuarioRepository.findAll().stream()
            .map(usuarioMapper::toResponse)
            .toList();
    }

    @Override
    public UsuarioResponse obtenerPorId(Long id) {
        log.debug("Buscando usuario id={}", id);
        return usuarioRepository.findById(id)
            .map(usuarioMapper::toResponse)
            .orElseThrow(() -> new UsuarioNotFoundException(id));
    }

    @Override
    @Transactional
    public UsuarioResponse crear(UsuarioRequest request) {
        log.debug("Creando usuario rut={}", request.getRut());
        validarUnicidadCreacion(request);
        Usuario guardado = usuarioRepository.save(usuarioMapper.toEntity(request));
        log.info("Usuario creado id={}", guardado.getId());
        return usuarioMapper.toResponse(guardado);
    }

    @Override
    @Transactional
    public UsuarioResponse actualizar(Long id, UsuarioRequest request) {
        log.debug("Actualizando usuario id={}", id);
        Usuario usuario = usuarioRepository.findById(id)
            .orElseThrow(() -> new UsuarioNotFoundException(id));
        validarUnicidadActualizacion(request, id);
        usuarioMapper.updateEntity(usuario, request);
        log.info("Usuario actualizado id={}", id);
        return usuarioMapper.toResponse(usuario);
    }

    @Override
    @Transactional
    public void eliminar(Long id) {
        log.debug("Eliminando usuario id={}", id);
        if (!usuarioRepository.existsById(id)) {
            throw new UsuarioNotFoundException(id);
        }
        usuarioRepository.deleteById(id);
        log.info("Usuario eliminado id={}", id);
    }

    // ── Helpers ───────────────────────────────────────────────────────────────

    private void validarUnicidadCreacion(UsuarioRequest r) {
        if (usuarioRepository.existsByRut(r.getRut()))
            throw new UsuarioConflictException("Ya existe un usuario con el rut " + r.getRut());
        if (usuarioRepository.existsByCorreoElectronico(r.getCorreoElectronico()))
            throw new UsuarioConflictException("Ya existe un usuario con el correo " + r.getCorreoElectronico());
    }

    private void validarUnicidadActualizacion(UsuarioRequest r, Long id) {
        if (usuarioRepository.existsByRutAndIdNot(r.getRut(), id))
            throw new UsuarioConflictException("Ya existe otro usuario con el rut " + r.getRut());
        if (usuarioRepository.existsByCorreoElectronicoAndIdNot(r.getCorreoElectronico(), id))
            throw new UsuarioConflictException("Ya existe otro usuario con el correo " + r.getCorreoElectronico());
    }
}
