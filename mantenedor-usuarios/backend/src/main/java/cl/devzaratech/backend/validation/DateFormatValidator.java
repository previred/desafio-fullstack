package cl.devzaratech.backend.validation;

import cl.devzaratech.backend.annotation.ValidDateFormat;
import cl.devzaratech.backend.config.JacksonConfig;
import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;
import org.springframework.beans.factory.annotation.Autowired;

import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.TimeZone;

public class DateFormatValidator implements ConstraintValidator<ValidDateFormat, String> {

    private final JacksonConfig jacksonConfig;

    @Autowired
    public DateFormatValidator(JacksonConfig jacksonConfig) {
        this.jacksonConfig = jacksonConfig;
    }


    private static final String DATE_PATTERN = "YYYY-MM-DD";
    private static final SimpleDateFormat DATE_FORMATTER = new SimpleDateFormat(DATE_PATTERN);

    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {

        String datePattern = jacksonConfig.getDateFormat();  // Obtener el formato dinamico
        String timeZone = jacksonConfig.getTimeZone();       // Obtener la zona horaria

        SimpleDateFormat dateFormatter = new SimpleDateFormat(datePattern);
        dateFormatter.setTimeZone(TimeZone.getTimeZone(timeZone));  // Establecer la zona horaria


        if (value == null || value.isEmpty()) {
            return true; // Se considera valido si esta vacio o nulo
        }

        // Verificar que coincida con el patron 'yyyy-MM-dd'
        if (!value.matches("^\\d{4}-\\d{2}-\\d{2}$")) {
            return false; // Si no coincide con el patron, es invalido
        }

        try {
            dateFormatter.setLenient(false); // Desactivar el modo leniente
            dateFormatter.parse(value);  // Intentamos parsear la fecha
            return true; // Si la fecha es valida, el parseo fue exitoso
        } catch (ParseException e) {
            return false; // Si ocurre un error al parsear, es invalido
        }
    }

}