package com.example.adminUsuarios.service.impl;

import com.example.adminUsuarios.dto.UsuarioDto;
import com.example.adminUsuarios.model.Usuario;
import com.example.adminUsuarios.repository.UsuarioRepository;
import com.example.adminUsuarios.service.UsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class UsuarioServiceImpl implements UsuarioService {

    @Autowired
    UsuarioRepository usuarioRepository;

    public UsuarioDto saveUsuario(UsuarioDto usuarioDto) {

        if (!usuarioDto.getNombres().equals("")) {
            Usuario usuario = new Usuario(
                    usuarioDto.getId(),
                    usuarioDto.getNombres(),
                    usuarioDto.getApellidos(),
                    usuarioDto.getRut(),
                    usuarioDto.getDv(),
                    usuarioDto.getFechaNacimiento(),
                    usuarioDto.getCorreoElectronico(),
                    usuarioDto.getContrasena()
            );
            return domainToDto(usuarioRepository.save(usuario));
        } else {
            return new UsuarioDto();
        }
    }

    public UsuarioDto getUsuarioById(long id) {
        Optional<Usuario> usuarioOpt = usuarioRepository.findById(id);
        return usuarioOpt.map(this::domainToDto).orElse(null);
    }

    public List<UsuarioDto> getListUsuario(){
        return usuarioRepository.findAll()
                .stream()
                .map(this::domainToDto)
                .collect(Collectors.toList());
    }

    public boolean deleteUsuarioById(long id) {
        try {
            usuarioRepository.deleteById(id);
            return true;
        }catch (Exception e){
            return false;
        }
    }


    public UsuarioDto domainToDto(Usuario usuario) {
        return new UsuarioDto(
                usuario.id,
                usuario.nombres,
                usuario.apellidos,
                usuario.rut,
                usuario.dv,
                usuario.fechaNacimiento,
                usuario.correoElectronico,
                usuario.contrasena);
    }
}
