# Dockerfile para el frontend
FROM node:16-alpine

WORKDIR /app

# Copia el package.json y el código fuente
COPY package.json package-lock.json tsconfig.json .env /app/
RUN npm install

COPY ./src /app/src/
COPY ./public /app/public/

# Expón el puerto que usará el frontend
EXPOSE 3000
CMD ["npm", "start"]