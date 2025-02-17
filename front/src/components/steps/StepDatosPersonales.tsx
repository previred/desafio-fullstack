import { TextField } from "@mui/material";
import React, { useEffect } from "react"; 
import "../../styles/Steps.css";

export default function StepDatosPersonales({ form }: any) {
    const { register, formState: { errors }, setValue, watch } = form;

   const rutValue = watch("rut", "");

   const cleanRutFormat = (rut: string) => {
     return rut.replace(/\./g, ""); 
   };

   useEffect(() => {
    if (rutValue.includes(".")) {
      setValue("rut", cleanRutFormat(rutValue), { shouldValidate: true });
    }
  }, [rutValue, setValue]);

  const isValidRut = (rut: string): boolean => {

    if (!/^\d{7,8}-[0-9Kk]$/.test(rut)) return false;
  
    const [num, dv] = rut.split("-");
    let rutNum = parseInt(num, 10);
    let suma = 0;
    let multiplicador = 2;
  
  
    while (rutNum > 0) {
      suma += (rutNum % 10) * multiplicador;
      rutNum = Math.floor(rutNum / 10);
      multiplicador = multiplicador === 7 ? 2 : multiplicador + 1;
    }
  
    const resto = suma % 11;
    const dvCalculado = 11 - resto === 11 ? "0" : 11 - resto === 10 ? "K" : (11 - resto).toString();
  
    //  Comparar el dígito verificador ingresado con el calculado
    return dvCalculado === dv.toUpperCase();
  };
  
  

  return (
    <div className="step-form">
      <TextField 
        className="text-field"
        label={errors.nombres?.message || "Nombres"} 
        {...register("nombres", { required: "El nombre es obligatorio" })}
        error={!!errors.nombres}
      />
      <TextField 
        className="text-field"
        label={errors.apellidos?.message || "Apellidos"}
        {...register("apellidos", { required: "El apellido es obligatorio" })}
        error={!!errors.apellidos}
      />
       <TextField 
        className="text-field"
        label={errors.rut?.message || "RUT (Ej: 12.345.678-9)"}
        {...register("rut", {
          required: "El RUT es obligatorio",
          validate: (value: string) => isValidRut(value) || "El RUT ingresado no es válido"
        })}
        value={rutValue} // Se mantiene el valor actual del RUT
        onBlur={() => setValue("rut", cleanRutFormat(rutValue))} // Al salir, limpia el formato
        error={!!errors.rut}
      />
    </div>
  );
  
}
