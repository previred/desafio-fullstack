import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Button, Paper, Container, Typography, Stepper, Step, StepLabel, Box } from "@mui/material";
import StepDatosPersonales from "./steps/StepDatosPersonales";
import StepCuenta from "./steps/StepCuenta";
import StepConfirmacion from "./steps/StepConfirmacion";
import "../styles/UserForm.css"; 


const isValidRut = (rut: string): boolean => {
    if (!/^\d{7,8}-[0-9Kk]$/.test(rut)) return false; 
  
    const [num, dv] = rut.split("-");
    let rutNum = parseInt(num, 10);
    let suma = 0;
    let multiplicador = 2;
  
    // Algoritmo de validación del RUT (Módulo 11)
    while (rutNum > 0) {
      suma += (rutNum % 10) * multiplicador;
      rutNum = Math.floor(rutNum / 10);
      multiplicador = multiplicador === 7 ? 2 : multiplicador + 1;
    }
  
    const resto = suma % 11;
    const dvCalculado = 11 - resto === 11 ? "0" : 11 - resto === 10 ? "K" : (11 - resto).toString();
  
    return dvCalculado === dv.toUpperCase();
  };
  
  const combinedSchema = yup.object({
    nombres: yup.string().when("$step", {
      is: 0,
      then: (schema) => schema.matches(/^[A-Za-zÁÉÍÓÚáéíóúñÑ ]+$/, " Solo letras permitidas").required(" Campo requerido"),
      otherwise: (schema) => schema.notRequired(),
    }),
    apellidos: yup.string().when("$step", {
      is: 0,
      then: (schema) => schema.matches(/^[A-Za-zÁÉÍÓÚáéíóúñÑ ]+$/, " Solo letras permitidas").required(" Campo requerido"),
      otherwise: (schema) => schema.notRequired(),
    }),
    rut: yup.string().when("$step", {
      is: 0,
      then: (schema) =>
        schema
          .matches(/^\d{7,8}-[0-9Kk]$/, " Formato inválido (Ej: 12345678-9)")
          .required(" Campo requerido")
          .test("isValidRut", " El RUT ingresado no es válido", (value) => (value ? isValidRut(value) : false)),
      otherwise: (schema) => schema.notRequired(),
    }),
    fecha_nacimiento: yup.string().when("$step", {
      is: 1,
      then: (schema) => schema.required(" Campo requerido"),
      otherwise: (schema) => schema.notRequired(),
    }),
    correo_electronico: yup.string().when("$step", {
      is: 1,
      then: (schema) => schema.email(" Ingrese un correo válido").required(" Campo requerido"),
      otherwise: (schema) => schema.notRequired(),
    }),
    contrasena: yup.string().when("$step", {
      is: 1,
      then: (schema) =>
        schema
          .min(8, " Mínimo 8 caracteres")
          .matches(/[A-Z]/, " Debe contener una mayúscula")
          .matches(/[0-9]/, " Debe contener un número")
          .matches(/[^A-Za-z0-9]/, " Debe contener un carácter especial")
          .required(" Campo requerido"),
      otherwise: (schema) => schema.notRequired(),
    }),
  });
  
export default function UserForm({ defaultValues, onSubmit }: any) {
  const [activeStep, setActiveStep] = useState(0);
  const steps = ["Datos Personales", "Cuenta", "Confirmación"];

  const form = useForm({
    defaultValues,
    resolver: yupResolver(combinedSchema),
    mode: "onChange",
    context: { step: activeStep }, 
  });

  const { handleSubmit, trigger } = form;

  const handleNext = async () => {
    const isStepValid = await trigger();
    if (isStepValid) {
      setActiveStep((prevStep) => prevStep + 1);
    }
  };

  return (
    <Container className="container">
      <Paper elevation={3} className="paper">
        <Typography variant="h5">Registro de Usuario</Typography>

        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 4 }}>
          {activeStep === 0 && <StepDatosPersonales form={form} />}
          {activeStep === 1 && <StepCuenta form={form} />}
          {activeStep === 2 && <StepConfirmacion />}

          <Box className="button-container">
            {activeStep > 0 && <Button variant="outlined" onClick={() => setActiveStep(activeStep - 1)}>Anterior</Button>}
            {activeStep < steps.length - 1 && (
              <Button variant="contained" onClick={handleNext}>
                Siguiente
              </Button>
            )}
            {activeStep === steps.length - 1 && (
              <Button type="submit" variant="contained" color="success">
                Confirmar
              </Button>
            )}
          </Box>
        </Box>
      </Paper>
    </Container>
  );
}
