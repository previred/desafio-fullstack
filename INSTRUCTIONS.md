# INSTRUCTIONS.md — User Manager API

> Instrucciones para entorno pre-productivo ejecutadas desde **terminal / consola**,
> sin necesidad de IDE.

---

## Prerrequisitos

### Opción A — Maven

| Herramienta | Versión mínima | Verificar con |
|---|---|---|
| Java JDK | 17 | `java -version` |
| Apache Maven | 3.8 | `mvn -version` |

> El proyecto incluye `mvnw` (Maven Wrapper): si no tienes Maven instalado, úsalo
> en lugar de `mvn`. Lo descarga automáticamente al primer uso.

### Opción B — Docker / Docker Compose

| Herramienta | Versión mínima | Verificar con |
|---|---|---|
| Docker | 20.x | `docker --version` |
| Docker Compose | 2.x | `docker compose version` |

---

## Opción A — Ejecución con Maven

### 1. Obtener el proyecto

```bash
git clone <url>
cd user-manager
```

### 2. Compilar y ejecutar los tests

```bash
# Maven instalado en el sistema:
mvn clean verify

# Con el Maven Wrapper incluido (no requiere Maven previo):
./mvnw clean verify
```

Resultado esperado:

```
[INFO] Tests run: 24, Failures: 0, Errors: 0, Skipped: 0
[INFO] BUILD SUCCESS
```

### 3. Levantar la aplicación

```bash
mvn spring-boot:run
# o bien:
./mvnw spring-boot:run
```

Esperar:

```
Started UserManagerApplication in X.XXX seconds
```

### 4. Verificar

```bash
curl -s http://localhost:8080/api/v1/usuarios
# → []
```

---

## Opción B — Ejecución con Docker

### 1. Construir la imagen

```bash
cd user-manager
docker build -t user-manager:1.0.0 .
```

### 2. Ejecutar el contenedor

```bash
docker run -d \
  --name user-manager-api \
  -p 8080:8080 \
  user-manager:1.0.0
```

### 3. Ver logs

```bash
docker logs -f user-manager-api
```

### 4. Verificar

```bash
curl -s http://localhost:8080/api/v1/usuarios
# → []
```

### 5. Detener y limpiar

```bash
docker stop user-manager-api && docker rm user-manager-api
```

---

## Opción C — Ejecución con Docker Compose

```bash
cd user-manager

# Levantar (construye la imagen si no existe)
docker compose up --build -d

# Ver logs en tiempo real
docker compose logs -f

# Estado de los contenedores
docker compose ps

# Detener y eliminar
docker compose down
```

---

## URLs disponibles (cualquier opción)

| Recurso | URL |
|---|---|
| **API REST** | http://localhost:8080/api/v1/usuarios |
| **Swagger UI** | http://localhost:8080/swagger-ui.html |
| **OpenAPI JSON** | http://localhost:8080/api-docs |
| **H2 Console** | http://localhost:8080/h2-console |

**H2 Console — datos de acceso:**

```
JDBC URL:  jdbc:h2:mem:usermanagerdb
User:      sa
Password:  (vacío)
```

---

## Pruebas con curl

### Crear usuario

```bash
curl -s -X POST http://localhost:8080/api/v1/usuarios \
  -H "Content-Type: application/json" \
  -d '{
    "nombres": "Juan Carlos",
    "apellidos": "González Pérez",
    "rut": 12345678,
    "dv": "9",
    "fechaNacimiento": "1990-05-15",
    "correoElectronico": "juan.gonzalez@email.com",
    "contrasena": "secreto123"
  }' | python3 -m json.tool
```

Respuesta 201 — la contraseña no aparece:

```json
{
  "id": 1,
  "nombres": "Juan Carlos",
  "apellidos": "González Pérez",
  "rut": 12345678,
  "dv": "9",
  "fechaNacimiento": "1990-05-15",
  "correoElectronico": "juan.gonzalez@email.com"
}
```

### Listar todos

```bash
curl -s http://localhost:8080/api/v1/usuarios | python3 -m json.tool
```

### Obtener por ID

```bash
curl -s http://localhost:8080/api/v1/usuarios/1 | python3 -m json.tool
```

### Actualizar

```bash
curl -s -X PUT http://localhost:8080/api/v1/usuarios/1 \
  -H "Content-Type: application/json" \
  -d '{
    "nombres": "Juan Carlos",
    "apellidos": "González Actualizado",
    "rut": 12345678,
    "dv": "9",
    "fechaNacimiento": "1990-05-15",
    "correoElectronico": "juan.nuevo@email.com",
    "contrasena": "nuevaclave123"
  }' | python3 -m json.tool
```

### Eliminar

```bash
curl -s -X DELETE http://localhost:8080/api/v1/usuarios/1 \
  -w "\nHTTP Status: %{http_code}\n"
# → HTTP Status: 204
```

### Validación fallida (400)

```bash
curl -s -X POST http://localhost:8080/api/v1/usuarios \
  -H "Content-Type: application/json" \
  -d '{"nombres":""}' | python3 -m json.tool
# → { "codigo": "DATOS_INVALIDOS", ... }
```

### RUT duplicado (409)

```bash
curl -s -X POST http://localhost:8080/api/v1/usuarios \
  -H "Content-Type: application/json" \
  -d '{"nombres":"Ana","apellidos":"López","rut":11111111,"dv":"1",
       "fechaNacimiento":"1985-03-20","correoElectronico":"ana@email.com",
       "contrasena":"pass123"}' | python3 -m json.tool

curl -s -X POST http://localhost:8080/api/v1/usuarios \
  -H "Content-Type: application/json" \
  -d '{"nombres":"Pedro","apellidos":"Soto","rut":11111111,"dv":"1",
       "fechaNacimiento":"1992-07-10","correoElectronico":"pedro@email.com",
       "contrasena":"pass456"}' | python3 -m json.tool
# → { "codigo": "CONFLICTO_DATOS", ... }
```

---

## Ejecutar tests por separado

```bash
mvn test -Dtest=UsuarioServiceImplTest   # 12 tests unitarios (Mockito)
mvn test -Dtest=UsuarioControllerTest    # 12 tests integración (MockMvc)
mvn test                                 # 24 tests en total
```

---

## Generar JAR y ejecutar directamente

```bash
mvn clean package -DskipTests
java -jar target/user-manager-1.0.0.jar

# Puerto alternativo:
java -jar target/user-manager-1.0.0.jar --server.port=9090
```

---

## Notas

- La base de datos H2 es en memoria: los datos se pierden al detener la aplicación. Comportamiento esperado.
- Spring Security permite acceso libre a todos los endpoints de la API y herramientas de desarrollo.
- La contraseña nunca se retorna en ninguna respuesta de la API.
