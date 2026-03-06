package com.previred.desafio.repository;

import com.previred.desafio.entity.User;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.test.context.ActiveProfiles;

import java.time.LocalDate;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@ActiveProfiles("test")
class UserRepositoryTest {

    @Autowired
    private UserRepository userRepository;

    private User testUser;

    @BeforeEach
    void setUp() {
        userRepository.deleteAll();
        testUser = User.builder()
                .nombres("Juan")
                .apellidos("Perez")
                .rut(12345678L)
                .dv("5")
                .fechaNacimiento(LocalDate.of(1990, 5, 15))
                .correoElectronico("juan@correo.cl")
                .contrasena("hashedPassword")
                .build();
        userRepository.save(testUser);
    }

    @Test
    void findByRut_whenExists_returnsUser() {
        Optional<User> result = userRepository.findByRut(12345678L);

        assertThat(result).isPresent();
        assertThat(result.get().getNombres()).isEqualTo("Juan");
    }

    @Test
    void findByRut_whenNotExists_returnsEmpty() {
        Optional<User> result = userRepository.findByRut(99999999L);

        assertThat(result).isEmpty();
    }

    @Test
    void existsByRut_whenExists_returnsTrue() {
        boolean exists = userRepository.existsByRut(12345678L);

        assertThat(exists).isTrue();
    }

    @Test
    void existsByRut_whenNotExists_returnsFalse() {
        boolean exists = userRepository.existsByRut(99999999L);

        assertThat(exists).isFalse();
    }
}
