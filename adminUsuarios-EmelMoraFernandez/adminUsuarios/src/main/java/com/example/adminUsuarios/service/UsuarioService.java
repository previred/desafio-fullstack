package com.example.adminUsuarios.service;

import com.example.adminUsuarios.dto.UsuarioDto;

import java.util.List;

public interface UsuarioService {

    public UsuarioDto saveUsuario(UsuarioDto usuarioDto);

    public UsuarioDto getUsuarioById(long id);

    public List<UsuarioDto> getListUsuario();

    public boolean deleteUsuarioById(long id);
}
