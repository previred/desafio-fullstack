package com.sebastianruiz.user_api.dto;

import lombok.*;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserResponseDTO {
    private Long id;
    private String nombres;
    private String apellidos;
    private Long rut;
    private String dv;
    private LocalDate fechaNacimiento;
    private String correoElectronico;
}