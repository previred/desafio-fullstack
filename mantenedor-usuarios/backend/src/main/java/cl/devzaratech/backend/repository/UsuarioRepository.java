package cl.devzaratech.backend.repository;

import cl.devzaratech.backend.entity.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    Optional<Usuario> findByRut(Long rut);
    Optional<Usuario> findByCorreoElectronico(String correoElectronico);
}