package com.previred.desafio.repository;

import com.previred.desafio.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByRut(Long rut);

    boolean existsByRut(Long rut);
}
