package com.previred.desafio.service;

import com.previred.desafio.model.UserRequest;
import com.previred.desafio.model.UserResponse;

import jakarta.validation.Valid;
import java.util.List;

public interface UserService {

    List<UserResponse> getAllUsers();

    UserResponse getUserById(Long id);

    UserResponse createUser(@Valid UserRequest request);

    UserResponse updateUser(Long id, @Valid UserRequest request);

    void deleteUser(Long id);
}
