package com.example.prueba.entity;

import com.example.prueba.models.RequestUsuarioDTO;
import jakarta.persistence.*;
import lombok.Data;

import java.util.Date;

@Entity
@Data
@Table(name = "users")
public class UserEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nombres;
    private String apellidos;
    private Long rut;
    private int dv;
    private Date fechaNacimiento;
    private String correoElectronico;
    private String contrasena;

    public UserEntity(RequestUsuarioDTO dto) {
        this.nombres = dto.getNombres();
        this.apellidos = dto.getApellidos();
        this.rut = Long.valueOf(dto.getRut().replaceAll(".{2}$", "") );
        this.dv = Integer.parseInt(dto.getRut().substring(dto.getRut().length()-1));
        this.fechaNacimiento = dto.getFechaNacimiento();
        this.correoElectronico = dto.getCorreoElectronico();
        this.contrasena = dto.getContrasena();
    }

    public UserEntity() {

    }
}
