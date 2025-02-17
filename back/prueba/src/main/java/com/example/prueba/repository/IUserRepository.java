package com.example.prueba.repository;

import com.example.prueba.entity.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface IUserRepository extends JpaRepository<UserEntity, Long> {

    Optional<UserEntity> findByRut(Long rut);

    void deleteByRut(Long rut);
}