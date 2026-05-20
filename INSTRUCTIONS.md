# Instrucciones de ejecución

Se puede correr el proyecto de dos formas: con Docker o de forma local (en las instrucciones de terminal se considera estar en la raiz del proyecto).

---

## Con Docker

Solo se necesita tener Docker instalado.

```bash
docker compose up --build
```

La primera vez tarda un poco porque descarga las imágenes base (frontend y backend). Las siguientes veces es mucho más rápido.

- Frontend → http://localhost:3000
- Backend → http://localhost:8080

Para detener los contenedores:

```bash
docker compose down
```

---

## Sin Docker

Es necesario tener instalado Java 17+, Node.js 20+ y Maven 3.9+.

### Backend

```bash
cd user-api
./mvnw spring-boot:run
```

En Windows:

```cmd
cd user-api
mvnw.cmd spring-boot:run
```

Una vez levantado, las URLs disponibles son:

- API: http://localhost:8080/api/v1/users
- Swagger: http://localhost:8080/swagger-ui.html
- OpenAPI: http://localhost:8080/api-docs
- Consola H2: http://localhost:8080/h2-console
  - JDBC URL: `jdbc:h2:mem:userdb`
  - Usuario: `sa`
  - Contraseña: (vacía)

### Frontend

Con el backend corriendo, abrir otra terminal:

```bash
cd user-frontend
npm install
npm run dev
```

Queda disponible en http://localhost:3000.

---

## Ejemplo rápido con curl

```bash
curl -X POST http://localhost:8080/api/v1/users \
  -H "Content-Type: application/json" \
  -d '{
    "nombres": "Sebastián Antonio",
    "apellidos": "Ruiz Bustos",
    "rut": 12345678,
    "dv": "9",
    "fechaNacimiento": "1995-06-15",
    "correoElectronico": "sebastian@example.com",
    "contrasena": "123456789"
  }'
```
