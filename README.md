# Users API

## Descripción
Users API es un mantenedor de usuarios, que realiza la gestión de estos. Permite integración con OpenAPI, para generar directamente los controladores y ver todo esto en Swagger. 

Funcionalidades principales:
- Listar usuarios
- Crear usuarios
- Eliminar usuarios
- Validaciones datos de entrada
- Documentación automática de la API

---

## Tecnologías utilizadas

- **Java 17**
- **Git**
- **Spring Boot 3.x**
- **OpenAPI 3 / Springdoc OpenAPI**
- **Maven**
- **H2 Database**
- **Swagger UI** para documentación interactiva

---

## Instalación

1. Abrir terminal o git bash con maven y jdk17 previamente instalados.
2. Clonar el repositorio: git clone https://github.com/previred/desafio-fullstack (Desde rama main)
3. Construir el proyecto con: mvn clean install 
4. Levantar proyecto con: mvn spring-boot:run
5. Ingresar a swagger con la url: http://localhost:8080/swagger-ui/index.html#/

## Probar Endpoints Creados

1. Dentro de Swagger, para listar y eliminar Usuarios solo probar.
2. Para crear, ingresar un body request con este formato(se hizo simulando lo que aproximadamente se haría desde el frontend):
   {
   "nombres": "Juan",
   "apellidos": "Perez",
   "rutCompleto": "11111111",
   "correoElectronico": "jperez@gmail.com",
   "contrasena": "12345",
   "fechaNacimiento": "15-02-1990"
   }
3. Para actualizar un usuario, ingresar un body request con este formato:
   {
   "nombres": "Juana",
   "apellidos": "Perezzz",
   "correoElectronico": "juaperez@gmail.com",
   "fechaNacimiento": "01-02-1999"
   }
4. Para ver consola Base de Datos H2 con los registros:
   http://localhost:8080/h2-console
   User: sa
   password: 12345

