package cl.test.usermanager.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.servers.Server;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI userManagerOpenAPI() {
        return new OpenAPI()
            .info(new Info()
                .title("User Manager API")
                .description("API RESTful para el mantenimiento de usuarios del sistema.")
                .version("1.0.0")
                .contact(new Contact()
                    .name("User Manager")
                    .email("contacto@usermanager.cl")))
            .servers(List.of(
                new Server()
                    .url("http://localhost:8080")
                    .description("Servidor local de desarrollo")));
    }
}
