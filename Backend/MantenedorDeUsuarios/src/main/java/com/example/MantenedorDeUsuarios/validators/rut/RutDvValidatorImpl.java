package com.example.MantenedorDeUsuarios.validators.rut;

import com.example.MantenedorDeUsuarios.dto.UsuarioDTO;
import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class RutDvValidatorImpl implements ConstraintValidator<RutDvValidator, UsuarioDTO> {

    @Override
    public void initialize(RutDvValidator constraintAnnotation) {
    }

    @Override
    public boolean isValid(UsuarioDTO usuarioDTO, ConstraintValidatorContext context) {
        if (usuarioDTO.getRut() == null || usuarioDTO.getDv() == null) {
            return false;
        }
        return validarRut(usuarioDTO.getRut(), usuarioDTO.getDv());
    }

    private boolean validarRut(Long rut, String dv) {
        try {
            int rutAux = rut.intValue();
            int m = 0, s = 1;
            for (; rutAux != 0; rutAux /= 10) {
                s = (s + rutAux % 10 * (9 - m++ % 6)) % 11;
            }
            char dvCalculado = (char) (s != 0 ? s + 47 : 75);
            return dv.equalsIgnoreCase(String.valueOf(dvCalculado));
        } catch (Exception e) {
            return false;
        }
    }
}