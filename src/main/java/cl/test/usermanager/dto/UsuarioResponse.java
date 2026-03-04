package cl.test.usermanager.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.*;

import java.time.LocalDate;

/**
 * DTO de salida para respuestas de la API.
 * La contraseña es deliberadamente excluida de este DTO.
 */
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class UsuarioResponse {

    @JsonProperty("id")
    private Long id;

    @JsonProperty("nombres")
    private String nombres;

    @JsonProperty("apellidos")
    private String apellidos;

    @JsonProperty("rut")
    private Long rut;

    @JsonProperty("dv")
    private String dv;

    @JsonProperty("fechaNacimiento")
    private LocalDate fechaNacimiento;

    @JsonProperty("correoElectronico")
    private String correoElectronico;

    // contrasena omitida intencionalmente
}
