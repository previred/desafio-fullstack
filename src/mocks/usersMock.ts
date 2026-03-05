import type { User } from "../types/User";

export const usersMock: User[] = [
  {
    id: 1,
    nombres: "Ivan",
    apellidos: "Petrov",
    rut: 20591632,
    dv: "9",
    fechaNacimiento: "1990-05-10",
    correoElectronico: "ivan.petrov@email.com",
    contrasena: "123456"
  },
  {
    id: 2,
    nombres: "Dmitri",
    apellidos: "Volkov",
    rut: 18765432,
    dv: "3",
    fechaNacimiento: "1987-08-14",
    correoElectronico: "dmitri.volkov@email.com",
    contrasena: "123456"
  },
  {
    id: 3,
    nombres: "Sergei",
    apellidos: "Kuznetsov",
    rut: 17654321,
    dv: "5",
    fechaNacimiento: "1992-03-22",
    correoElectronico: "sergei.kuznetsov@email.com",
    contrasena: "123456"
  },
  {
    id: 4,
    nombres: "Alexei",
    apellidos: "Makarov",
    rut: 16543210,
    dv: "7",
    fechaNacimiento: "1995-11-05",
    correoElectronico: "alexei.makarov@email.com",
    contrasena: "123456"
  },
  {
    id: 5,
    nombres: "Nikolai",
    apellidos: "Sidorov",
    rut: 15432109,
    dv: "2",
    fechaNacimiento: "1989-01-18",
    correoElectronico: "nikolai.sidorov@email.com",
    contrasena: "123456"
  }
];