package com.desafio.fullstack.models;

import com.desafio.fullstack.validation.IsExistsDb;
import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonProperty;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserDTO {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Schema(description = "ID del usuario", accessMode = Schema.AccessMode.READ_ONLY)
    private Long id;
    @NotBlank(message = "El campo nombres debe ser obligatorio")
    private String nombres;
    @NotBlank(message = "El campo apellidos debe ser obligatorio")
    private String apellidos;
    @NotNull(message = "El campo rutCompleto debe ser obligatorio")
    private String rutCompleto;

    @JsonProperty("fechaNacimiento")
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "dd-MM-yyyy")
    private Date fechaNacimiento;

    @NotBlank(message = "El campo correoElectronico debe ser obligatorio")
    @Pattern(
            regexp = "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,6}$",
            message = "El formato del correo electrónico no es válido"
    )
    @IsExistsDb
    private String correoElectronico;
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    @NotBlank(message = "El campo contraseña debe ser obligatorio")
    private String contrasena;
}
