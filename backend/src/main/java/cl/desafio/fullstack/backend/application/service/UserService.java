package cl.desafio.fullstack.backend.application.service;

import cl.desafio.fullstack.backend.application.dto.UserRequest;
import cl.desafio.fullstack.backend.application.dto.UserResponse;

import java.util.List;

public interface UserService {

    UserResponse create(UserRequest request);

    List<UserResponse> findAll();

    UserResponse findById(Long id);

    UserResponse update(Long id, UserRequest request);

    void delete(Long id);
}
