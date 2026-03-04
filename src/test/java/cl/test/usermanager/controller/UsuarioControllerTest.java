package cl.test.usermanager.controller;

import cl.test.usermanager.dto.UsuarioRequest;
import cl.test.usermanager.dto.UsuarioResponse;
import cl.test.usermanager.exception.UsuarioConflictException;
import cl.test.usermanager.exception.UsuarioNotFoundException;
import cl.test.usermanager.service.UsuarioService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDate;
import java.util.List;

import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(UsuarioController.class)
@WithMockUser
@DisplayName("UsuarioController – Tests de integración")
class UsuarioControllerTest {

    @Autowired MockMvc mockMvc;
    @Autowired ObjectMapper objectMapper;
    @MockBean  UsuarioService usuarioService;

    private UsuarioResponse response;
    private UsuarioRequest  request;

    @BeforeEach
    void setUp() {
        response = UsuarioResponse.builder()
            .id(1L).nombres("Juan").apellidos("González")
            .rut(12345678L).dv("9")
            .fechaNacimiento(LocalDate.of(1990, 5, 15))
            .correoElectronico("juan@email.com")
            .build();

        request = UsuarioRequest.builder()
            .nombres("Juan").apellidos("González")
            .rut(12345678L).dv("9")
            .fechaNacimiento(LocalDate.of(1990, 5, 15))
            .correoElectronico("juan@email.com").contrasena("pass123")
            .build();
    }

    @Test @DisplayName("GET /api/v1/usuarios → 200 con lista")
    void get200Lista() throws Exception {
        when(usuarioService.obtenerTodos()).thenReturn(List.of(response));
        mockMvc.perform(get("/api/v1/usuarios"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].id").value(1L))
            .andExpect(jsonPath("$[0].nombres").value("Juan"));
    }

    @Test @DisplayName("GET /api/v1/usuarios → 200 lista vacía")
    void get200Vacia() throws Exception {
        when(usuarioService.obtenerTodos()).thenReturn(List.of());
        mockMvc.perform(get("/api/v1/usuarios"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$").isEmpty());
    }

    @Test @DisplayName("GET /api/v1/usuarios/{id} → 200 cuando existe")
    void getById200() throws Exception {
        when(usuarioService.obtenerPorId(1L)).thenReturn(response);
        mockMvc.perform(get("/api/v1/usuarios/1"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.rut").value(12345678));
    }

    @Test @DisplayName("GET /api/v1/usuarios/{id} → 404 cuando no existe")
    void getById404() throws Exception {
        when(usuarioService.obtenerPorId(99L)).thenThrow(new UsuarioNotFoundException(99L));
        mockMvc.perform(get("/api/v1/usuarios/99"))
            .andExpect(status().isNotFound())
            .andExpect(jsonPath("$.codigo").value("USUARIO_NO_ENCONTRADO"));
    }

    @Test @DisplayName("POST /api/v1/usuarios → 201 datos válidos")
    void post201() throws Exception {
        when(usuarioService.crear(any())).thenReturn(response);
        mockMvc.perform(post("/api/v1/usuarios").with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.id").value(1L));
    }

    @Test @DisplayName("POST /api/v1/usuarios → 400 campos vacíos")
    void post400() throws Exception {
        mockMvc.perform(post("/api/v1/usuarios").with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(UsuarioRequest.builder().nombres("").build())))
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.codigo").value("DATOS_INVALIDOS"));
    }

    @Test @DisplayName("POST /api/v1/usuarios → 409 RUT duplicado")
    void post409() throws Exception {
        when(usuarioService.crear(any()))
            .thenThrow(new UsuarioConflictException("Ya existe un usuario con el rut 12345678"));
        mockMvc.perform(post("/api/v1/usuarios").with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andExpect(status().isConflict())
            .andExpect(jsonPath("$.codigo").value("CONFLICTO_DATOS"));
    }

    @Test @DisplayName("PUT /api/v1/usuarios/{id} → 200 datos válidos")
    void put200() throws Exception {
        when(usuarioService.actualizar(eq(1L), any())).thenReturn(response);
        mockMvc.perform(put("/api/v1/usuarios/1").with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.id").value(1L));
    }

    @Test @DisplayName("PUT /api/v1/usuarios/{id} → 404 cuando no existe")
    void put404() throws Exception {
        when(usuarioService.actualizar(eq(99L), any())).thenThrow(new UsuarioNotFoundException(99L));
        mockMvc.perform(put("/api/v1/usuarios/99").with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andExpect(status().isNotFound());
    }

    @Test @DisplayName("DELETE /api/v1/usuarios/{id} → 204 cuando existe")
    void delete204() throws Exception {
        doNothing().when(usuarioService).eliminar(1L);
        mockMvc.perform(delete("/api/v1/usuarios/1").with(csrf()))
            .andExpect(status().isNoContent());
        verify(usuarioService).eliminar(1L);
    }

    @Test @DisplayName("DELETE /api/v1/usuarios/{id} → 404 cuando no existe")
    void delete404() throws Exception {
        doThrow(new UsuarioNotFoundException(99L)).when(usuarioService).eliminar(99L);
        mockMvc.perform(delete("/api/v1/usuarios/99").with(csrf()))
            .andExpect(status().isNotFound())
            .andExpect(jsonPath("$.codigo").value("USUARIO_NO_ENCONTRADO"));
    }

    @Test @DisplayName("Respuesta NO contiene campo contrasena")
    void sinContrasena() throws Exception {
        when(usuarioService.obtenerPorId(1L)).thenReturn(response);
        mockMvc.perform(get("/api/v1/usuarios/1"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.contrasena").doesNotExist());
    }
}
