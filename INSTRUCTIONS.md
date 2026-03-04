# INSTRUCTIONS

Guia de ejecucion del frontend en entorno de terminal/consola, orientada a revision tecnica sin IDE.

## 1) Requisitos

- Node.js `>= 20.x` (recomendado LTS)
- npm `>= 10.x`
- Sistema operativo: macOS, Linux o Windows (PowerShell)

Verificar versiones:

```bash
node -v
npm -v
```

## 2) Instalacion

Desde la raiz del proyecto:

```bash
npm ci --include=dev
```

Si `npm ci` falla por lockfile/entorno, usar:

```bash
npm install
```

## 3) Ejecutar en desarrollo

```bash
npm run dev
```

Vite imprimira en consola la URL local (normalmente `http://localhost:5173`).

Para exponer en red local:

```bash
npm run dev -- --host 0.0.0.0 --port 5173
```

## 4) Validaciones tecnicas (pre-productivo)

### Lint

```bash
npm run lint
```

### Tests

```bash
npm run test
```

### Cobertura

```bash
npm run test:coverage
```

Reporte HTML generado en:

`coverage/index.html`

En macOS puedes abrirlo por terminal con:

```bash
npm run test:coverage:open
```

## 5) Build de pre-produccion

Generar build optimizado:

```bash
npm run build
```

Servir build localmente para validacion final:

```bash
npm run preview
```

Vite mostrara la URL en consola (normalmente `http://localhost:4173`).

## 6) Flujo recomendado de revision

Ejecutar en este orden:

```bash
npm ci --include=dev
npm run lint
npm run test:coverage
npm run build
npm run preview
```

## 7) Troubleshooting rapido

- Puerto ocupado:

```bash
npm run dev -- --port 5174
```

- Limpiar instalacion:

```bash
rm -rf node_modules package-lock.json
npm install
```

- Error por version de Node:
  - Cambiar a Node LTS 20+ y reinstalar dependencias.
