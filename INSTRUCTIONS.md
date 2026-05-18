# INSTRUCCIONES DE EJECUCION

## Requisitos

- Java 17
- Maven 3.9+
- Node.js 18+
- npm 9+
- Docker 26+
- Docker Compose v2+

## Estructura

- `backend`: API Spring Boot 3.4.2 + JPA + H2
- `frontend`: React + TypeScript (Vite)

## Ejecutar backend

Desde la raiz del repositorio:

```bash
cd backend
mvn spring-boot:run
```

Backend disponible en:

- API: `http://localhost:8080/api/users`
- Swagger UI: `http://localhost:8080/swagger-ui.html`
- H2 Console: `http://localhost:8080/h2-console`

Credenciales H2:

- JDBC URL: `jdbc:h2:mem:usersdb`
- User: `sa`
- Password: *(vacio)*

## Ejecutar frontend

En otra terminal, desde la raiz del repositorio:

```bash
cd frontend
npm install
npm run dev
```

Frontend disponible en:

- `http://localhost:5173`

## Build de produccion

Backend:

```bash
cd backend
mvn clean package
```

Frontend:

```bash
cd frontend
npm run build
```

## Ejecutar con Docker Compose

Desde la raiz del repositorio:

```bash
docker compose up --build -d
```

Servicios disponibles:

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:8080/api/users`
- Swagger UI: `http://localhost:8080/swagger-ui.html`

Detener contenedores:

```bash
docker compose down
```

