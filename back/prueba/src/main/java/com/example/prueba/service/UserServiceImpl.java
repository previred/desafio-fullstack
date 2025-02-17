package com.example.prueba.service;

import com.example.prueba.exception.UsuarioException;
import com.example.prueba.models.RequestUsuarioDTO;
import com.example.prueba.models.ResponseStatusDTO;
import com.example.prueba.models.ResponseUsuarioDTO;
import com.example.prueba.entity.UserEntity;
import com.example.prueba.repository.IUserRepository;
import com.example.prueba.utils.RutValidator;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.sql.SQLException;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service // <- IMPORTANTE: Indica que esta clase es un servicio de Spring
public class UserServiceImpl implements IUserService {

    boolean rutIsValid;

    private final IUserRepository userRepository;

    public UserServiceImpl(IUserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public ResponseUsuarioDTO createUser(RequestUsuarioDTO dto) {

        rutIsValid = RutValidator.isValidRut(dto.getRut());
        Optional<UserEntity> existingUser = null;
        if (rutIsValid) {
           try {
               existingUser = validaUserByRut(dto.getRut());
           } catch (Exception ex) {
                System.out.println(" El RUT " + dto.getRut() + " no se encuentra registrado.");
           }
            if (existingUser.isPresent()) {
                throw new UsuarioException(" El RUT " + dto.getRut() + " ya está registrado.");
            }
            // 🔹 Si no existe, guardar el nuevo usuario
            UserEntity user = new UserEntity(dto);
            userRepository.save(user);

            return new ResponseUsuarioDTO(user);
        } else {
            throw new UsuarioException(" El RUT " + dto.getRut() + " es invalido");
        }
    }

    @Override
    public List<ResponseUsuarioDTO> getAllUsers() {

        return userRepository.findAll().stream()
                .map(ResponseUsuarioDTO::new) // Mapea cada entidad a DTO
                .collect(Collectors.toList());
    }

    @Override
    public ResponseUsuarioDTO getUserByRut(String rut) {

        rutIsValid = RutValidator.isValidRut(rut);
        if (rutIsValid) {
            UserEntity user = userRepository.findByRut(Long.valueOf(rut.replaceAll(".{2}$", "")))
                    .orElseThrow(() -> new UsuarioException("Usuario no existe"));
            return new ResponseUsuarioDTO(user);
        } else {
            throw new UsuarioException(" El RUT " + rut + " es invalido");
        }

    }

    @Override
    public Optional<UserEntity> validaUserByRut(String rut) {
        return userRepository.findByRut(Long.valueOf(rut.replaceAll(".{2}$", "")));

    }

    @Override
    public ResponseUsuarioDTO updateUser(RequestUsuarioDTO dto) {
        rutIsValid = RutValidator.isValidRut(dto.getRut());
        if (rutIsValid) {
            UserEntity user = userRepository.findByRut(Long.valueOf(dto.getRut().replaceAll(".{2}$", "")))
                    .orElseThrow(() -> new UsuarioException("Rut de Usuario no existe"));
            user.setNombres(dto.getNombres());
            user.setApellidos(dto.getApellidos());
            user.setFechaNacimiento(dto.getFechaNacimiento());
            user.setCorreoElectronico(dto.getCorreoElectronico());
            userRepository.save(user);
            return new ResponseUsuarioDTO(user);
        } else {
            throw new UsuarioException(" El RUT " + dto.getRut() + " es invalido");
        }
    }

    @Override
    @Transactional
    public ResponseStatusDTO deleteUser(String rut) {
        if (!RutValidator.isValidRut(rut)) {
            throw new UsuarioException("El RUT " + rut + " es inválido");
        }
        // Verificar si el usuario existe antes de eliminar
        Optional<UserEntity> existingUser = userRepository.findByRut(Long.valueOf(rut.replaceAll(".{2}$", "")));
        if (existingUser.isPresent()) {
            userRepository.deleteByRut(Long.valueOf(rut.replaceAll(".{2}$", "")));
            return new ResponseStatusDTO("Usuario eliminado correctamente", 200);
        } else {
            return new ResponseStatusDTO("No se encontró un usuario con el RUT especificado", 404);
        }
}
}