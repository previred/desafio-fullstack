# Prueba Tecnica - Frontend de Mantenedor de Usuarios

Aplicacion frontend construida con React + TypeScript para administrar usuarios (crear, listar, buscar, editar y eliminar) con una experiencia de dashboard.

El proyecto esta orientado a evaluacion tecnica en entorno de terminal/consola.

## Alcance del repositorio

- Incluye **frontend** completo.
- La capa de datos esta implementada con un **servicio local en memoria** (`users.service.ts`) y datos semilla.
- No depende de backend para ejecutar el flujo CRUD en local.

## Funcionalidades implementadas

- Listado de usuarios.
- Busqueda por nombre o email (con debounce).
- Creacion de usuario en modal con validaciones.
- Edicion de usuario existente.
- Eliminacion de usuario.
- Estados de UI: carga, error, tabla vacia y sin resultados.
- Cambio de tema (light/dark) persistido en `localStorage`.

## Stack tecnico

- React 19
- TypeScript 5
- Vite 7
- TanStack Query 5
- Tailwind CSS 4
- Vitest + Testing Library

## Estructura principal

```txt
src/
  features/
    dashobard/components/   # header, toolbar, switch de tema
    users/
      components/           # tabla, filas, estados de pantalla
      hooks/                # hooks de react-query
      services/             # CRUD en memoria
      helpers/              # utilidades
      types/                # tipos de dominio
  shared/
    ui/                     # componentes reutilizables (Input, Button, Modal, Loading)
    data/                   # datos semilla
  theme/                    # provider, contexto, colores, spacing
  screens/                  # composicion de pantalla
```

## Scripts disponibles

- `npm run dev`: levanta ambiente de desarrollo.
- `npm run build`: compila TypeScript y genera build de produccion.
- `npm run preview`: sirve build local para verificacion pre-productiva.
- `npm run lint`: ejecuta ESLint.
- `npm run test`: corre tests unitarios/componentes.
- `npm run test:watch`: tests en modo watch.
- `npm run test:coverage`: genera cobertura de tests (texto + HTML).
- `npm run test:coverage:open`: abre reporte HTML de cobertura en macOS.

## Testing y cobertura

Se incluyeron tests para puntos criticos:

- `Toolbar`: debounce de busqueda y accion de limpiar filtro.
- `UserTableRow`: callbacks de editar/eliminar con el `id` correcto.
- `UsersTable`: estados principales y comportamiento de filtrado/eliminacion.
- `users.service`: operaciones CRUD y manejo de errores.

Reporte HTML de cobertura:

- `coverage/index.html`

## Ejecucion por terminal

La guia detallada para ejecucion y validacion sin IDE esta en:

- [INSTRUCTIONS.md](./INSTRUCTIONS.md)

## Notas de evaluacion

- El flujo de datos simula latencia de red para representar un escenario real.
- El diseno de carpetas separa responsabilidades por dominio (`features`) y componentes compartidos (`shared`).
- El estado remoto se centraliza con React Query para mantener coherencia de cache e invalidaciones.
