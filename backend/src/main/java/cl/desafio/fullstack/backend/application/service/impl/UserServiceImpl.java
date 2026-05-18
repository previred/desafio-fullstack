package cl.desafio.fullstack.backend.application.service.impl;

import cl.desafio.fullstack.backend.application.dto.CreateUserRequest;
import cl.desafio.fullstack.backend.application.dto.UpdateUserRequest;
import cl.desafio.fullstack.backend.application.dto.UserResponse;
import cl.desafio.fullstack.backend.application.exception.ConflictException;
import cl.desafio.fullstack.backend.application.exception.NotFoundException;
import cl.desafio.fullstack.backend.application.mapper.UserMapper;
import cl.desafio.fullstack.backend.application.service.UserService;
import cl.desafio.fullstack.backend.domain.model.UserEntity;
import cl.desafio.fullstack.backend.domain.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    public UserServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserResponse create(CreateUserRequest request) {
        validateUniquenessForCreate(request.rut(), request.correoElectronico());
        UserEntity entity = Objects.requireNonNull(UserMapper.toEntity(request));
        UserEntity saved = userRepository.save(entity);
        return UserMapper.toResponse(saved);
    }

    @Override
    public List<UserResponse> findAll() {
        return userRepository.findAll().stream().map(UserMapper::toResponse).toList();
    }

    @Override
    public UserResponse findById(Long id) {
        UserEntity entity = Objects.requireNonNull(getUserOrThrow(id));
        return UserMapper.toResponse(entity);
    }

    @Override
    public UserResponse update(Long id, UpdateUserRequest request) {
        UserEntity entity = Objects.requireNonNull(getUserOrThrow(id));
        validateUniquenessForUpdate(id, request.rut(), request.correoElectronico());
        UserMapper.updateEntity(entity, request);
        UserEntity saved = userRepository.save(entity);
        return UserMapper.toResponse(saved);
    }

    @Override
    public void delete(Long id) {
        UserEntity entity = Objects.requireNonNull(getUserOrThrow(id));
        userRepository.delete(entity);
    }

    private UserEntity getUserOrThrow(Long id) {
        return Objects.requireNonNull(userRepository.findById(Objects.requireNonNull(id))
                .orElseThrow(() -> new NotFoundException("Usuario con id " + id + " no encontrado")));
    }

    private void validateUniquenessForCreate(Long rut, String correo) {
        if (userRepository.existsByRut(rut)) {
            throw new ConflictException("El rut ya existe");
        }
        if (userRepository.existsByCorreoElectronico(correo)) {
            throw new ConflictException("El correo electronico ya existe");
        }
    }

    private void validateUniquenessForUpdate(Long id, Long rut, String correo) {
        if (userRepository.existsByRutAndIdNot(rut, id)) {
            throw new ConflictException("El rut ya existe");
        }
        if (userRepository.existsByCorreoElectronicoAndIdNot(correo, id)) {
            throw new ConflictException("El correo electronico ya existe");
        }
    }
}
