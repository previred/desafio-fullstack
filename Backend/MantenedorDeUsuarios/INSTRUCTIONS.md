# Mantenedor de Usuarios

Mantenedor de Usuarios es una aplicación Spring Boot que permite gestionar usuarios. Utiliza Java 17 y Spring Boot 3.4.2.

## Requisitos

- Java 17
- Maven
- Docker

## Configuración del proyecto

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

# Configuración de la API
server.port=8080
logging.level.org.springframework=INFO
logging.level.com.ejemplo.mantenedordeusuarios=DEBUG


### Ejecutar tests unitarios
Acceder a la carpeta del Backend en /Backend/MantenedorDeUsuarios y ejecutar:

```
mvn test
```


### Levantar Backend con Docker en local

Se requiere tener instalado docker (tutorial):  

Hacer build de la imagen:

```
docker build -t mantenedor-de-usuarios .
```

Ejecutar imagen:

```
docker run -p 8080:8080 mantenedor-de-usuarios
```

Con eso el backend quedará ecuchando en el puerto 8080.


### Ver Swagger 
Acceder a la URL: http://localhost:8080/swagger-ui/index.html#/
Open API: http://localhost:8080/v3/api-docs

