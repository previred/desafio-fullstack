# Instrucciones de Ejecución

## Requisitos previos

| Herramienta    | Versión mínima | Verificación             |
|----------------|----------------|--------------------------|
| Docker         | 20+            | `docker -version`        |
| Docker Compose | 2+             | `docker compose version` |

---

## Ejecución con Docker Compose

Esta opción levanta ambos servicios (backend y frontend) en contenedores, sin necesidad de tener Java ni Node instalados.

```bash
# Desde la raíz del proyecto (donde se encuentra docker-compose.yml)
docker compose up --build
```

Para ejecutar en segundo plano (modo detached):

```bash
docker compose up --build -d
```

Para detener los contenedores:

```bash
docker compose down
```

**URLs una vez levantados los contenedores:**

| Recurso         | URL                                    |
|-----------------|----------------------------------------|
| Frontend        | `http://localhost:3000`                |
| API REST        | `http://localhost:8080/api/v1/usuarios`|
| Swagger UI      | `http://localhost:8080/swagger-ui.html`|
| OpenAPI JSON    | `http://localhost:8080/api-docs`       |

> El nginx del contenedor frontend actua como proxy para las rutas `/api/`, redirigiendo al backend internamente. Las peticiones a `http://localhost:3000/api/...` se reenvian al backend automaticamente.

---

## Endpoints de la API

| Metodo | Ruta                          | Descripcion              |
|--------|-------------------------------|--------------------------|
| GET    | `/api/v1/usuarios`            | Listar todos los usuarios|
| GET    | `/api/v1/usuarios/{id}`       | Obtener usuario por ID   |
| POST   | `/api/v1/usuarios`            | Crear usuario            |
| PUT    | `/api/v1/usuarios/{id}`       | Actualizar usuario       |
| DELETE | `/api/v1/usuarios/{id}`       | Eliminar usuario         |

La documentacion interactiva completa esta disponible en Swagger UI.

---

## Notas

- La base de datos H2 es **en memoria**: los datos se pierden al detener el backend.
- Los puertos `8080` y `3000` deben estar libres antes de iniciar los servicios.
- Aunque no se solicitó y por restricciones de tiempo no se alcanzaron a implementar tests unitarios.
- Por restricciones de tiempo el frontend no cuenta con un UI/UX elaborado.
