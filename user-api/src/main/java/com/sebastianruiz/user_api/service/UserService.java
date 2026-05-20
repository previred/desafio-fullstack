package com.sebastianruiz.user_api.service;

import com.sebastianruiz.user_api.dto.UserRequestDTO;
import com.sebastianruiz.user_api.dto.UserResponseDTO;
import java.util.List;

public interface UserService {
    UserResponseDTO create(UserRequestDTO dto);

    List<UserResponseDTO> findAll();

    UserResponseDTO findById(Long id);

    UserResponseDTO update(Long id, UserRequestDTO dto);

    void delete(Long id);
}