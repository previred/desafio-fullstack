package com.example.usercrudapi.services;


import com.example.usercrudapi.dtos.request.UserCreateDto;
import com.example.usercrudapi.dtos.request.UserUpdateDto;
import com.example.usercrudapi.dtos.response.UserDto;
import com.example.usercrudapi.exceptions.InvalidRutException;
import com.example.usercrudapi.exceptions.ResourceNotFoundException;
import com.example.usercrudapi.models.User;
import com.example.usercrudapi.repositories.UserRepository;
import com.example.usercrudapi.utils.Validator;
import com.example.usercrudapi.mappers.UserMapper;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;
    private final BCryptPasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, UserMapper userMapper, BCryptPasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.userMapper = userMapper;
        this.passwordEncoder = passwordEncoder;
    }

    public UserDto createUser(UserCreateDto userCreateDto) {
        User user = userMapper.userCreateDtoToUser(userCreateDto);
        validateRut(userCreateDto.getRut(), userCreateDto.getDv());
        user.setContrasena(passwordEncoder.encode(userCreateDto.getContrasena()));
        User savedUser = userRepository.save(user);
        return userMapper.userToUserDto(savedUser);
    }

    public List<UserDto> getUsers() {
        List<User> users = userRepository.findAll();
        return users.stream()
                .map(userMapper::userToUserDto)
                .collect(Collectors.toList());
    }

    public UserDto getUserById(Long id) {
        User user = getUserByIdOrThrow(id);
        return userMapper.userToUserDto(user);
    }

    public UserDto updateUser(Long id, UserUpdateDto userUpdateDto) {
        User existingUser = getUserByIdOrThrow(id);
        userUpdateDto.setId(id);
        validateRut(userUpdateDto.getRut(), userUpdateDto.getDv());
        User user = userMapper.userUpdateDtoToUser(userUpdateDto);
        user.setContrasena(existingUser.getContrasena());
        User updatedUser = userRepository.save(user);
        return userMapper.userToUserDto(updatedUser);
    }

    public void deleteUser(Long id) {
        User user = getUserByIdOrThrow(id);
        userRepository.delete(user);
    }

    private void validateRut(Long rut, String dv) {
        boolean isValidRut = Validator.rut(rut, dv);
        if (!isValidRut) {
            throw new InvalidRutException("El RUT o el DV no son válidos.");
        }
    }

    private User getUserByIdOrThrow(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado con id " + id));
    }

}
