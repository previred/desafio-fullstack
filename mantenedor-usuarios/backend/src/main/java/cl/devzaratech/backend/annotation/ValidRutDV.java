package cl.devzaratech.backend.annotation;

import cl.devzaratech.backend.validation.RutDVValidator;
import jakarta.validation.Constraint;
import jakarta.validation.Payload;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

@Target({ElementType.TYPE})  // Aplica sobre la clase o DTO completo
@Retention(RetentionPolicy.RUNTIME)
@Constraint(validatedBy = RutDVValidator.class)  // Asociamos con el validador
public @interface ValidRutDV {

    String message() default "El RUT y el digito verificador no son validos";  // Mensaje de error por defecto

    Class<?>[] groups() default {};

    Class<? extends Payload>[] payload() default {};
}