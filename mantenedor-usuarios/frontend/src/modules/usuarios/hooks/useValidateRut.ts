import { useState } from 'react';

// Funcion para validar el RUT
const validarRut = (rut: string): boolean => {
    if (!rut) return false;

    // Eliminar caracteres no numericos y puntos
    rut = rut.replace(/[^\dKk]/g, '');

    // Comprobar si la longitud es valida
    if (rut.length < 2 || rut.length > 9) return false;

    // Calcular el digito verificador
    const rutNumerico = rut.slice(0, -1);  // Parte numerica
    const digitoVerificador = rut.slice(-1).toUpperCase();  // Digito verificador

    let suma = 0;
    let multiplo = 2;

    // Calcular la suma ponderada
    for (let i = rutNumerico.length - 1; i >= 0; i--) {
        suma += parseInt(rut[i]) * multiplo;
        multiplo = (multiplo === 7) ? 2 : multiplo + 1;
    }

    // Obtener el digito verificador
    const dv = 11 - (suma % 11);
    const dvEsperado = dv === 11 ? '0' : dv === 10 ? 'K' : dv.toString();

    return digitoVerificador === dvEsperado;
};

const useValidateRut = () => {
    const [isValidRut, setIsValid] = useState<boolean | null>(null);

    // Funcion para validar el RUT y actualizar el estado
    const validateRut = (rut: string) => {
        setIsValid(validarRut(rut));
    };

    return { isValidRut, validateRut };
};

export default useValidateRut;
