package cl.devzaratech.backend.entity;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

import java.util.Date;

@Entity
@Table(name = "usuarios", uniqueConstraints = {
        @UniqueConstraint(columnNames = "rut")  // Garantiza que el RUT sea unico en la BD
})
@Schema(description = "Entidad de usuario")
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false)
    @Schema(description = "Nombres del usuario", example = "Juan")
    private String nombres;

    @NotBlank
    @Column(nullable = false)
    @Schema(description = "Apellidos del usuario", example = "Perez")
    private String apellidos;

    @Column(nullable = false, unique = true)
    @Schema(description = "RUT del usuario sin digito verificador", example = "12345678")
    private Long rut;

    @NotBlank
    @Column(nullable = false)
    @Schema(description = "Digito verificador del RUT", example = "K")
    private String dv;

    @Temporal(TemporalType.DATE)
    @Column(nullable = false)
    @Schema(description = "Fecha de nacimiento", example = "1990-05-15")
    private Date fechaNacimiento;

    @Email
    @Column(nullable = false, unique = true)
    @Schema(description = "Correo electronico", example = "juan.perez@email.com")
    private String correoElectronico;

    @NotBlank
    @Column(nullable = false)
    @Schema(description = "Contrasena encriptada")
    private String contrasena;

    // Getters y Setters

    public String getApellidos() {
        return apellidos;
    }

    public Usuario setApellidos(String apellidos) {
        this.apellidos = apellidos;
        return this;
    }

    public Long getId() {
        return id;
    }

    public Usuario setId(Long id) {
        this.id = id;
        return this;
    }

    public String getNombres() {
        return nombres;
    }

    public Usuario setNombres(String nombres) {
        this.nombres = nombres;
        return this;
    }

    public Long getRut() {
        return rut;
    }

    public Usuario setRut(Long rut) {
        this.rut = rut;
        return this;
    }

    public String getDv() {
        return dv;
    }

    public Usuario setDv(String dv) {
        this.dv = dv.toUpperCase();
        return this;
    }

    public Date getFechaNacimiento() {
        return fechaNacimiento;
    }

    public Usuario setFechaNacimiento(Date fechaNacimiento) {
        this.fechaNacimiento = fechaNacimiento;
        return this;
    }

    public String getCorreoElectronico() {
        return correoElectronico;
    }

    public Usuario setCorreoElectronico(String correoElectronico) {
        this.correoElectronico = correoElectronico;
        return this;
    }

    public String getContrasena() {
        return contrasena;
    }

    public Usuario setContrasena(String contrasena) {
        this.contrasena = contrasena;
        return this;
    }
}