import { z } from 'zod';
import { validateRut } from '../utils';

export const userSchema = z.object({
  nombres: z
    .string()
    .min(2, 'El nombre debe tener al menos 2 caracteres')
    .max(50, 'El nombre no puede exceder 50 caracteres'),
  apellidos: z
    .string()
    .min(2, 'Los apellidos deben tener al menos 2 caracteres')
    .max(50, 'Los apellidos no pueden exceder 50 caracteres'),
  rut: z
    .number({ error: 'El RUT debe ser un numero' })
    .min(1000000, 'El RUT debe tener al menos 7 digitos')
    .max(99999999, 'El RUT no puede tener mas de 8 digitos'),
  dv: z
    .string()
    .length(1, 'El digito verificador debe tener 1 caracter')
    .regex(/^[0-9kK]$/, 'El digito verificador debe ser un numero o K'),
  fechaNacimiento: z
    .string()
    .min(1, 'La fecha de nacimiento es requerida'),
  correoElectronico: z
    .string()
    .email('El correo electronico no es valido'),
  contrasena: z
    .string()
    .min(8, 'La contrasena debe tener al menos 8 caracteres')
    .regex(/[A-Z]/, 'La contrasena debe tener al menos una mayuscula')
    .regex(/[a-z]/, 'La contrasena debe tener al menos una minuscula')
    .regex(/[0-9]/, 'La contrasena debe tener al menos un numero')
}).refine(
  (data) => validateRut(data.rut, data.dv),
  {
    message: 'El RUT ingresado no es valido',
    path: ['dv']
  }
);

export type UserFormData = z.infer<typeof userSchema>;
