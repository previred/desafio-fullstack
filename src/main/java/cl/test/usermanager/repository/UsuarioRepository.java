package cl.test.usermanager.repository;

import cl.test.usermanager.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repositorio Spring Data JPA para la entidad Usuario.
 * JpaRepository provee CRUD completo; los métodos derivados
 * validan unicidad de RUT y correo.
 */
@Repository
public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    boolean existsByRut(Long rut);

    boolean existsByCorreoElectronico(String correoElectronico);

    boolean existsByRutAndIdNot(Long rut, Long id);

    boolean existsByCorreoElectronicoAndIdNot(String correoElectronico, Long id);
}
