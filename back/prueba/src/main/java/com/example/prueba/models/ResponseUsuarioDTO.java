package com.example.prueba.models;

import com.example.prueba.entity.UserEntity;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;

@Data
@NoArgsConstructor
public class ResponseUsuarioDTO {

    @JsonProperty("id")
    private Long id;
    @JsonProperty("nombres")
    private String nombres;
    @JsonProperty("apellidos")
    private String apellidos;
    @JsonProperty("rut")
    private String rut;
    @JsonProperty("fecha_nacimiento")
    private Date fechaNacimiento;
    @JsonProperty("correo_electronico")
    private String correoElectronico;

    public ResponseUsuarioDTO(UserEntity dto){

        this.id = dto.getId();

        this.nombres = dto.getNombres();
        this.apellidos = dto.getApellidos();
        this.rut = dto.getRut()+"-"+ dto.getDv();
        this.fechaNacimiento = dto.getFechaNacimiento();
        this.correoElectronico = dto.getCorreoElectronico();
    }
}

