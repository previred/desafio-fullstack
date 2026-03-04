package cl.test.usermanager.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

/**
 * Entidad JPA que representa un usuario del sistema.
 *
 * Atributos según especificación:
 *   nombres, apellidos, rut (Long), dv, fechaNacimiento (Date→LocalDate),
 *   correoElectronico, contrasena.
 *
 * Esta clase es interna a la capa de persistencia; la API nunca la expone
 * directamente: toda comunicación pasa por los DTOs UsuarioRequest/UsuarioResponse.
 */
@Entity
@Table(name = "usuarios")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String nombres;

    @Column(nullable = false, length = 100)
    private String apellidos;

    @Column(nullable = false, unique = true)
    private Long rut;

    @Column(nullable = false, length = 1)
    private String dv;

    @Column(nullable = false)
    private LocalDate fechaNacimiento;

    @Column(nullable = false, unique = true, length = 150)
    private String correoElectronico;

    /** Nunca se retorna en las respuestas de la API */
    @Column(nullable = false, length = 100)
    private String contrasena;
}
