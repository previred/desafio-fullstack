package com.previred.desafio.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Desafio Previred - API de Usuarios")
                        .version("1.0.0")
                        .description("API REST para la gestion de usuarios")
                        .contact(new Contact()
                                .name("Bruno Aguilera")));
    }
}
