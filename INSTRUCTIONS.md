# Instrucciones de Ejecucion

Guia para ejecutar el frontend del mantenedor de usuarios en entorno de terminal/consola.

## Requisitos

- Node.js >= 18.x (recomendado 20.x LTS)
- npm >= 9.x

Verificar versiones:

```bash
node -v
npm -v
```

## Instalacion

Desde la raiz del proyecto, navegar a la carpeta frontend:

```bash
cd frontend
npm install
```

## Ejecutar en Desarrollo

### Opcion 1: Ejecutar API y Frontend por separado

Terminal 1 - API Mock (JSON Server):
```bash
cd frontend
npm run api
```
La API estara disponible en http://localhost:3001

Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```
El frontend estara disponible en http://localhost:5173

### Opcion 2: Ejecutar ambos simultaneamente

```bash
cd frontend
npm run dev:full
```
Esto levanta tanto el JSON Server como el frontend con un solo comando.

## Endpoints de la API

La API REST mock soporta las siguientes operaciones:

| Metodo | Endpoint | Descripcion |
|--------|----------|-------------|
| GET | /api/users | Listar todos los usuarios |
| GET | /api/users/:id | Obtener usuario por ID |
| POST | /api/users | Crear nuevo usuario |
| PATCH | /api/users/:id | Actualizar usuario |
| DELETE | /api/users/:id | Eliminar usuario |

## Validaciones Tecnicas

### Lint
```bash
cd frontend
npm run lint
```

### Tests
```bash
cd frontend
npm run test
```

### Cobertura de Tests
```bash
cd frontend
npm run test:coverage
```

## Build de Produccion

Generar build optimizado:
```bash
cd frontend
npm run build
```

Previsualizar build:
```bash
cd frontend
npm run preview
```

## Estructura del Proyecto

```
frontend/
  src/
    components/     # Componentes UI presentacionales
      ui/           # Componentes reutilizables (Button, Input, Modal)
      users/        # Componentes de dominio (UserForm, UserTable)
    containers/     # Componentes con logica de negocio
    hooks/          # Custom hooks (useUsers, useDebounce)
    services/       # Servicios de API
    schemas/        # Esquemas de validacion (Zod)
    types/          # Interfaces TypeScript
    utils/          # Funciones utilitarias
    test/           # Configuracion de tests
```

## Tecnologias Utilizadas

- React 19
- TypeScript 5
- Vite 7
- TanStack Query (React Query)
- React Hook Form + Zod
- Tailwind CSS 4
- Vitest + Testing Library
- JSON Server

## Troubleshooting

Puerto ocupado:
```bash
npm run dev -- --port 5174
```

Limpiar instalacion:
```bash
rm -rf node_modules package-lock.json
npm install
```

Error de CORS:
Asegurese de que el JSON Server este corriendo en el puerto 3001 antes de iniciar el frontend.
