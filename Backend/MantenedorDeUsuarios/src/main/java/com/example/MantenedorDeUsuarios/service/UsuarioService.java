package com.example.MantenedorDeUsuarios.service;


import com.example.MantenedorDeUsuarios.dto.UsuarioDTO;
import com.example.MantenedorDeUsuarios.model.Usuario;
import com.example.MantenedorDeUsuarios.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import java.time.ZoneOffset;
import java.util.List;
import java.util.Optional;

@Service
public class UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    public Usuario crearUsuario(UsuarioDTO usuarioDto) {
        Usuario usuarioExistenteRut = usuarioRepository.findByRut(usuarioDto.getRut());
        if (usuarioExistenteRut != null) {
            throw new DataIntegrityViolationException("El rut ya está registrado");
        }
        Usuario usuarioExistenteEmail = usuarioRepository.findByCorreoElectronico(usuarioDto.getCorreoElectronico());
        if (usuarioExistenteEmail != null) {
            throw new DataIntegrityViolationException("El email ya está registrado");
        }
        Usuario usuario = new Usuario();
        usuario.setNombres(usuarioDto.getNombres());
        usuario.setApellidos(usuarioDto.getApellidos());
        usuario.setRut(usuarioDto.getRut());
        usuario.setDv(usuarioDto.getDv());
        usuario.setFechaNacimiento(usuarioDto.getFechaNacimiento());
        usuario.setCorreoElectronico(usuarioDto.getCorreoElectronico());
        usuario.setContrasena(usuarioDto.getContrasena());
        return usuarioRepository.save(usuario);
    }

    public List<Usuario> obtenerUsuarios() {
        return usuarioRepository.findAll();
    }

    public Optional<Usuario> obtenerUsuarioPorId(Long id) {
        return usuarioRepository.findById(id);
    }

    public Usuario actualizarUsuario(Long id, UsuarioDTO usuarioActualizadoDto) {
        Usuario usuarioExistenteRut = usuarioRepository.findByRut(usuarioActualizadoDto.getRut());
        if (!usuarioExistenteRut.getId().equals(id)) {
            throw new DataIntegrityViolationException("El rut ya está registrado para otro usuario");
        }
        Usuario usuarioExistenteEmail = usuarioRepository.findByCorreoElectronico(usuarioActualizadoDto.getCorreoElectronico());
        if (!usuarioExistenteEmail.getId().equals(id)) {
            throw new DataIntegrityViolationException("El email ya está registrado para otro usuario");
        }
        Usuario usuario = new Usuario();
        usuario.setId(id);
        usuario.setNombres(usuarioActualizadoDto.getNombres());
        usuario.setApellidos(usuarioActualizadoDto.getApellidos());
        usuario.setRut(usuarioActualizadoDto.getRut());
        usuario.setDv(usuarioActualizadoDto.getDv());
        usuario.setFechaNacimiento(usuarioActualizadoDto.getFechaNacimiento());
        usuario.setCorreoElectronico(usuarioActualizadoDto.getCorreoElectronico());
        usuario.setContrasena(usuarioActualizadoDto.getContrasena());
        return usuarioRepository.save(usuario);
    }

    public void eliminarUsuario(Long id) {
        usuarioRepository.deleteById(id);
    }
}