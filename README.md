# User Manager — API REST Spring Boot 3.4.2

API RESTful para el mantenimiento de usuarios, desarrollada con **Java 17** y **Spring Boot 3.4.2**.

---

## Inicio rápido

```bash
# Compilar y ejecutar tests
mvn clean verify

# Levantar la aplicación
mvn spring-boot:run
```

Swagger UI disponible en: **http://localhost:8080/swagger-ui.html**

Para instrucciones detalladas (Maven, Docker, curl), ver **[INSTRUCTIONS.md](INSTRUCTIONS.md)**.

---

## Arquitectura y estructura de packages

```
src/main/java/cl/test/usermanager/
├── UserManagerApplication.java          ← Entry point (@SpringBootApplication)
│
├── config/                              ← Configuración transversal
│   ├── SecurityConfig.java              ← Spring Security (SecurityFilterChain)
│   └── OpenApiConfig.java               ← Metadatos Swagger UI
│
├── controller/                          ← Capa de presentación REST
│   └── UsuarioController.java           ← Endpoints + anotaciones OpenAPI
│
├── service/                             ← Capa de negocio
│   ├── UsuarioService.java              ← Interfaz del servicio
│   └── UsuarioServiceImpl.java          ← Implementación con lógica de negocio
│
├── repository/                          ← Capa de acceso a datos
│   └── UsuarioRepository.java           ← Spring Data JPA
│
├── model/                               ← Entidades JPA (internas, no expuestas)
│   └── Usuario.java
│
├── dto/                                 ← Objetos de transferencia de datos
│   ├── UsuarioRequest.java              ← Entrada con Bean Validation
│   ├── UsuarioResponse.java             ← Salida (sin contraseña)
│   └── ErrorResponse.java              ← Estructura de errores estandarizada
│
├── mapper/                              ← Conversión Entity ↔ DTO
│   └── UsuarioMapper.java
│
└── exception/                           ← Manejo de errores
    ├── GlobalExceptionHandler.java      ← @RestControllerAdvice centralizado
    ├── UsuarioNotFoundException.java    ← 404
    └── UsuarioConflictException.java    ← 409

src/test/java/cl/test/usermanager/
├── service/UsuarioServiceImplTest.java  ← 12 tests unitarios (Mockito)
└── controller/UsuarioControllerTest.java ← 11 tests integración (MockMvc)
```

**Flujo de llamada:** `Controller → Service (interfaz) → ServiceImpl → Repository → H2`

---

## Modelo de Usuario

| Campo              | Tipo       | Restricciones                        |
|--------------------|------------|--------------------------------------|
| `id`               | Long       | Auto-generado (solo en respuesta)    |
| `nombres`          | String     | Obligatorio, 2-100 caracteres        |
| `apellidos`        | String     | Obligatorio, 2-100 caracteres        |
| `rut`              | Long       | Obligatorio, positivo, único         |
| `dv`               | String     | Obligatorio, patrón `[0-9Kk]`        |
| `fechaNacimiento`  | LocalDate  | Obligatorio, fecha pasada            |
| `correoElectronico`| String     | Obligatorio, formato email, único    |
| `contrasena`       | String     | Obligatorio, mínimo 6 caracteres     |

> La `contrasena` **nunca se incluye** en las respuestas de la API.

---

## Endpoints

Base URL: `http://localhost:8080/api/v1`

| Método   | Ruta               | Descripción                  | Respuestas         |
|----------|--------------------|------------------------------|--------------------|
| `GET`    | `/usuarios`        | Listar todos los usuarios    | 200                |
| `GET`    | `/usuarios/{id}`   | Obtener usuario por ID       | 200, 404           |
| `POST`   | `/usuarios`        | Crear nuevo usuario          | 201, 400, 409      |
| `PUT`    | `/usuarios/{id}`   | Actualizar usuario           | 200, 400, 404, 409 |
| `DELETE` | `/usuarios/{id}`   | Eliminar usuario             | 204, 404           |

Contrato completo de la API en **[openapi.yaml](openapi.yaml)**.

---

## Tecnologías

| Tecnología          | Versión | Uso                          |
|---------------------|---------|------------------------------|
| Java                | 17      | Lenguaje                     |
| Spring Boot         | 3.4.2   | Framework principal          |
| Spring Data JPA     | 3.4.2   | Persistencia ORM             |
| Spring Security     | 3.4.2   | Seguridad                    |
| Spring Validation   | 3.4.2   | Bean Validation JSR-380      |
| H2 Database         | runtime | Base de datos en memoria     |
| SpringDoc OpenAPI   | 2.3.0   | Swagger UI                   |
| Lombok              | latest  | Reducción de boilerplate     |
| Maven               | 3.8+    | Build tool                   |

---

## Tests

```bash
mvn test
```

**24 tests — 0 failures:**

| Clase                     | Tipo                               | Tests |
|---------------------------|------------------------------------|-------|
| `UsuarioServiceImplTest`  | Unitario (Mockito + JUnit 5)       | 12    |
| `UsuarioControllerTest`   | Integración (MockMvc + WebMvcTest) | 12    |

Escenarios cubiertos: éxito, 404 Not Found, 400 Bad Request, 409 Conflict — por cada operación CRUD.

---

## Decisiones de diseño

**Separación estricta de capas:** `Controller → Service (interfaz) → Repository`. El controller nunca accede al repository directamente; la entidad JPA nunca es expuesta en la API.

**DTOs de entrada/salida separados:** `UsuarioRequest` con `@Valid` para validación automática; `UsuarioResponse` sin `contrasena`. La entidad `Usuario` es exclusivamente interna.

**Excepciones tipadas + handler centralizado:** `GlobalExceptionHandler` con `@RestControllerAdvice` intercepta `UsuarioNotFoundException` (404), `UsuarioConflictException` (409) y errores de validación (400), devolviendo siempre `ErrorResponse` consistente.

**`@Transactional(readOnly = true)` a nivel de clase:** optimiza las lecturas en Hibernate. Los métodos de escritura (`crear`, `actualizar`, `eliminar`) sobreescriben con `@Transactional`.

**Spring Security moderno:** usa `SecurityFilterChain` como `@Bean`, sin `WebSecurityConfigurerAdapter` (deprecado desde Spring Security 5.7).
