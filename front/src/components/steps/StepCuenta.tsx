import { TextField } from "@mui/material";
import "../../styles/Steps.css"; 

export default function StepCuenta({ form }: any) {
  const { register, formState: { errors } } = form;

  return (
    <div className="step-form">
      <TextField 
        className="text-field"
        label={errors.fechaNacimiento?.message || "Fecha de Nacimiento"} 
        type="date" 
        InputLabelProps={{ shrink: true }} 
        {...register("fecha_nacimiento")} 
        error={!!errors.fechaNacimiento} 
      />
      <TextField 
        className="text-field"
        label={errors.correoElectronico?.message || "Correo Electrónico"}
        {...register("correo_electronico")}
        error={!!errors.correoElectronico}
      />
      <TextField 
        className="text-field"
        label={errors.contrasena?.message || "Contraseña"}
        type="password"
        {...register("contrasena")}
        error={!!errors.contrasena}
      />
    </div>
  );
}
