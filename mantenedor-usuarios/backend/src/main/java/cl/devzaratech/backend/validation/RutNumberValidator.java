package cl.devzaratech.backend.validation;

import cl.devzaratech.backend.annotation.ValidRutNumberFormat;
import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

import java.io.IOException;

public class RutNumberValidator implements ConstraintValidator<ValidRutNumberFormat, Long> {

    @Override
    public boolean isValid(Long value, ConstraintValidatorContext context) {
        if (value == null) {
            return false;  // No permitir fechas nulas
        }

        try {

            String rutStr = value.toString();

            // Validamos que solo contenga numeros
            if (!rutStr.matches("^[0-9]{7,8}$")) {
                throw new IOException("El RUT debe contener solo numeros y tener entre 7 y 8 digitos");
            }

            return true;  // La fecha es valida
        } catch (Exception e) {
            return false;  // Si hay error, la fecha no es valida
        }
    }

}
