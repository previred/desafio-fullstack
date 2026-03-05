package com.desafio.fullstack.entities;

import com.desafio.fullstack.validation.IsExistsDb;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @NotBlank(message = "El campo nombres debe ser obligatorio")
    private String nombres;
    @NotBlank(message = "El campo apellidos debe ser obligatorio")
    private String apellidos;
    @NotNull(message = "El campo rut debe ser obligatorio")
    private Long rut;
    private String dv;
    @NotNull(message = "El campo fechaNacimiento debe ser obligatorio")
    private Date fechaNacimiento;
    @NotBlank(message = "El campo correoElectronico debe ser obligatorio")
    @Pattern(
            regexp = "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,6}$",
            message = "El formato del correo electrónico no es válido"
    )
    @IsExistsDb
    private String correoElectronico;
    @NotBlank(message = "El campo contraseña debe ser obligatorio")
    private String contrasena;
}
