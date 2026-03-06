package com.previred.desafio.service;

import com.previred.desafio.entity.User;
import com.previred.desafio.exception.DuplicateRutException;
import com.previred.desafio.exception.UserNotFoundException;
import com.previred.desafio.model.UserRequest;
import com.previred.desafio.model.UserResponse;
import com.previred.desafio.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock
    private UserRepository userRepository;

    private UserServiceImpl userService;

    private User testUser;
    private UserRequest testRequest;

    @BeforeEach
    void setUp() {
        PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
        userService = new UserServiceImpl(userRepository, passwordEncoder);

        testUser = User.builder()
                .id(1L)
                .nombres("Juan")
                .apellidos("Perez")
                .rut(12345678L)
                .dv("5")
                .fechaNacimiento(LocalDate.of(1990, 5, 15))
                .correoElectronico("juan@correo.cl")
                .contrasena("hashedPassword")
                .build();

        testRequest = UserRequest.builder()
                .nombres("Juan")
                .apellidos("Perez")
                .rut(12345678L)
                .dv("5")
                .fechaNacimiento(LocalDate.of(1990, 5, 15))
                .correoElectronico("juan@correo.cl")
                .contrasena("MiClave123")
                .build();
    }

    @Test
    void getAllUsers_returnsListOfUserResponses() {
        when(userRepository.findAll()).thenReturn(List.of(testUser));

        List<UserResponse> result = userService.getAllUsers();

        assertThat(result).hasSize(1);
        assertThat(result.get(0).getNombres()).isEqualTo("Juan");
        assertThat(result.get(0).getCorreoElectronico()).isEqualTo("juan@correo.cl");
    }

    @Test
    void getUserById_whenExists_returnsUserResponse() {
        when(userRepository.findById(1L)).thenReturn(Optional.of(testUser));

        UserResponse result = userService.getUserById(1L);

        assertThat(result.getId()).isEqualTo(1L);
        assertThat(result.getNombres()).isEqualTo("Juan");
    }

    @Test
    void getUserById_whenNotExists_throwsException() {
        when(userRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> userService.getUserById(99L))
                .isInstanceOf(UserNotFoundException.class)
                .hasMessageContaining("99");
    }

    @Test
    void createUser_whenRutNotDuplicate_createsAndReturns() {
        when(userRepository.existsByRut(12345678L)).thenReturn(false);
        when(userRepository.save(any(User.class))).thenReturn(testUser);

        UserResponse result = userService.createUser(testRequest);

        assertThat(result.getNombres()).isEqualTo("Juan");
        verify(userRepository).save(any(User.class));
    }

    @Test
    void createUser_whenRutDuplicate_throwsException() {
        when(userRepository.existsByRut(12345678L)).thenReturn(true);

        assertThatThrownBy(() -> userService.createUser(testRequest))
                .isInstanceOf(DuplicateRutException.class)
                .hasMessageContaining("12345678");
    }

    @Test
    void updateUser_whenExists_updatesAndReturns() {
        when(userRepository.findById(1L)).thenReturn(Optional.of(testUser));
        when(userRepository.findByRut(12345678L)).thenReturn(Optional.of(testUser));
        when(userRepository.save(any(User.class))).thenReturn(testUser);

        UserResponse result = userService.updateUser(1L, testRequest);

        assertThat(result.getNombres()).isEqualTo("Juan");
        verify(userRepository).save(any(User.class));
    }

    @Test
    void updateUser_whenNotExists_throwsException() {
        when(userRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> userService.updateUser(99L, testRequest))
                .isInstanceOf(UserNotFoundException.class);
    }

    @Test
    void deleteUser_whenExists_deletesSuccessfully() {
        when(userRepository.existsById(1L)).thenReturn(true);

        userService.deleteUser(1L);

        verify(userRepository).deleteById(1L);
    }

    @Test
    void deleteUser_whenNotExists_throwsException() {
        when(userRepository.existsById(99L)).thenReturn(false);

        assertThatThrownBy(() -> userService.deleteUser(99L))
                .isInstanceOf(UserNotFoundException.class);
    }
}
