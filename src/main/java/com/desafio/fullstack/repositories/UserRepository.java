package com.desafio.fullstack.repositories;

import com.desafio.fullstack.entities.User;
import org.springframework.data.repository.CrudRepository;

public interface UserRepository extends CrudRepository<User, Long> {
    boolean existsByCorreoElectronico(String correoElectronico);
}
