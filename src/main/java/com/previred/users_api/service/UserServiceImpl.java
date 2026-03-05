package com.previred.users_api.service;

import com.previred.users_api.model.User;
import com.previred.users_api.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    @Override
    public User createUser(User user) {
        return userRepository.save(user);
    }

    @Override
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @Override
    public User getUserById(Long id) {
        return userRepository.findById(id).orElseThrow(() -> new RuntimeException("Usuario no encontrado") );
    }

    @Override
    public User updateUser(Long id, User user) {
        User existing = getUserById(id);

        existing.setNombres(user.getNombres());

        existing.setApellidos(user.getApellidos());

        existing.setRut(user.getRut());

        existing.setDv(user.getDv());

        existing.setFechaNacimiento(user.getFechaNacimiento());

        existing.setCorreoElectronico(user.getCorreoElectronico());

        existing.setContrasena(user.getContrasena());

        return userRepository.save(existing);
    }

    @Override
    public void deleteUser(Long id) {

        userRepository.deleteById(id);

    }
}
