package com.previred.desafio.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.previred.desafio.validation.ValidRut;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ValidRut
public class UserRequest {

    @NotBlank
    @Size(min = 2, max = 100)
    @JsonProperty("nombres")
    private String nombres;

    @NotBlank
    @Size(min = 2, max = 100)
    @JsonProperty("apellidos")
    private String apellidos;

    @NotNull
    @Positive
    @JsonProperty("rut")
    private Long rut;

    @NotBlank
    @Pattern(regexp = "[0-9kK]")
    @JsonProperty("dv")
    private String dv;

    @NotNull
    @PastOrPresent
    @JsonProperty("fechaNacimiento")
    private LocalDate fechaNacimiento;

    @NotBlank
    @Email
    @Size(max = 150)
    @JsonProperty("correoElectronico")
    private String correoElectronico;

    @NotBlank
    @Size(min = 6, max = 50)
    @JsonProperty("contrasena")
    private String contrasena;
}
