package com.sebastianruiz.user_api.service.impl;

import com.sebastianruiz.user_api.dto.UserRequestDTO;
import com.sebastianruiz.user_api.dto.UserResponseDTO;
import com.sebastianruiz.user_api.entity.User;
import com.sebastianruiz.user_api.exception.ConflictException;
import com.sebastianruiz.user_api.exception.ResourceNotFoundException;
import com.sebastianruiz.user_api.mapper.UserMapper;
import com.sebastianruiz.user_api.repository.UserRepository;
import com.sebastianruiz.user_api.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    @Override
    @Transactional
    public UserResponseDTO create(UserRequestDTO dto) {
        if (dto.getContrasena() == null || dto.getContrasena().isBlank()) {
            throw new IllegalArgumentException("El campo contrasena es obligatorio");
        }
        userRepository.findByRut(dto.getRut()).ifPresent(u -> {
            throw new ConflictException("Ya existe un usuario con el RUT: " + dto.getRut());
        });
        userRepository.findByCorreoElectronico(dto.getCorreoElectronico()).ifPresent(u -> {
            throw new ConflictException("Ya existe un usuario con el correo: " + dto.getCorreoElectronico());
        });
        return UserMapper.toResponseDTO(userRepository.save(UserMapper.toEntity(dto)));
    }

    @Override
    public List<UserResponseDTO> findAll() {
        return userRepository.findAll().stream()
                .map(UserMapper::toResponseDTO)
                .collect(Collectors.toList());
    }

    @Override
    public UserResponseDTO findById(Long id) {
        return UserMapper.toResponseDTO(userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado con ID: " + id)));
    }

    @Override
    @Transactional
    public UserResponseDTO update(Long id, UserRequestDTO dto) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado con ID: " + id));

        userRepository.findByRut(dto.getRut())
                .filter(u -> !u.getId().equals(id))
                .ifPresent(u -> {
                    throw new ConflictException("El RUT ya está en uso por otro usuario");
                });

        userRepository.findByCorreoElectronico(dto.getCorreoElectronico())
                .filter(u -> !u.getId().equals(id))
                .ifPresent(u -> {
                    throw new ConflictException("El correo ya está en uso por otro usuario");
                });

        user.setNombres(dto.getNombres());
        user.setApellidos(dto.getApellidos());
        user.setRut(dto.getRut());
        user.setDv(dto.getDv());
        user.setFechaNacimiento(dto.getFechaNacimiento());
        user.setCorreoElectronico(dto.getCorreoElectronico());
        if (dto.getContrasena() != null && !dto.getContrasena().isBlank()) {
            user.setContrasena(dto.getContrasena());
        }

        return UserMapper.toResponseDTO(userRepository.save(user));
    }

    @Override
    @Transactional
    public void delete(Long id) {
        if (!userRepository.existsById(id)) {
            throw new ResourceNotFoundException("Usuario no encontrado con ID: " + id);
        }
        userRepository.deleteById(id);
    }
}