package com.desafio.fullstack.mocks;

import com.desafio.fullstack.entities.User;
import com.desafio.fullstack.models.UserDTO;

import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class MocksObjects {
    public static List<User> listUsers(){
        return List.of(
                User.builder()
                        .id(null)
                        .nombres("Ramon")
                        .apellidos("Soto Alvarez")
                        .rut(1111111L)
                        .dv("1")
                        .correoElectronico("rzalvarez@gmail.com")
                        .fechaNacimiento(new Date())
                        .contrasena("12345")
                        .build(),

                User.builder()
                        .id(null)
                        .nombres("Macarena")
                        .apellidos("Perez")
                        .rut(2222222L)
                        .dv("2")
                        .correoElectronico("maca.perez@gmail.com")
                        .fechaNacimiento(new Date())
                        .contrasena("holamundo")
                        .build()
        );
    }

    public static UserDTO getUserDTO(){
        return UserDTO.builder()
                .id(null)
                .rutCompleto("111111111")
                .nombres("Juan")
                .apellidos("Soto Alvarez")
                .correoElectronico("jsoto@gmail.com")
                .fechaNacimiento(new Date())
                .contrasena("12345")
                .build();
    }

    public static Map<String, Object> getUserMap(){
        Map<String, Object> userMap = new HashMap<>();
        userMap.put("nombres", "Juan");
        userMap.put("apellidos", "Soto Alvarez");
        userMap.put("rutCompleto", "111111111");
        userMap.put("correoElectronico", "jsoto@gmail.com");
        userMap.put("fechaNacimiento", "2026-05-03");
        userMap.put("contrasena", "123456");

        return userMap;
    }
}
