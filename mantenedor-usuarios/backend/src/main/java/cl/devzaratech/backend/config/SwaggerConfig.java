package cl.devzaratech.backend.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SwaggerConfig {
    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("API de Administracion de Usuarios - Desafio Previred")
                        .version("1.0")
                        .description("API para gestion de usuarios en memoria usando H2."));
    }

    private Contact apiContact() {
        return new Contact()
                .name("David Angelo Zarate Contreras")
                .email("david.zc.chile@gmail.com")
                .url("https://www.linkedin.com/in/dzaratecontreras/");
    }

    /*
    private License apiLicense() {
        return new License()
                .name("MIT License")
                .url("https://opensource.org/licenses/MIT");
    }

    */

}
