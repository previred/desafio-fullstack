## Ejecución del Proyecto (Frontend)

Estas instrucciones permiten ejecutar el proyecto utilizando **terminal/consola**, sin necesidad de utilizar un IDE.

---

# 1. Requisitos

Antes de ejecutar el proyecto asegúrese de tener instalado:

* **Node.js >= 18**
* **npm**

Verificar versiones instaladas:

```bash
node -v
npm -v
```

---

# 2. Instalación

Clonar el repositorio:

```bash
git clone <URL_DEL_REPOSITORIO>
```

Entrar al directorio del proyecto:

```bash
cd frontend
```

Instalar dependencias:

```bash
npm install
```

---

# 3. Ejecutar aplicación en modo desarrollo

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en:

```
http://localhost:5173
```

---

# 4. Ejecutar pruebas

El proyecto incluye **tests unitarios utilizando Vitest**.

Ejecutar tests:

```bash
npm run test
```

Ejecutar tests con reporte de cobertura:

```bash
npm run test:coverage
```

---

# 5. Build de producción

Generar el build optimizado:

```bash
npm run build
```

Los archivos de producción se generarán en la carpeta:

```
dist/
```

---

# 6. Previsualizar build

Para levantar una vista previa del build:

```bash
npm run preview
```

---

# 7. Linting

Verificar calidad de código utilizando ESLint:

```bash
npm run lint
```

---
