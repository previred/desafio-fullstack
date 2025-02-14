package com.example.usercrudapi.dtos.response;

import lombok.*;
import java.util.Date;

@Data
@SuppressWarnings("unused")
public class UserDto {
    private Long id;
    private String nombres;
    private String apellidos;
    private Long rut;
    private String dv;
    private Date fechaNacimiento;
    private String correoElectronico;
}
