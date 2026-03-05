import { describe, it, expect } from 'vitest';
import { validateRut, calculateVerificationDigit, formatRut } from './validateRut';

describe('validateRut', () => {
  it('valida un RUT correcto con digito numerico', () => {
    expect(validateRut(12345678, '5')).toBe(true);
  });

  it('valida un RUT correcto con digito 8', () => {
    expect(validateRut(10000000, '8')).toBe(true);
  });

  it('rechaza un RUT con digito verificador incorrecto', () => {
    expect(validateRut(12345678, '0')).toBe(false);
  });

  it('rechaza un RUT muy corto', () => {
    expect(validateRut(123456, '5')).toBe(false);
  });

  it('rechaza un RUT muy largo', () => {
    expect(validateRut(123456789, '5')).toBe(false);
  });
});

describe('calculateVerificationDigit', () => {
  it('calcula digito verificador numerico', () => {
    expect(calculateVerificationDigit(12345678)).toBe('5');
  });

  it('calcula digito verificador para otro RUT', () => {
    expect(calculateVerificationDigit(10000000)).toBe('8');
  });

  it('retorna string de un caracter', () => {
    const result = calculateVerificationDigit(22222222);
    expect(result).toHaveLength(1);
  });
});

describe('formatRut', () => {
  it('formatea RUT correctamente', () => {
    expect(formatRut(12345678, '5')).toBe('12.345.678-5');
  });

  it('formatea RUT con separadores de miles', () => {
    expect(formatRut(10000000, '8')).toBe('10.000.000-8');
  });
});
