package cl.devzaratech.backend.validation;

import cl.devzaratech.backend.annotation.ValidRutDV;
import cl.devzaratech.backend.dto.UsuarioDTO;
import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;


public class RutDVValidator implements ConstraintValidator<ValidRutDV, UsuarioDTO> {

    @Override
    public void initialize(ValidRutDV constraintAnnotation) {
    }

    @Override
    public boolean isValid(UsuarioDTO usuarioDTO, ConstraintValidatorContext context) {
        if (usuarioDTO == null) {
            return true;  // Si el DTO es null, no validamos
        }

        Long rut = usuarioDTO.rut();
        String dv = usuarioDTO.dv();

        // Validar que ambos valores sean validos
        if (rut == null || dv == null || dv.isEmpty()) {
            return false;
        }

        // Llamamos a una funcion que valida el RUT
        return isRutValid(rut, dv);
    }

    // Metodo para validar el RUT
    private boolean isRutValid(Long rut, String dv) {
        // Aqui va tu logica para validar el RUT y el digito verificador
        // Por ejemplo, convertimos el RUT a un numero y calculamos el DV.
        // Esta es una implementacion basica de la validacion:

        int suma = 0;
        int factor = 2;

        // Se debe convertir el rut a un string y hacer las operaciones sobre los digitos
        String rutStr = rut.toString();
        for (int i = rutStr.length() - 1; i >= 0; i--) {
            suma += Character.getNumericValue(rutStr.charAt(i)) * factor;
            factor = (factor == 7) ? 2 : factor + 1;
        }

        // Validacion del digito verificador (usualmente K es considerado 10 en la validacion)
        int calculoDV = 11 - (suma % 11);
        String dvCalculado = (calculoDV == 11) ? "0" : (calculoDV == 10) ? "K" : String.valueOf(calculoDV);

        return dv.equalsIgnoreCase(dvCalculado);  // Comparamos el DV calculado con el ingresado
    }
}