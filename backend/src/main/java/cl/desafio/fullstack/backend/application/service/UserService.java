package cl.desafio.fullstack.backend.application.service;

import cl.desafio.fullstack.backend.application.dto.CreateUserRequest;
import cl.desafio.fullstack.backend.application.dto.UpdateUserRequest;
import cl.desafio.fullstack.backend.application.dto.UserResponse;

import java.util.List;

public interface UserService {

    UserResponse create(CreateUserRequest request);

    List<UserResponse> findAll();

    UserResponse findById(Long id);

    UserResponse update(Long id, UpdateUserRequest request);

    void delete(Long id);
}
