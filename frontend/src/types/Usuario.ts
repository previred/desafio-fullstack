export interface UsuarioResponse {
  id: number;
  nombres: string;
  apellidos: string;
  rut: number;
  dv: string;
  fechaNacimiento: string; // viene como "YYYY-MM-DD" del backend
  correoElectronico: string;
}

export interface UsuarioRequest {
  nombres: string;
  apellidos: string;
  rut: number;
  dv: string;
  fechaNacimiento: string;
  correoElectronico: string;
  contrasena: string;
}