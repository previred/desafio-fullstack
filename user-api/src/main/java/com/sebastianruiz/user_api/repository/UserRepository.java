package com.sebastianruiz.user_api.repository;

import com.sebastianruiz.user_api.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByRut(Long rut);

    Optional<User> findByCorreoElectronico(String correoElectronico);
}