# Mantenedor de Usuarios FullStack

Mantenedor de Usuarios es una aplicación con el Backend hecho en Spring Boot y Frontend con ReactJS que permite gestionar usuarios. Utiliza Java 17 y Spring Boot 3.4.2 y ReactJS 19.0.0.
<br>

## Backend (Cloud Run GCP) y Frontend (Cloudfront AWS) desplegados en:
Swagger UI: https://mantenedor-de-usuarios-393032702357.us-east1.run.app/swagger-ui/index.html

Open API: https://mantenedor-de-usuarios-393032702357.us-east1.run.app/v3/api-docs

URL WEB: https://dmsvvl8123uk7.cloudfront.net/
<br>

## Requisitos

- Java 17
- Maven
- Docker
- NodeJS v18
- Npm

## Configuración del proyecto

### BACKEND

### Dependencias

El archivo `pom.xml` incluye las siguientes dependencias principales:

- `spring-boot-starter`
- `spring-boot-starter-data-jpa`
- `spring-boot-starter-test`
- `h2`
- `springdoc-openapi-ui`
- `spring-boot-starter-web`
- `spring-boot-starter-validation`

### Propiedades

El archivo `application.properties` incluye la configuración básica para la base de datos H2 y el servidor web:

```
spring.application.name=MantenedorDeUsuarios
spring.datasource.url=jdbc:h2:mem:testdb
spring.datasource.driverClassName=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=
spring.h2.console.enabled=true
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.H2Dialect
spring.jpa.properties.hibernate.transaction.coordinator_class=jdbc
```
<br>

### Configuración de la API
```
server.port=8080
logging.level.org.springframework=INFO
logging.level.com.ejemplo.mantenedordeusuarios=DEBUG
```
<br>

### Ejecutar tests unitarios
Acceder a la carpeta del Backend en /Backend/MantenedorDeUsuarios y ejecutar:
```
mvn test
```
<br>

### Levantar Backend con Docker para ambiente desarrollo

Se requiere tener instalado docker (tutorial https://docs.docker.com/engine/install/):  

Hacer build de la imagen:

```
docker build -t mantenedor-de-usuarios .
```
<br>

Ejecutar imagen:

```
docker run -p 8080:8080 mantenedor-de-usuarios
```

<br>
Con eso el backend quedará levantado en el puerto 8080.

Para un ambiente productivo se recomienda cargar la imagen creada en algún registry como docker registry u otro según corresponda.

<br>

### Levantar Backend con Docker para ambiente prod:

Se requiere tener instalado docker (tutorial):  

Hacer build de la imagen:

```
docker build -t mantenedor-de-usuarios .
```

<br>

Realizar un tag de la imagen:
```
docker tag mantenedor-de-usuarios gcr.io/[TAG]/mantenedor-de-usuarios
```

<br>

Push de la imagen a algún registry (en mi caso Artifact Registry de GCP):
```
docker push gcr.io/[TAG]/mantenedor-de-usuarios
```

Utilizar la imagen cargada para el despliegue, ya sea un cluster de Kubernetes Engine, docker, AWS Fargate, Cloud Run de GCP o lo que se requiera.

<br>

### Ver Swagger en local:

Acceder a la URL: http://localhost:8080/swagger-ui/index.html#/

Open API: http://localhost:8080/v3/api-docs

<br>

### FRONTEND

### Levantar el frontend:

Primero hay que modificar el valor de la variable apiBaseUrl que se encuentra en la carpeta src/environment/environment.ts de la carpeta del front, se deberá modificar por la URL donde se encuentra desplegado el backend.

Para levantar el frontend primero hay que instalar las dependencias con npm, hay que acceder a la ruta /Frontentd/mantenedor-usuarios y ejecutar:
```
npm install
```

<br>

Posterior a instalar las dependencias, va a depender de qué ambiente se requiera ejecutar. 

Si se desea ejecutar en ambiente de desarrollo ejecutar:
```
npm run start
```

<br>

Esto dejará el frontend de la app ejecutándose en el puerto 3000.

Por otro lado si se necesita hacer build para un despliegue productivo ejecutar:
```
npm run build
```

Esto dejará todo el contenido estático en la carpeta /Frontentd/mantenedor-usuarios/build el cual se puede cargar a un servidor de contenido estático para ser servido en un ambiente productivo (en mi caso lo cargué en un Bucket S3 de AWS).

