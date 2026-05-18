package cl.desafio.fullstack.backend.domain.repository;

import cl.desafio.fullstack.backend.domain.model.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<UserEntity, Long> {

    boolean existsByRut(Long rut);

    boolean existsByCorreoElectronico(String correoElectronico);

    boolean existsByRutAndIdNot(Long rut, Long id);

    boolean existsByCorreoElectronicoAndIdNot(String correoElectronico, Long id);
}
