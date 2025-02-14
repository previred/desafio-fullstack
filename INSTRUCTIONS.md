Descripción del Proyecto

Este proyecto consta de un backend desarrollado en Spring Boot y un frontend desarrollado en React (Next.js 17). Ambos servicios están configurados para ejecutarse utilizando Docker Compose, lo que facilita su despliegue y ejecución sin necesidad de instalar dependencias adicionales.

Requisitos Previos

Tener instalado Docker y Docker Compose en el sistema.

Ejecución del Proyecto

Para ejecutar el proyecto, simplemente abre una terminal en la raíz del repositorio y ejecuta el siguiente comando:

docker-compose up --build

Este comando realizará las siguientes acciones:

Construirá y ejecutará el backend de Spring Boot en el puerto 8080.

Construirá y ejecutará el frontend de React (Next.js) en el puerto 3000.

Una vez que los servicios estén corriendo, puedes acceder a:

Frontend: http://localhost:3000

Backend: http://localhost:8080

Documentación de la API: La documentación de la API se encuentra en la raíz del proyecto como api-docs.yaml y puede visualizarse con herramientas como Swagger Editor.