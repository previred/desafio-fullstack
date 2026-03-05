import { describe, it, expect } from 'vitest';
import { formatDate, calculateAge } from './formatDate';

describe('formatDate', () => {
  it('formatea fecha correctamente', () => {
    const result = formatDate('1990-05-15');
    expect(result).toContain('1990');
  });
});

describe('calculateAge', () => {
  it('calcula edad correctamente', () => {
    const today = new Date();
    const birthYear = today.getFullYear() - 30;
    const birthDate = `${birthYear}-01-01`;
    
    const age = calculateAge(birthDate);
    expect(age).toBeGreaterThanOrEqual(29);
    expect(age).toBeLessThanOrEqual(30);
  });

  it('calcula edad para persona joven', () => {
    const today = new Date();
    const birthYear = today.getFullYear() - 18;
    const birthDate = `${birthYear}-06-15`;
    
    const age = calculateAge(birthDate);
    expect(age).toBeGreaterThanOrEqual(17);
    expect(age).toBeLessThanOrEqual(18);
  });
});
