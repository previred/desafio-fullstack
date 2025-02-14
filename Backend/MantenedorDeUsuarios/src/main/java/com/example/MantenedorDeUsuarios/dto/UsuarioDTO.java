package com.example.MantenedorDeUsuarios.dto;

import java.util.Date;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import com.example.MantenedorDeUsuarios.validators.rut.RutDvValidator;
import com.example.MantenedorDeUsuarios.validators.email.EmailValidator;

@RutDvValidator(message = "El RUT y DV no son válidos")
public class UsuarioDTO {

    private Long id;

    @NotNull(message = "El campo nombres es obligatorio")
    @Size(min = 1, max = 50, message = "El campo nombres debe tener entre 1 y 50 caracteres")
    private String nombres;

    @NotNull(message = "El campo apellidos es obligatorio")
	@Size(min = 1, max = 50, message = "El campo apellidos debe tener entre 1 y 50 caracteres")
    private String apellidos;

    @NotNull(message = "El campo rut es obligatorio")
	@Min(value = 1, message = "El campo rut no puede estar vacío")
	@Max(value = 99999999, message = "El campo rut no puede ser mayor a 99999999")
    private Long rut;

    @NotNull(message = "El campo dv es obligatorio")
	@Size(min = 1, max = 1, message = "El campo dv debe tener 1 caracter")
    private String dv;

    @NotNull(message = "El campo fechaNacimiento es obligatorio")
    private Date fechaNacimiento;

    @NotNull(message = "El campo correoElectronico es obligatorio")
    @EmailValidator(message = "El correo electrónico es inválido")
    private String correoElectronico;

    @NotNull(message = "El campo contrasena es obligatorio")
	@Size(min = 8, max = 50, message = "El campo contrasena debe tener entre 8 y 50 caracteres")
    private String contrasena;

    // Getters and Setters

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNombres() {
        return nombres;
    }

    public void setNombres(String nombres) {
        this.nombres = nombres;
    }

    public String getApellidos() {
        return apellidos;
    }

    public void setApellidos(String apellidos) {
        this.apellidos = apellidos;
    }

    public Long getRut() {
        return rut;
    }

    public void setRut(Long rut) {
        this.rut = rut;
    }

    public String getDv() {
        return dv;
    }

    public void setDv(String dv) {
        this.dv = dv;
    }

    public Date getFechaNacimiento() {
        return fechaNacimiento;
    }

    public void setFechaNacimiento(Date fechaNacimiento) {
        this.fechaNacimiento = fechaNacimiento;
    }

    public String getCorreoElectronico() {
        return correoElectronico;
    }

    public void setCorreoElectronico(String correoElectronico) {
        this.correoElectronico = correoElectronico;
    }

    public String getContrasena() {
        return contrasena;
    }

    public void setContrasena(String contrasena) {
        this.contrasena = contrasena;
    }
}