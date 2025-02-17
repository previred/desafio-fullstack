import { Usuario } from '../models/Usuario';

const API_URL = "http://localhost:8080/api/usuarios";

export const fetchUsuarios = async (): Promise<{ status: number, data: Usuario[] | null }> => {
  const response = await fetch(API_URL);
  let data: Usuario[] | null = null;

  if (response.ok) {
    try {
      data = await response.json();
    } catch (error) {
      console.error('Error al parsear el JSON:', error);
      data = null;
    }
  }

  return { status: response.status, data };
};

export const addUsuario = async (usuario: Usuario): Promise<{ status: number, data: Usuario | null }> => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(usuario),
  });

  let data: Usuario | null = null;

  // Si la respuesta es exitosa, intentamos leer el cuerpo como JSON
  if (response.ok) {
    try {
      data = await response.json();
    } catch (error) {
      console.error('Error al parsear el JSON:', error);
      data = null;
    }
  }

  // Si la respuesta no es exitosa, podemos manejar el error de otra forma
  return { status: response.status, data };
};

export const updateUsuario = async (usuario: Usuario): Promise<{ status: number, data: Usuario | null }> => {
  const response = await fetch(`${API_URL}/id/${usuario.id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(usuario),
  });

  const data = await response.json();

  // Devolver el estado y los datos correspondientes segun el codigo de respuesta
  if (response.ok) {
    return { status: response.status, data };
  } else {
    // En caso de error, lanzar el codigo de error junto con el mensaje de error
    return { status: response.status, data: null };
  }
};

export const deleteUsuario = async (id: number): Promise<{ status: number, data: Usuario | null }> => {
  const response = await fetch(`${API_URL}/id/${id}`, {
    method: 'DELETE',
  });

  // Comprobar si la respuesta tiene contenido antes de intentar parsear como JSON
  let data: Usuario | null = null;
  if (response.ok && response.status !== 204) { // Status 204 (No Content) no tiene cuerpo
    try {
      data = await response.json(); // Si tiene contenido, intenta parsearlo
    } catch (error) {
      console.error('Error al parsear el JSON:', error);
      // Si no puede parsearse, podemos devolver null o manejar el error de otra forma
      data = null;
    }
  }

  // Devolver el estado y los datos correspondientes segun el código de respuesta
  return { status: response.status, data };
};