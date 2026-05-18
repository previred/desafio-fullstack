package cl.desafio.fullstack.backend.application.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public record CreateUserRequest(
        @NotBlank String nombres,
        @NotBlank String apellidos,
        @NotNull Long rut,
        @NotBlank @Size(min = 1, max = 1) String dv,
        @NotNull @Past LocalDate fechaNacimiento,
        @NotBlank @Email String correoElectronico,
        @NotBlank @Size(min = 6) @Pattern(regexp = "^(?=.*[A-Za-z])(?=.*\\d).+$", message = "debe contener letras y numeros")
        String contrasena
) {
}
