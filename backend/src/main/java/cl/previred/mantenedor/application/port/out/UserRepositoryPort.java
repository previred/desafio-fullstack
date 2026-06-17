package cl.previred.mantenedor.application.port.out;

import java.util.Optional;
import java.util.List;

import cl.previred.mantenedor.domain.User;

/**
 * UserRepositoryPort.
 *
 * @author Roberto Salinas
 * @version 1.0
 */
public interface UserRepositoryPort {
    User save(User user);
    Optional<User> findById(Long id);
    List<User> findAll();
    void deleteById(Long id);
    boolean existsByCorreoElectronico(String correoElectronico);
}
