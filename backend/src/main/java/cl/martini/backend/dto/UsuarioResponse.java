package cl.martini.backend.dto;

import java.time.LocalDate;

public record UsuarioResponse(
        Long id,
        String nombres,
        String apellidos,
        Long rut,
        String dv,
        LocalDate fechaNacimiento,
        String correoElectronico
) {}