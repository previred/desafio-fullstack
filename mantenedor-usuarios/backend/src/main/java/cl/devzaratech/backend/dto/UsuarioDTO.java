package cl.devzaratech.backend.dto;

import cl.devzaratech.backend.annotation.ValidDateFormat;
import cl.devzaratech.backend.annotation.ValidRutDV;
import cl.devzaratech.backend.annotation.ValidRutNumberFormat;


import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.*;

@Schema(description = "DTO para crear usuarios")
@ValidRutDV
public record UsuarioDTO(

        //@NotBlank(message = "El ID es obligatorio")
        Long id,

        @NotBlank(message = "Los nombres son obligatorios")
        String nombres,

        @NotBlank(message = "Los apellidos son obligatorios")
        String apellidos,

        @ValidRutNumberFormat
        Long rut,

        @NotBlank(message = "El digito verificador es obligatorio")
        @Pattern(regexp = "^[0-9Kk]$", message = "El digito verificador debe ser un numero o la letra 'K'")
        String dv,

        @ValidDateFormat
        String fechaNacimiento,

        @NotBlank(message = "El correo electronico es obligatorio")
        @Email(message = "El correo electronico debe tener un formato valido")
        String correoElectronico,

        @NotBlank(message = "La contrasena es obligatoria")
        @Size(min = 6, message = "La contrasena debe tener al menos 6 caracteres")
        String contrasena
) {}
