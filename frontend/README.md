# CRUD prueba tecnica Frontend

## Descripción

Este proyecto corresponde a una **aplicación frontend desarrollada con React, Vite y TypeScript**.
La aplicación permite gestionar usuarios mediante un CRUD y fue diseñada siguiendo buenas prácticas de arquitectura frontend, separación de responsabilidades y testing automatizado.

El objetivo del proyecto es demostrar:

* Uso de **React moderno con Hooks**
* Arquitectura modular y escalable
* Consumo de APIs mediante **Axios**
* Validación de formularios con **Yup**
* Pruebas unitarias con **Vitest** y **Testing Library**

---

# Tecnologías Utilizadas

### Frontend

* React 19
* TypeScript
* Vite

### Manejo de datos

* Axios

### Validación

* Yup

### Testing

* Vitest
* Testing Library
* Axios Mock Adapter

### Calidad de código

* ESLint
* Prettier

---

# Arquitectura del Proyecto

El proyecto sigue una estructura modular para separar responsabilidades entre lógica de negocio, presentación y acceso a datos.

```
src
│
├── components      # Componentes reutilizables de UI
├── hooks           # Custom hooks para lógica reutilizable
├── services        # Comunicación con APIs
├── types           # Tipos TypeScript
├── validations     # Esquemas de validación utilizando Yup
├── utils           # Funciones utilitarias (formateo de rut, fechas)
├── tests           # Tests unitarios
└── main.tsx        # Punto de entrada de la aplicación
```

Esta estructura permite:

* Reutilización de componentes
* Código más mantenible
* Separación clara entre lógica y UI
* Facilidad para testing

---

# Funcionalidades

La aplicación permite:

* Obtener listado de usuarios
* Crear nuevos usuarios
* Editar usuarios existentes
* Eliminar usuarios
* Validar formularios
* Manejar estados de carga y error
* Mostrar notificaciones al usuario

---

# Estrategia de Servicios (Mock / API)

El proyecto está preparado para funcionar tanto con **datos mockeados** como con una **API real de backend**.

Esto permite desarrollar el frontend de manera independiente mientras el backend aún no está disponible.

## Implementaciones de servicio

Existen dos implementaciones del servicio:

* `userService.mock.ts` → Simula respuestas de API para desarrollo y testing.
* `userService.ts` → Preparado para consumir la API real.

La selección del servicio se realiza mediante el archivo de configuración:

```typescript
import mockService from "./userService.mock";
import realService from "./userService";

const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";

export default USE_MOCK ? mockService : realService;
```

---

# Configuración por entorno

El comportamiento del servicio se controla mediante variables de entorno.

## Usar datos mock (modo desarrollo)

Crear o modificar el archivo `.env`:

```
VITE_USE_MOCK=true
```

En este modo la aplicación utilizará el servicio:

```
userService.mock.ts
```

Esto permite:

* Desarrollar sin backend disponible
* Ejecutar tests fácilmente
* Simular respuestas de API

---

## Usar API real

Cuando el backend esté disponible:

```
VITE_USE_MOCK=false
VITE_API_URL=http://localhost:8080/api
```

En este modo se utilizará:

```
userService.ts
```

que consumirá la API real mediante Axios.

---

# Testing

El proyecto incluye **tests unitarios utilizando Vitest y Testing Library**.

Los tests cubren principalmente:

* Hooks personalizados
* Servicios de API
* Componentes principales

Se utiliza **axios-mock-adapter** para simular respuestas HTTP durante las pruebas.

---

# Scripts Disponibles

| Script                  | Descripción                            |
| ----------------------- | -------------------------------------- |
| `npm run dev`           | Ejecuta el proyecto en modo desarrollo |
| `npm run build`         | Genera el build de producción          |
| `npm run preview`       | Previsualiza el build                  |
| `npm run test`          | Ejecuta los tests                      |
| `npm run test:coverage` | Ejecuta tests con cobertura            |
| `npm run lint`          | Ejecuta ESLint                         |

---

# Decisiones Técnicas

### Vite

Se eligió **Vite** por su rapidez en desarrollo y soporte para **Hot Module Replacement (HMR)**.

### TypeScript

Permite:

* Mejor mantenibilidad
* Reducción de errores en runtime
* Tipado fuerte en la aplicación

### Custom Hooks

La lógica de negocio se abstrae en hooks personalizados para:

* Reutilización de lógica
* Componentes más simples
* Mejor testabilidad

### Services Layer

Las llamadas a APIs se centralizan en la carpeta `services`, desacoplando la lógica de datos de los componentes.

### Mock Strategy

La estrategia de servicios mock permite desarrollar el frontend sin depender del backend y facilita el testing.

---

# Ejecución del Proyecto

Las instrucciones detalladas para ejecutar el proyecto se encuentran en:

```
INSTRUCTIONS.md
```

Este archivo contiene los pasos necesarios para ejecutar la aplicación desde terminal en un entorno de revisión.

---

# Autor

Proyecto desarrollado como parte de una **prueba técnica frontend** utilizando un stack moderno basado en **React, TypeScript y Vite**.
