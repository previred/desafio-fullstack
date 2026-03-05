import type { User, CreateUserDto, UpdateUserDto } from '../types';

const API_URL = '/api/users';

export const userService = {
  async getAll(): Promise<User[]> {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error('Error al obtener usuarios');
    }
    return response.json();
  },

  async getById(id: number): Promise<User> {
    const response = await fetch(`${API_URL}/${id}`);
    if (!response.ok) {
      throw new Error('Usuario no encontrado');
    }
    return response.json();
  },

  async create(data: CreateUserDto): Promise<User> {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) {
      throw new Error('Error al crear usuario');
    }
    return response.json();
  },

  async update(id: number, data: UpdateUserDto): Promise<User> {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) {
      throw new Error('Error al actualizar usuario');
    }
    return response.json();
  },

  async delete(id: number): Promise<void> {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) {
      throw new Error('Error al eliminar usuario');
    }
  }
};
