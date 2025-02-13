-- data.sql

CREATE TABLE IF NOT EXISTS Usuario (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombres VARCHAR(255) NOT NULL,
    apellidos VARCHAR(255),
    rut INT,
    dv VARCHAR(255),
    fecha_nacimiento DATETIME,
    correo_electronico VARCHAR(255),
    contrasena VARCHAR(255)
);


INSERT INTO Usuario (nombres,apellidos,rut,dv,fecha_nacimiento,correo_electronico,contrasena)
SELECT
'Emel',
'Mora Fernandez',
456788568,
'7',
'2025-02-10 14:00:00',
'emelmora@gmail.com',
'123456*'
WHERE NOT EXISTS (SELECT 1 FROM Usuario WHERE nombres = 'admin');

INSERT INTO Usuario (nombres,apellidos,rut,dv,fecha_nacimiento,correo_electronico,contrasena)
SELECT
'Carlos Andres',
'Medina Arias',
456722221,
'8',
'2025-02-10 14:00:00',
'carlos.medina@gmail.com',
'112233*'
WHERE NOT EXISTS (SELECT 1 FROM Usuario WHERE nombres = 'admin2');









