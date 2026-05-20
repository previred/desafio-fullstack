package com.sebastianruiz.user_api.dto;

import jakarta.validation.constraints.*;
import lombok.*;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserRequestDTO {

    @NotBlank(message = "El campo nombres es obligatorio")
    private String nombres;

    @NotBlank(message = "El campo apellidos es obligatorio")
    private String apellidos;

    @NotNull(message = "El campo rut es obligatorio")
    private Long rut;

    @NotBlank(message = "El campo dv es obligatorio")
    @Size(min = 1, max = 1)
    private String dv;

    @NotNull(message = "El campo fechaNacimiento es obligatorio")
    private LocalDate fechaNacimiento;

    @NotBlank(message = "El campo correoElectronico es obligatorio")
    @Email(message = "El correoElectronico no tiene un formato válido")
    private String correoElectronico;

    @Size(min = 8, message = "La contrasena debe tener al menos 8 caracteres")
    private String contrasena;
}