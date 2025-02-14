# Etapa de construcción con Node 20 LTS
FROM node:20-alpine AS builder

WORKDIR /app

# Copiar package.json e instalar dependencias
COPY package.json package-lock.json ./
RUN npm install --legacy-peer-deps

# Copiar el código fuente y construir la aplicación
COPY . .
RUN npm run build

# Etapa final con Node 20 LTS
FROM node:20-alpine

WORKDIR /app

# Copiar archivos de la etapa de construcción
COPY --from=builder /app ./

# Exponer el puerto en el que corre Next.js
EXPOSE 3000

# Comando por defecto para iniciar Next.js
CMD ["npm", "run", "start"]