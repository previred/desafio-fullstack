package com.example.MantenedorDeUsuarios;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication()
@EnableJpaRepositories(basePackages = "com.example.MantenedorDeUsuarios.repository")
@EntityScan(basePackages = "com.example.MantenedorDeUsuarios.model")
public class MantenedorDeUsuariosApplication {

	public static void main(String[] args) {
		SpringApplication.run(MantenedorDeUsuariosApplication.class, args);
	}

}
