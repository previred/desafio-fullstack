# Instrucciones para Desplegar la Aplicación Frontend "prueba" con Docker

Este documento proporciona las instrucciones necesarias para instalar Docker, construir y desplegar la aplicación frontend "prueba" desarrollada en React utilizando Docker.

## Requisitos Previos

### Instalación de Docker

#### Distribuciones basadas en Debian (por ejemplo, Ubuntu)

1. **Actualizar el índice de paquetes**:

sudo apt-get update


## Instalar paquetes necesarios:

sudo apt-get install \
  ca-certificates \
  curl \
  gnupg \
  lsb-release
## Agregar la clave GPG oficial de Docker:


sudo mkdir -m 0755 -p /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
## Agregar el repositorio de Docker:


echo \
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \
  $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
## Actualizar el índice de paquetes nuevamente:


sudo apt-get update
Instalar Docker Engine, CLI y complementos:

sudo apt-get install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
## Verificar la instalación de Docker:


sudo docker run hello-world
## Si Docker está instalado correctamente, verás un mensaje indicando que la instalación fue exitosa.

## Construcción y Despliegue de la Aplicación "prueba" con Docker
## 1. Navegar al Directorio del Proyecto
## Abre una terminal y dirígete al directorio raíz de tu proyecto "prueba":

cd /ruta/a/tu/proyecto/prueba
## 2. Construir la Imagen Docker
## Para construir la imagen Docker de tu aplicación, ejecuta el siguiente comando en el directorio raíz del proyecto, donde se encuentra tu Dockerfile:


docker build -t prueba-frontend .

## 3. Ejecutar el Contenedor Docker
## Una vez que la imagen se ha construido correctamente, puedes ejecutar un contenedor basado en esa imagen con el siguiente comando:


docker run -d -p 80:80 --name prueba-frontend-container prueba-frontend

## 4. Acceder a la Aplicación
Después de iniciar el contenedor, abre un navegador web y navega a http://localhost. Deberías ver la aplicación frontend "prueba" en funcionamiento.

## 5. Detener y Eliminar el Contenedor
Si necesitas detener el contenedor en ejecución, puedes hacerlo con el siguiente comando:


docker stop prueba-frontend-container
Para eliminar el contenedor detenido:


docker rm prueba-frontend-container