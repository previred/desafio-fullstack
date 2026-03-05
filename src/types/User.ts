export interface User {
  id?: number;
  nombres: string;
  apellidos: string;
  rut: number | null;
  dv: string;
  fechaNacimiento: string;
  correoElectronico: string;
  contrasena: string;
}