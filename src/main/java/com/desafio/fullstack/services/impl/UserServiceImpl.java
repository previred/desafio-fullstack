package com.desafio.fullstack.services.impl;

import com.desafio.fullstack.entities.User;
import com.desafio.fullstack.models.UserDTO;
import com.desafio.fullstack.models.UserUpdateDTO;
import com.desafio.fullstack.repositories.UserRepository;
import com.desafio.fullstack.services.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class UserServiceImpl implements UserService {
    @Autowired
    private UserRepository repository;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    @Transactional(readOnly = true)
    @Override
    public List<UserDTO> findAll() {

        List<User> listUsers = (List<User>) repository.findAll();

        return listUsers.stream().map(user -> UserDTO.builder()
                    .id(user.getId())
                    .rutCompleto(user.getRut().toString() + "-" + user.getDv())
                    .nombres(user.getNombres())
                    .apellidos(user.getApellidos())
                    .correoElectronico(user.getCorreoElectronico())
                    .fechaNacimiento(user.getFechaNacimiento())
                    .build()
            ).collect(Collectors.toList());
    }

    @Transactional
    @Override
    public User save(UserDTO userDTO) {

        String encodedPassword = passwordEncoder.encode(userDTO.getContrasena());

        User user = User.builder()
                        .nombres(userDTO.getNombres())
                        .apellidos(userDTO.getApellidos())
                        .rut(Long.parseLong(userDTO.getRutCompleto().substring(0, userDTO.getRutCompleto().length()-1)))
                        .dv(userDTO.getRutCompleto().substring(userDTO.getRutCompleto().length()-1))
                        .correoElectronico(userDTO.getCorreoElectronico())
                        .fechaNacimiento(userDTO.getFechaNacimiento())
                        .contrasena(encodedPassword)
                        .build();

        return repository.save(user);
    }

    @Transactional
    @Override
    public Optional<User> update(Long id, UserUpdateDTO userUpdateDTO) {
        Optional<User> userOptional = repository.findById(id);
        if (userOptional.isPresent()) {
            User userDb = userOptional.orElseThrow();
            userDb.setNombres(userUpdateDTO.getNombres());
            userDb.setApellidos(userUpdateDTO.getApellidos());
            userDb.setFechaNacimiento(userUpdateDTO.getFechaNacimiento());
            userDb.setCorreoElectronico(userUpdateDTO.getCorreoElectronico());

            return Optional.of(repository.save(userDb));
        }

        return userOptional;
    }

    @Transactional
    @Override
    public Optional<User> delete(Long id) {
        Optional<User> productOptional = repository.findById(id);
        productOptional.ifPresent(productDb -> {
            repository.delete(productDb);
        });

        return productOptional;
    }

    @Transactional(readOnly = true)
    @Override
    public boolean existsByCorreoElectronico(String correoElectronico) {
        return repository.existsByCorreoElectronico(correoElectronico);
    }
}
