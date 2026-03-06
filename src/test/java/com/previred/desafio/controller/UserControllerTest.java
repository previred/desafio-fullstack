package com.previred.desafio.controller;

import com.previred.desafio.exception.UserNotFoundException;
import com.previred.desafio.model.UserResponse;
import com.previred.desafio.service.UserService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDate;
import java.util.List;

import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.is;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(UserController.class)
@AutoConfigureMockMvc(addFilters = false)
class UserControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private UserService userService;

    private UserResponse buildResponse() {
        return UserResponse.builder()
                .id(1L)
                .nombres("Juan")
                .apellidos("Perez")
                .rut(12345678L)
                .dv("5")
                .fechaNacimiento(LocalDate.of(1990, 5, 15))
                .correoElectronico("juan@correo.cl")
                .build();
    }

    private String buildRequestJson() {
        return "{\"nombres\":\"Juan\",\"apellidos\":\"Perez\",\"rut\":12345678,\"dv\":\"5\",\"fechaNacimiento\":\"1990-05-15\",\"correoElectronico\":\"juan@correo.cl\",\"contrasena\":\"MiClave123\"}";
    }

    @Test
    void getAllUsers_returns200WithList() throws Exception {
        when(userService.getAllUsers()).thenReturn(List.of(buildResponse()));

        mockMvc.perform(get("/api/v1/users"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].nombres", is("Juan")));
    }

    @Test
    void getUserById_whenExists_returns200() throws Exception {
        when(userService.getUserById(1L)).thenReturn(buildResponse());

        mockMvc.perform(get("/api/v1/users/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.nombres", is("Juan")));
    }

    @Test
    void getUserById_whenNotExists_returns404() throws Exception {
        when(userService.getUserById(99L)).thenThrow(new UserNotFoundException(99L));

        mockMvc.perform(get("/api/v1/users/99"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.message").exists());
    }

    @Test
    void createUser_withValidData_returns201() throws Exception {
        when(userService.createUser(any())).thenReturn(buildResponse());

        mockMvc.perform(post("/api/v1/users")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(buildRequestJson()))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.nombres", is("Juan")));
    }

    @Test
    void updateUser_whenExists_returns200() throws Exception {
        when(userService.updateUser(eq(1L), any())).thenReturn(buildResponse());

        mockMvc.perform(put("/api/v1/users/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(buildRequestJson()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.nombres", is("Juan")));
    }

    @Test
    void deleteUser_whenExists_returns204() throws Exception {
        doNothing().when(userService).deleteUser(1L);

        mockMvc.perform(delete("/api/v1/users/1"))
                .andExpect(status().isNoContent());
    }

    @Test
    void deleteUser_whenNotExists_returns404() throws Exception {
        doThrow(new UserNotFoundException(99L)).when(userService).deleteUser(99L);

        mockMvc.perform(delete("/api/v1/users/99"))
                .andExpect(status().isNotFound());
    }
}
