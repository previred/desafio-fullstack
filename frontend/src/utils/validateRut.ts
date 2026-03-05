// Algoritmo Modulo 11 para calcular digito verificador del RUT chileno
export const calculateVerificationDigit = (rut: number): string => {
  let sum = 0;
  let multiplier = 2;
  const rutString = rut.toString();

  // Se recorre de derecha a izquierda multiplicando por 2,3,4,5,6,7,2,3...
  for (let i = rutString.length - 1; i >= 0; i--) {
    sum += parseInt(rutString[i]) * multiplier;
    multiplier = multiplier === 7 ? 2 : multiplier + 1;
  }

  const remainder = sum % 11;
  const digit = 11 - remainder;

  if (digit === 11) return '0';
  if (digit === 10) return 'K';
  return digit.toString();
};

export const validateRut = (rut: number, dv: string): boolean => {
  if (!rut || rut < 1000000 || rut > 99999999) {
    return false;
  }

  const calculatedDv = calculateVerificationDigit(rut);
  return calculatedDv === dv.toUpperCase();
};

export const formatRut = (rut: number, dv: string): string => {
  const rutString = rut.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${rutString}-${dv}`;
};
