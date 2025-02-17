package com.example.prueba.utils;

public class RutValidator {

    public static boolean isValidRut(String rut) {
        if (rut == null || rut.isEmpty()) {
            return false;
        }
        // Eliminar puntos y guion
        rut = rut.replace(".", "").replace("-", "");

        // Verificar longitud mínima (un RUT sin puntos ni guion debe tener al menos 8 caracteres)
        if (rut.length() < 8 || rut.length() > 9) {
            return false;
        }
        try {
            // Extraer el número y el dígito verificador
            String rutNumerico = rut.substring(0, rut.length() - 1);
            char dv = rut.charAt(rut.length() - 1);

            // Calcular el dígito verificador esperado
            int dvCalculado = calcularDigitoVerificador(Integer.parseInt(rutNumerico));

            // Comparar el dígito verificador esperado con el ingresado
            return dvCalculado == convertirDvAEntero(dv);
        } catch (NumberFormatException e) {
            return false;
        }
    }

    private static int calcularDigitoVerificador(int rut) {
        int suma = 0;
        int multiplicador = 2;

        while (rut > 0) {
            suma += (rut % 10) * multiplicador;
            rut /= 10;
            multiplicador = (multiplicador == 7) ? 2 : multiplicador + 1;
        }

        int resto = suma % 11;
        int dv = 11 - resto;

        return (dv == 11) ? 0 : (dv == 10) ? -1 : dv;
    }

    private static int convertirDvAEntero(char dv) {
        if (dv == 'K' || dv == 'k') {
            return -1; // En el sistema chileno, el dígito verificador "K" representa -1
        }
        return Character.isDigit(dv) ? Character.getNumericValue(dv) : -2;
    }
}
