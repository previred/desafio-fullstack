package com.desafio.fullstack.services;

import com.desafio.fullstack.entities.User;
import com.desafio.fullstack.models.UserDTO;
import com.desafio.fullstack.models.UserUpdateDTO;

import java.util.List;
import java.util.Optional;

public interface UserService {
    List<UserDTO> findAll();
    User save(UserDTO user);

    Optional<User> update(Long id, UserUpdateDTO userUpdateDTO);
    Optional<User> delete(Long id);

    boolean existsByCorreoElectronico(String correoElectronico);
}
