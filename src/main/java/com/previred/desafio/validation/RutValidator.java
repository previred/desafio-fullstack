package com.previred.desafio.validation;

import com.previred.desafio.model.UserRequest;
import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class RutValidator implements ConstraintValidator<ValidRut, UserRequest> {

    @Override
    public boolean isValid(UserRequest request, ConstraintValidatorContext context) {
        if (request.getRut() == null || request.getDv() == null || request.getDv().isBlank()) {
            return true;
        }

        String dvEsperado = calcularDigitoVerificador(request.getRut());
        return dvEsperado.equalsIgnoreCase(request.getDv().trim());
    }

    private String calcularDigitoVerificador(Long rut) {
        int cuerpo = rut.intValue();
        int suma = 0;
        int multiplicador = 2;

        while (cuerpo > 0) {
            suma += (cuerpo % 10) * multiplicador;
            cuerpo /= 10;
            multiplicador = multiplicador == 7 ? 2 : multiplicador + 1;
        }

        int resto = 11 - (suma % 11);

        if (resto == 11) {
            return "0";
        } else if (resto == 10) {
            return "K";
        } else {
            return String.valueOf(resto);
        }
    }
}
