# 🚀 Desafío API REST - Implementación con Java y React

Este proyecto de Mantenedor de Usuarios ha sido creado para efectos de prueba de desarrollo de mis habilidades como programador

## 📌 Características Clave
- ✅ Backend y Frontend estan dockerizados para facil despliegue en cualquier entorno
- ✅ Se han implementado validadores en servicio Java y tambien en vista de formularios
- ✅ Documentacion Swagger integrada, y acceso a H2 para consultar los datos en BD a efectos del desarrollo
- ✅ A nivel visual se implemento un buscador de datos y tambien paginacion, esto en React

## 📌 Tecnologias
- ✅ Java 17 con Spring Boot 3.4 y plugin de Swagger para API autodocumentada
- ✅ React 17 con Node 22
- ✅ Dockerizacion


### 📌 **Ejecutar con Docker**

```bash

- ✅ Para ejecutar por consola ingresar estos comandos

# Para posicionarse en directorio de trabajo
cd mantenedor-usuarios

# 🧼 Para limpieza solo a efectos de desarrollo
docker-compose down --volumes --remove-orphans 

# 🟢 Para despliegue de backend y frontend
docker-compose up --build

- ✅ Accedemos a la URL http://localhost:3000 para ingresar al front

- 🔴 Para apagar el servicio
# Para apagar el servicio
docker-compose down

```

## ⚠️ **Importante**

El proyecto utiliza una base de datos en memoria **H2**, lo que significa que los datos se eliminaran totalmente al reiniciar.

El frontend estará disponible en:\
➡ **`http://localhost:3000`**

El backend estará disponible en:\
➡ **`http://localhost:8080`**


## 📄 **Acceso a la Documentación con Swagger**

Una vez que el backend esté en ejecución, se puede acceder a la documentación automática en:

➡ **`http://localhost:3000/documentation`**



El frontend estará disponible en:  
➡ **`http://localhost:3005`**


---

