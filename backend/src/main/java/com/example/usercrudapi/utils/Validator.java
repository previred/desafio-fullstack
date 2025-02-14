package com.example.usercrudapi.utils;

public class Validator {

    // Constructor privado para evitar la instanciación de esta clase utilitaria.
    // Es una buena práctica en clases que solo contienen métodos estáticos,
    // ya que garantiza que la clase no pueda ser instanciada accidentalmente
    // y clarifica que su propósito es servir como una colección de métodos de utilidad.
    private Validator() {
        throw new UnsupportedOperationException("This is a utility class and cannot be instantiated");
    }

    public static boolean rut(Long rut, String dv) {

        if (rut == null || dv == null || dv.isEmpty()) {
            return false;
        }

        dv = dv.toUpperCase();

        if (!dv.matches("[\\dK]")) {
            return false;
        }

        if (rut < 1000000 || rut > 99999999) {
            return false;
        }

        int sum = 0;
        int factor = 2;


        while (rut > 0) {
            sum += (rut % 10) * factor;
            rut /= 10;
            factor = factor == 7 ? 2 : factor + 1;
        }

        int remainder = sum % 11;
        int calculatedDv = 11 - remainder;

        if (calculatedDv == 10) {
            return dv.equals("K");
        }

        if (calculatedDv == 11) {
            return dv.equals("0");
        }

        return dv.equals(String.valueOf(calculatedDv));
    }
}
