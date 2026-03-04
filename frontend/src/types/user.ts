export interface User {
  id: number;
  nombres: string;
  apellidos: string;
  rut: number;
  dv: string;
  fechaNacimiento: string;
  correoElectronico: string;
  contrasena: string;
}

export type UserFormData = Omit<User, "id">;

export interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}
