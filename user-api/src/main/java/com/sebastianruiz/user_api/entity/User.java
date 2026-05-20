package com.sebastianruiz.user_api.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false)
    private String nombres;

    @NotBlank
    @Column(nullable = false)
    private String apellidos;

    @NotNull
    @Column(nullable = false, unique = true)
    private Long rut;

    @NotBlank
    @Column(nullable = false)
    private String dv;

    @NotNull
    @Column(nullable = false)
    private LocalDate fechaNacimiento;

    @NotBlank
    @Email
    @Column(nullable = false, unique = true)
    private String correoElectronico;

    @NotBlank
    @Column(nullable = false)
    private String contrasena;
}