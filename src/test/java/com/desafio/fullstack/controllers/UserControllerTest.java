package com.desafio.fullstack.controllers;

import com.desafio.fullstack.entities.User;
import com.desafio.fullstack.mocks.MocksObjects;
import com.desafio.fullstack.repositories.UserRepository;
import com.desafio.fullstack.services.UserService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.assertj.core.api.AssertionsForClassTypes.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.hamcrest.Matchers.*;
import org.springframework.http.MediaType;


@SpringBootTest
@AutoConfigureMockMvc
public class UserControllerTest {
    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UserService service;

    @Autowired
    private UserRepository repository;

    @Autowired
    private ObjectMapper objectMapper;

    @BeforeEach
    void setup(){
        repository.deleteAll();
    }
    @Test
    void listUsersOk() throws Exception {
        List<User> userList = MocksObjects.listUsers();

        repository.saveAll(userList);

        mockMvc.perform(get("/api/users")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$", hasSize(2)))
                .andExpect(jsonPath("$[0].nombres").value("Ramon"))
                .andExpect(jsonPath("$[0].rutCompleto").value("1111111-1"))
                .andExpect(jsonPath("$[1].nombres").value("Macarena"))
                .andExpect(jsonPath("$[0].contrasena").doesNotExist());

    }

    @Test
    void createUserOk() throws Exception {


        mockMvc.perform(post("/api/users")
                .header("Content-Type", "application/json")
                        .content(objectMapper.writeValueAsString(MocksObjects.getUserMap()))
                        .accept(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNotEmpty())
                .andExpect(jsonPath("$.nombres").value("Juan"))
                .andExpect(jsonPath("$.contrasena").value(startsWith("$2a$")));

        List<User> users = (List<User>) repository.findAll();
        User userDb = users.get(0);

        assertThat(userDb.getRut()).isEqualTo(11111111L);
        assertThat(userDb.getDv()).isEqualTo("1");
        assertThat(userDb.getContrasena()).isNotEqualTo("12345");
        assertThat(userDb.getContrasena()).startsWith("$2a$");

    }

    @Test
    void deleteUser_noContent() throws Exception {

        User save = service.save(MocksObjects.getUserDTO());
        Long idDelete = save.getId();

        mockMvc.perform(delete("/api/users/" + idDelete))
                .andExpect(status().isNoContent());

        boolean exists = repository.existsById(idDelete);
        assertThat(exists).isFalse();

    }

    @Test
    void deleteUser_NotFound_NotExists() throws Exception {
        mockMvc.perform(delete("/api/users/885"))
                .andExpect(status().isNotFound());
    }

    @Test
    void updateUserOk() throws Exception {
        User save = service.save(MocksObjects.getUserDTO());
        Long idUser = save.getId();

        mockMvc.perform(put("/api/users/" + idUser)
                        .header("Content-Type", "application/json")
                        .content(objectMapper.writeValueAsString(MocksObjects.getUserMap()))
                        .accept(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(idUser))
                .andExpect(jsonPath("$.nombres").value("Juan"))
                .andExpect(jsonPath("$.apellidos").value("Soto Alvarez"))
                .andExpect(jsonPath("$.correoElectronico").value("jsoto@gmail.com"))
                .andExpect(jsonPath("$.contrasena").value(startsWith("$2a$")));

        User userDb = repository.findById(idUser).orElseThrow();

        assertThat(userDb.getRut()).isEqualTo(11111111L);
        assertThat(userDb.getDv()).isEqualTo("1");
        assertThat(userDb.getContrasena()).isNotEqualTo("123456");
        assertThat(userDb.getContrasena()).startsWith("$2a$");
    }
}