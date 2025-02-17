package cl.devzaratech.backend.annotation;

import cl.devzaratech.backend.validation.DateFormatValidator;
import jakarta.validation.Constraint;
import jakarta.validation.Payload;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

@Constraint(validatedBy = DateFormatValidator.class)
@Target({ ElementType.FIELD })
@Retention(RetentionPolicy.RUNTIME)
public @interface ValidDateFormat {
    String message() default "La fecha debe estar en formato YYYY-MM-DD y ser valida.";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}
