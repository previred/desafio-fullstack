package cl.martini.backend.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDate;

public record UsuarioRequest(

        @NotBlank(message = "Los nombres son obligatorios")
        String nombres,

        @NotBlank(message = "Los apellidos son obligatorios")
        String apellidos,

        @NotNull(message = "El rut es obligatorio")
        Long rut,

        @NotBlank(message = "El dígito verificador es obligatorio")
        @Size(max = 1)
        String dv,

        @NotNull(message = "La fecha de nacimiento es obligatoria")
        LocalDate fechaNacimiento,

        @NotBlank(message = "El correo electrónico es obligatorio")
        @Email(message = "El correo electrónico no es válido")
        String correoElectronico,

        @NotBlank(message = "La contraseña es obligatoria")
        @Size(min = 6, message = "La contraseña debe tener al menos 6 caracteres")
        String contrasena

) {}