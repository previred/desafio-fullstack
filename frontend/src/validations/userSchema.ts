import * as yup from "yup";

export const userSchema = (isEditing: boolean) =>
  yup.object().shape({
    nombres: yup
      .string()
      .required("El nombre es requerido")
      .min(3, "El nombre debe tener al menos 3 caracteres"),
    apellidos: yup
      .string()
      .required("El apellido es requerido")
      .min(3, "El apellido debe tener al menos 3 caracteres"),
    rut: yup
      .number()
      .required("El RUT es requerido")
      .min(1000000, "El RUT debe tener al menos 7 dígitos")
      .max(99999999, "El RUT no puede tener más de 8 dígitos"),
    dv: yup
      .string()
      .required("El dígito verificador es requerido")
      .matches(/^[0-9kK]$/, "El DV debe ser un número o la letra K"),
    fechaNacimiento: yup
      .string()
      .required("La fecha de nacimiento es requerida"),
    correoElectronico: yup
      .string()
      .email("Correo invalido")
      .required("El correo electrónico es requerido"),
    contrasena: isEditing
      ? yup.string().optional().min(6, "Mínimo 6 caracteres")
      : yup
          .string()
          .required("La contraseña es requerida")
          .min(6, "Mínimo 6 caracteres"),
  });
