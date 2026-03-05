import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useDebounce } from './useDebounce';

describe('useDebounce', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('retorna el valor inicial inmediatamente', () => {
    const { result } = renderHook(() => useDebounce('test', 500));
    expect(result.current).toBe('test');
  });

  it('no actualiza el valor antes del delay', () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 500),
      { initialProps: { value: 'inicial' } }
    );

    rerender({ value: 'nuevo' });
    vi.advanceTimersByTime(300);

    expect(result.current).toBe('inicial');
  });

  it('actualiza el valor despues del delay', () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 500),
      { initialProps: { value: 'inicial' } }
    );

    rerender({ value: 'nuevo' });
    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(result.current).toBe('nuevo');
  });

  it('cancela el timer anterior si el valor cambia', () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 500),
      { initialProps: { value: 'primero' } }
    );

    rerender({ value: 'segundo' });
    vi.advanceTimersByTime(300);
    rerender({ value: 'tercero' });
    vi.advanceTimersByTime(300);

    expect(result.current).toBe('primero');

    act(() => {
      vi.advanceTimersByTime(200);
    });

    expect(result.current).toBe('tercero');
  });

  it('usa delay por defecto de 500ms', () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value),
      { initialProps: { value: 'inicial' } }
    );

    rerender({ value: 'nuevo' });
    vi.advanceTimersByTime(499);
    expect(result.current).toBe('inicial');

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(result.current).toBe('nuevo');
  });
});
