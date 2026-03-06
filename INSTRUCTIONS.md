# Desafio Previred - API de Usuarios

## Descripcion

API REST para la gestion de usuarios desarrollada con Spring Boot 3.4.2 y Java 17.

La solucion implementa operaciones CRUD completas siguiendo una arquitectura en 3 capas (Controller, Service, Repository), con validaciones robustas de entrada, manejo centralizado de errores y documentacion OpenAPI.

Los controladores se generan a partir de la especificacion `openapi.yaml` mediante el plugin `openapi-generator-maven-plugin`, asegurando consistencia entre la documentacion y la implementacion real de la API.

## Tecnologias

- **Lenguaje:** Java 17
- **Framework:** Spring Boot 3.4.2
- **Build:** Apache Maven
- **Base de datos:** H2 (en memoria)
- **Persistencia:** Spring Data JPA
- **Seguridad:** Spring Security (SecurityFilterChain)
- **Validacion:** Bean Validation (Jakarta)
- **Documentacion:** Springdoc OpenAPI / Swagger UI
- **Generacion de codigo:** OpenAPI Generator Maven Plugin
- **Testing:** JUnit 5, Mockito, MockMvc
- **Utilidades:** Lombok

## Prerequisitos

- Java 17 instalado
- Maven 3.8+ instalado

## Compilacion

```bash
mvn clean install
```

## Ejecucion

```bash
mvn spring-boot:run
```

La aplicacion se levanta en `http://localhost:8080`

## Endpoints

| Metodo | Ruta | Descripcion | Respuesta |
|--------|------|-------------|-----------|
| GET | `/api/v1/users` | Listar todos los usuarios | 200 |
| GET | `/api/v1/users/{id}` | Obtener usuario por ID | 200 / 404 |
| POST | `/api/v1/users` | Crear un nuevo usuario | 201 / 400 / 409 |
| PUT | `/api/v1/users/{id}` | Actualizar un usuario | 200 / 400 / 404 |
| DELETE | `/api/v1/users/{id}` | Eliminar un usuario | 204 / 404 |

### Ejemplo de request (POST /api/v1/users)

```json
{
  "nombres": "Juan Carlos",
  "apellidos": "Perez Lopez",
  "rut": 12345678,
  "dv": "5",
  "fechaNacimiento": "1990-05-15",
  "correoElectronico": "juan.perez@correo.cl",
  "contrasena": "MiClave123"
}
```

### Validaciones

- **nombres / apellidos:** Obligatorios, entre 2 y 100 caracteres
- **rut:** Obligatorio, numero positivo, unico en el sistema
- **dv:** Obligatorio, un caracter (0-9 o K)
- **fechaNacimiento:** Obligatoria, no puede ser una fecha futura
- **correoElectronico:** Obligatorio, formato email valido, maximo 150 caracteres
- **contrasena:** Obligatoria, entre 6 y 50 caracteres (se almacena hasheada con BCrypt)

## Documentacion API

- **Swagger UI:** http://localhost:8080/swagger-ui.html
- **OpenAPI spec (JSON):** http://localhost:8080/v3/api-docs

## Consola H2

- **URL:** http://localhost:8080/h2-console
- **JDBC URL:** `jdbc:h2:mem:previreddb`
- **Usuario:** `sa`
- **Contrasena:** *(vacio)*

## Tests

```bash
mvn test
```

Se incluyen pruebas unitarias en las 3 capas:
- **Repository:** Verificacion de queries derivadas (`findByRut`, `existsByRut`)
- **Service:** Logica de negocio con Mockito (creacion, actualizacion, eliminacion, manejo de duplicados)
- **Controller:** Integracion con MockMvc (status codes, respuestas JSON, validaciones)

## Estructura del proyecto

```
src/main/java/com/previred/desafio/
├── DesafioApplication.java
├── config/
│   ├── OpenApiConfig.java
│   └── SecurityConfig.java
├── controller/
│   └── UserController.java
├── service/
│   ├── UserService.java
│   └── UserServiceImpl.java
├── repository/
│   └── UserRepository.java
├── entity/
│   └── User.java
├── model/
│   ├── UserRequest.java
│   └── UserResponse.java
├── mapper/
│   └── UserMapper.java
└── exception/
    ├── UserNotFoundException.java
    ├── DuplicateRutException.java
    └── GlobalExceptionHandler.java
```

## Decisiones de diseno

- **API-First:** La especificacion OpenAPI (`openapi.yaml`) define el contrato de la API. Los controladores implementan las interfaces generadas por el plugin.
- **Entity vs DTO:** Las entidades JPA nunca se exponen directamente. Se utilizan DTOs (`UserRequest`, `UserResponse`) con un mapper manual para la conversion.
- **Seguridad:** Spring Security configurado con `SecurityFilterChain` (enfoque moderno). Swagger UI y H2 Console correctamente integrados con la configuracion de seguridad.
- **Contrasenas:** Almacenadas con hash BCrypt. Nunca se retornan en las respuestas de la API.
