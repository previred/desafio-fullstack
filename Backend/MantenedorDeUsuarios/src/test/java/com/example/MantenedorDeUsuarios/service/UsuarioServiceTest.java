package com.example.MantenedorDeUsuarios.service;

import com.example.MantenedorDeUsuarios.dto.UsuarioDTO;
import com.example.MantenedorDeUsuarios.model.Usuario;
import com.example.MantenedorDeUsuarios.repository.UsuarioRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.dao.DataIntegrityViolationException;
import java.util.Arrays;
import java.util.Date;
import java.util.List;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;


@ExtendWith(MockitoExtension.class)
public class UsuarioServiceTest {

    @Mock
    private UsuarioRepository usuarioRepository;

    @InjectMocks
    private UsuarioService usuarioService;

    private UsuarioDTO usuarioDTO;
    private Usuario usuario;

    @BeforeEach
    public void setUp() {
        usuarioDTO = new UsuarioDTO();
        usuarioDTO.setNombres("John");
        usuarioDTO.setApellidos("Doe");
        usuarioDTO.setRut(Long.valueOf(12345678));
        usuarioDTO.setDv("9");
        usuarioDTO.setFechaNacimiento(Date.from(new Date().toInstant()));
        usuarioDTO.setCorreoElectronico("john.doe@example.com");
        usuarioDTO.setContrasena("password");

        usuario = new Usuario();
        usuario.setId(1L);
        usuario.setNombres("John");
        usuario.setApellidos("Doe");
        usuarioDTO.setRut(Long.valueOf(12345678));
        usuario.setDv("9");
        usuarioDTO.setFechaNacimiento(Date.from(new Date().toInstant()));
        usuario.setCorreoElectronico("john.doe@example.com");
        usuario.setContrasena("password");
    }

    @Test
    public void testCrearUsuario() {
        when(usuarioRepository.findByRut(usuarioDTO.getRut())).thenReturn(null);
        when(usuarioRepository.findByCorreoElectronico(usuarioDTO.getCorreoElectronico())).thenReturn(null);
        when(usuarioRepository.save(any(Usuario.class))).thenReturn(usuario);

        Usuario createdUsuario = usuarioService.crearUsuario(usuarioDTO);

        assertNotNull(createdUsuario);
        assertEquals(usuario.getNombres(), createdUsuario.getNombres());
        verify(usuarioRepository, times(1)).save(any(Usuario.class));
    }

    @Test
    public void testCrearUsuarioRutAlreadyExists() {
        when(usuarioRepository.findByRut(usuarioDTO.getRut())).thenReturn(usuario);

        assertThrows(DataIntegrityViolationException.class, () -> {
            usuarioService.crearUsuario(usuarioDTO);
        });
    }

    @Test
    public void testCrearUsuarioEmailAlreadyExists() {
        when(usuarioRepository.findByRut(usuarioDTO.getRut())).thenReturn(null);
        when(usuarioRepository.findByCorreoElectronico(usuarioDTO.getCorreoElectronico())).thenReturn(usuario);

        assertThrows(DataIntegrityViolationException.class, () -> {
            usuarioService.crearUsuario(usuarioDTO);
        });
    }

    @Test
    public void testObtenerUsuarios() {
        List<Usuario> usuarios = Arrays.asList(usuario);
        when(usuarioRepository.findAll()).thenReturn(usuarios);

        List<Usuario> result = usuarioService.obtenerUsuarios();

        assertEquals(1, result.size());
        verify(usuarioRepository, times(1)).findAll();
    }

    @Test
    public void testObtenerUsuarioPorId() {
        when(usuarioRepository.findById(1L)).thenReturn(Optional.of(usuario));

        Optional<Usuario> result = usuarioService.obtenerUsuarioPorId(1L);

        assertTrue(result.isPresent());
        assertEquals(usuario.getNombres(), result.get().getNombres());
        verify(usuarioRepository, times(1)).findById(1L);
    }

    @Test
    public void testActualizarUsuario() {
        when(usuarioRepository.findByRut(usuarioDTO.getRut())).thenReturn(usuario);
        when(usuarioRepository.findByCorreoElectronico(usuarioDTO.getCorreoElectronico())).thenReturn(usuario);
        when(usuarioRepository.save(any(Usuario.class))).thenReturn(usuario);

        Usuario updatedUsuario = usuarioService.actualizarUsuario(1L, usuarioDTO);

        assertNotNull(updatedUsuario);
        assertEquals(usuario.getNombres(), updatedUsuario.getNombres());
        verify(usuarioRepository, times(1)).save(any(Usuario.class));
    }

    @Test
    public void testActualizarUsuarioRutAlreadyExists() {
        Usuario anotherUsuario = new Usuario();
        anotherUsuario.setId(2L);
        when(usuarioRepository.findByRut(usuarioDTO.getRut())).thenReturn(anotherUsuario);

        assertThrows(DataIntegrityViolationException.class, () -> {
            usuarioService.actualizarUsuario(1L, usuarioDTO);
        });
    }

    @Test
    public void testEliminarUsuario() {
        doNothing().when(usuarioRepository).deleteById(1L);

        usuarioService.eliminarUsuario(1L);

        verify(usuarioRepository, times(1)).deleteById(1L);
    }
}