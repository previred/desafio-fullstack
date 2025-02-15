package com.example.MantenedorDeUsuarios.repository;

import com.example.MantenedorDeUsuarios.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
	Usuario findByRut(Long rut);

	Usuario findByCorreoElectronico(String correoElectronico);
}