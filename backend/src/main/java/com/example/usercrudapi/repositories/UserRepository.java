package com.example.usercrudapi.repositories;

import com.example.usercrudapi.models.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> { }