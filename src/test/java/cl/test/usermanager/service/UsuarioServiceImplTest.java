package cl.test.usermanager.service;

import cl.test.usermanager.dto.UsuarioRequest;
import cl.test.usermanager.dto.UsuarioResponse;
import cl.test.usermanager.exception.UsuarioConflictException;
import cl.test.usermanager.exception.UsuarioNotFoundException;
import cl.test.usermanager.mapper.UsuarioMapper;
import cl.test.usermanager.model.Usuario;
import cl.test.usermanager.repository.UsuarioRepository;
import org.junit.jupiter.api.*;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
@DisplayName("UsuarioServiceImpl – Tests unitarios")
class UsuarioServiceImplTest {

    @Mock UsuarioRepository usuarioRepository;
    @Mock UsuarioMapper usuarioMapper;
    @InjectMocks UsuarioServiceImpl service;

    private Usuario usuario;
    private UsuarioRequest request;
    private UsuarioResponse response;

    @BeforeEach
    void setUp() {
        usuario = Usuario.builder()
            .id(1L).nombres("Juan").apellidos("González")
            .rut(12345678L).dv("9")
            .fechaNacimiento(LocalDate.of(1990, 5, 15))
            .correoElectronico("juan@email.com").contrasena("pass123")
            .build();

        request = UsuarioRequest.builder()
            .nombres("Juan").apellidos("González")
            .rut(12345678L).dv("9")
            .fechaNacimiento(LocalDate.of(1990, 5, 15))
            .correoElectronico("juan@email.com").contrasena("pass123")
            .build();

        response = UsuarioResponse.builder()
            .id(1L).nombres("Juan").apellidos("González")
            .rut(12345678L).dv("9")
            .fechaNacimiento(LocalDate.of(1990, 5, 15))
            .correoElectronico("juan@email.com")
            .build();
    }

    @Nested @DisplayName("obtenerTodos()")
    class ObtenerTodos {
        @Test @DisplayName("retorna lista mapeada a DTOs")
        void retornaLista() {
            when(usuarioRepository.findAll()).thenReturn(List.of(usuario));
            when(usuarioMapper.toResponse(usuario)).thenReturn(response);
            assertThat(service.obtenerTodos()).hasSize(1);
            verify(usuarioRepository).findAll();
        }
        @Test @DisplayName("retorna lista vacía cuando no hay registros")
        void retornaVacia() {
            when(usuarioRepository.findAll()).thenReturn(List.of());
            assertThat(service.obtenerTodos()).isEmpty();
        }
    }

    @Nested @DisplayName("obtenerPorId()")
    class ObtenerPorId {
        @Test @DisplayName("retorna DTO cuando el usuario existe")
        void retornaDTO() {
            when(usuarioRepository.findById(1L)).thenReturn(Optional.of(usuario));
            when(usuarioMapper.toResponse(usuario)).thenReturn(response);
            assertThat(service.obtenerPorId(1L).getCorreoElectronico()).isEqualTo("juan@email.com");
        }
        @Test @DisplayName("lanza UsuarioNotFoundException cuando no existe")
        void lanzaNotFound() {
            when(usuarioRepository.findById(99L)).thenReturn(Optional.empty());
            assertThatThrownBy(() -> service.obtenerPorId(99L))
                .isInstanceOf(UsuarioNotFoundException.class)
                .hasMessageContaining("99");
        }
    }

    @Nested @DisplayName("crear()")
    class Crear {
        @Test @DisplayName("crea usuario y retorna DTO")
        void crea() {
            when(usuarioRepository.existsByRut(request.getRut())).thenReturn(false);
            when(usuarioRepository.existsByCorreoElectronico(request.getCorreoElectronico())).thenReturn(false);
            when(usuarioMapper.toEntity(request)).thenReturn(usuario);
            when(usuarioRepository.save(usuario)).thenReturn(usuario);
            when(usuarioMapper.toResponse(usuario)).thenReturn(response);
            assertThat(service.crear(request).getId()).isEqualTo(1L);
            verify(usuarioRepository).save(usuario);
        }
        @Test @DisplayName("lanza conflicto cuando RUT duplicado")
        void conflictoRut() {
            when(usuarioRepository.existsByRut(request.getRut())).thenReturn(true);
            assertThatThrownBy(() -> service.crear(request))
                .isInstanceOf(UsuarioConflictException.class)
                .hasMessageContaining("rut");
            verify(usuarioRepository, never()).save(any());
        }
        @Test @DisplayName("lanza conflicto cuando correo duplicado")
        void conflictoCorreo() {
            when(usuarioRepository.existsByRut(request.getRut())).thenReturn(false);
            when(usuarioRepository.existsByCorreoElectronico(request.getCorreoElectronico())).thenReturn(true);
            assertThatThrownBy(() -> service.crear(request))
                .isInstanceOf(UsuarioConflictException.class)
                .hasMessageContaining("correo");
            verify(usuarioRepository, never()).save(any());
        }
    }

    @Nested @DisplayName("actualizar()")
    class Actualizar {
        @Test @DisplayName("actualiza y retorna DTO")
        void actualiza() {
            when(usuarioRepository.findById(1L)).thenReturn(Optional.of(usuario));
            when(usuarioRepository.existsByRutAndIdNot(request.getRut(), 1L)).thenReturn(false);
            when(usuarioRepository.existsByCorreoElectronicoAndIdNot(request.getCorreoElectronico(), 1L)).thenReturn(false);
            when(usuarioMapper.toResponse(usuario)).thenReturn(response);
            assertThat(service.actualizar(1L, request)).isNotNull();
            verify(usuarioMapper).updateEntity(usuario, request);
        }
        @Test @DisplayName("lanza NotFound cuando no existe")
        void notFound() {
            when(usuarioRepository.findById(99L)).thenReturn(Optional.empty());
            assertThatThrownBy(() -> service.actualizar(99L, request))
                .isInstanceOf(UsuarioNotFoundException.class);
        }
        @Test @DisplayName("lanza conflicto cuando RUT pertenece a otro usuario")
        void conflictoRut() {
            when(usuarioRepository.findById(1L)).thenReturn(Optional.of(usuario));
            when(usuarioRepository.existsByRutAndIdNot(request.getRut(), 1L)).thenReturn(true);
            assertThatThrownBy(() -> service.actualizar(1L, request))
                .isInstanceOf(UsuarioConflictException.class)
                .hasMessageContaining("rut");
        }
    }

    @Nested @DisplayName("eliminar()")
    class Eliminar {
        @Test @DisplayName("elimina cuando existe")
        void elimina() {
            when(usuarioRepository.existsById(1L)).thenReturn(true);
            service.eliminar(1L);
            verify(usuarioRepository).deleteById(1L);
        }
        @Test @DisplayName("lanza NotFound cuando no existe")
        void notFound() {
            when(usuarioRepository.existsById(99L)).thenReturn(false);
            assertThatThrownBy(() -> service.eliminar(99L))
                .isInstanceOf(UsuarioNotFoundException.class);
            verify(usuarioRepository, never()).deleteById(any());
        }
    }
}
