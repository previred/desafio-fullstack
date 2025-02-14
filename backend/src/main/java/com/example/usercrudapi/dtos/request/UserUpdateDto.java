package com.example.usercrudapi.dtos.request;

import jakarta.validation.constraints.*;
import lombok.*;

import java.util.Date;

@Data
public class UserUpdateDto {

    private Long id;

    @NotNull(message = "El campo 'nombres' no puede estar vacío")
    @NotBlank(message = "El campo 'nombres' no puede estar vacío")
    private String nombres;

    @NotNull(message = "El campo 'apellidos' no puede estar vacío")
    @NotBlank(message = "El campo 'apellidos' no puede estar vacío")
    private String apellidos;

    @NotNull(message = "El campo 'rut' no puede estar vacío")
    @Min(value = 1000000, message = "El 'rut' debe tener al menos 7 dígitos")
    @Max(value = 99999999, message = "El 'rut' debe tener como máximo 8 dígitos")
    private Long rut;

    @NotNull(message = "El campo 'dv' no puede estar vacío")
    @Pattern(regexp = "^[0-9Kk]$", message = "El 'dv' debe ser un dígito o la letra 'K'")
    private String dv;

    @NotNull(message = "El campo 'fechaNacimiento' no puede estar vacío")
    private Date fechaNacimiento;

    @NotNull(message = "El campo 'correoElectronico' no puede estar vacío")
    @Email(message = "El correo electrónico debe ser válido")
    private String correoElectronico;

}
