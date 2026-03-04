package cl.test.usermanager.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.*;
import lombok.*;

import java.time.LocalDate;

/**
 * DTO de entrada para operaciones de creación y actualización.
 * Contiene todas las restricciones de validación vía Bean Validation (JSR-380).
 */
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class UsuarioRequest {

    @NotBlank(message = "El campo nombres es obligatorio")
    @Size(min = 2, max = 100, message = "nombres debe tener entre 2 y 100 caracteres")
    @JsonProperty("nombres")
    private String nombres;

    @NotBlank(message = "El campo apellidos es obligatorio")
    @Size(min = 2, max = 100, message = "apellidos debe tener entre 2 y 100 caracteres")
    @JsonProperty("apellidos")
    private String apellidos;

    @NotNull(message = "El campo rut es obligatorio")
    @Positive(message = "El rut debe ser un número positivo")
    @JsonProperty("rut")
    private Long rut;

    @NotBlank(message = "El campo dv es obligatorio")
    @Pattern(regexp = "^[0-9Kk]$", message = "El dv debe ser un dígito (0-9) o la letra K")
    @JsonProperty("dv")
    private String dv;

    @NotNull(message = "El campo fechaNacimiento es obligatorio")
    @Past(message = "La fechaNacimiento debe ser una fecha en el pasado")
    @JsonProperty("fechaNacimiento")
    private LocalDate fechaNacimiento;

    @NotBlank(message = "El campo correoElectronico es obligatorio")
    @Email(message = "El correoElectronico no tiene un formato válido")
    @Size(max = 150, message = "correoElectronico no puede superar los 150 caracteres")
    @JsonProperty("correoElectronico")
    private String correoElectronico;

    @NotBlank(message = "El campo contrasena es obligatorio")
    @Size(min = 6, max = 100, message = "contrasena debe tener entre 6 y 100 caracteres")
    @JsonProperty("contrasena")
    private String contrasena;
}
