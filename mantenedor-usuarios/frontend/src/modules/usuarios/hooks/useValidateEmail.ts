import { useState } from 'react';

// Función para validar el email con una expresión regular más completa
const validarEmail = (email: string): boolean => {
    if (!email) return false;

    // Expresión regular mejorada para validar el formato de un email
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    return regex.test(email);
};

const useValidateEmail = () => {
    const [isValidEmail, setIsValid] = useState<boolean | null>(null);

    // Función para validar el email y actualizar el estado
    const validateEmail = (email: string) => {
        setIsValid(validarEmail(email));
    };

    return { isValidEmail, validateEmail };
};

export default useValidateEmail;
