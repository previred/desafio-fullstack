package com.example.prueba.service;

import com.example.prueba.entity.UserEntity;
import com.example.prueba.models.RequestUsuarioDTO;
import com.example.prueba.models.ResponseStatusDTO;
import com.example.prueba.models.ResponseUsuarioDTO;
import java.util.List;
import java.util.Optional;

public interface IUserService {
    ResponseUsuarioDTO createUser(RequestUsuarioDTO dto);
    List<ResponseUsuarioDTO> getAllUsers();

    ResponseUsuarioDTO getUserByRut(String rut);

    Optional<UserEntity> validaUserByRut(String rut);

    ResponseUsuarioDTO updateUser(RequestUsuarioDTO dto);
    ResponseStatusDTO deleteUser(String rut);
}
