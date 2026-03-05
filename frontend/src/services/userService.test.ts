import { describe, it, expect, vi, beforeEach } from 'vitest';
import { userService } from './userService';

const mockUser = {
  id: 1,
  nombres: 'Juan',
  apellidos: 'Perez',
  rut: 12345678,
  dv: '5',
  fechaNacimiento: '1990-01-01',
  correoElectronico: 'juan@email.com',
  contrasena: 'Password123'
};

describe('userService', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('getAll retorna lista de usuarios', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve([mockUser])
    });

    const result = await userService.getAll();
    expect(result).toHaveLength(1);
    expect(result[0].nombres).toBe('Juan');
  });

  it('getAll lanza error si falla', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false
    });

    await expect(userService.getAll()).rejects.toThrow('Error al obtener usuarios');
  });

  it('create envia datos correctamente', async () => {
    const newUser = { ...mockUser, id: 2 };
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(newUser)
    });

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { id, ...userData } = mockUser;
    const result = await userService.create(userData);
    
    expect(fetch).toHaveBeenCalledWith('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    expect(result.id).toBe(2);
  });

  it('delete llama al endpoint correcto', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true
    });

    await userService.delete(1);
    
    expect(fetch).toHaveBeenCalledWith('/api/users/1', {
      method: 'DELETE'
    });
  });
});
