package cl.devzaratech.backend.config;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.SerializationFeature;
import com.fasterxml.jackson.databind.module.SimpleModule;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.text.SimpleDateFormat;
import java.util.TimeZone;

@Configuration
public class JacksonConfig {

    @Value("${spring.jackson.time-zone}")
    private String timeZone;

    @Value("${spring.jackson.date-format}")
    private String dateFormat;

    @Bean
    public ObjectMapper objectMapper() {
        ObjectMapper objectMapper = new ObjectMapper();
        SimpleModule module = new SimpleModule();
        objectMapper.registerModule(module);
        objectMapper.registerModule(new JavaTimeModule());
        objectMapper.disable(SerializationFeature.WRITE_DATES_AS_TIMESTAMPS); // Evita los timestamps numericos
        objectMapper.setTimeZone(TimeZone.getTimeZone(timeZone)); // Usa la zona horaria configurada
        objectMapper.setDateFormat(new SimpleDateFormat(dateFormat)); // Usa el formato de fecha configurado
        return objectMapper;
    }

    public String getTimeZone() {
        return timeZone;
    }

    public String getDateFormat() {
        return dateFormat;
    }
}
