# Instrucciones

Este documento te guiará o eso debería.

# Frontend

La versión cliente está desplegada en vercel, es completamente **funcional** y la puedes probar en el siguiente link : [https://cliente-previred.vercel.app/](https://cliente-previred.vercel.app/)

Es lo mismo que podrás ejecutar más adelante en tu equipo local con Docker(simulando un ambiente beta).

Se consume un api y se pueden hacer operaciones crud:

- Crear un nuevo usuario.
- Editar un usuario existente.
- Eliminar un usuario.
- Listar todos los usuarios.

El cliente está construido con vite, react ts y tailwind, cuenta con una separación de capas.

Tiene otras librerías como axios y valibot.



Si viste la versión desplegada en vercel te cuento que me hizo sentido el diseño tipo "Admin Panel" donde después de haber iniciado sesión estaríamos en una vista similar pudiendo administrar usuarios o empleados, clientes, viendo gráficos, etc, referentes a un negocio.

Si no fuiste al link y no viste nada, acá te cuento como probar el cliente frontend en tu propia máquina: 


## Pasos para ejecutar cliente

### 1. Requisitos

Necesitas Docker, si no lo tienes en tu equipo deberás ir a su sitio oficial y descargarlo [https://www.docker.com/](https://www.docker.com/)

Una vez instalado y funcionando Docker deberás ir a la raíz del proyecto usando la `terminal` de tu equipo en `frontend/frontend-previred` de la siguiente forma:

```bash
cd .. frontend/frontend-previred
```

### 2. Ejecución comandos terminal

Ahora que estas en la raíz debes ejecutar el siguiente comando para crear una imagen

```bash
docker build -t cliente-previred .
```

Ahora debes crear un contenedor basado en la imagen que creaste en el paso anterior con el siguiente comando:

```bash
#si quieres usar otro puerto distinto al 8081 cambialo antes de ejecutar el comando
docker run -d -p 8081:80 --name cliente cliente-previred
```
El paso anterior dejo corriendo el contenedor de Docker en el puerto `:8081` o si lo cambiaste en el que elegiste. 

### 3. Probar el proyecto

Si todos los pasos anteriores estuvieron bien deberías ir a tu navegador y poder ver el cliente frontend corriendo en el `localhost:8081` [http://localhost:8081/](http://localhost:8081/)


### 4. Extra 

Si quisieras probar el archivo en un ide o editor de texto debes ir a la raiz como en el paso `1. Requisitos` y utilizar el siguiente comando en la terminal para instalar los paquetes de node_modules
```bash
npm i
# si no funciona prueba npm install
```

Luego podrias correr el cliente frontend con el comando
```bash
npn run dev
```

# Backend

El backend en java/springboot no está construido. Siendo sincero no he tenido tiempo. 

Les pido que consideren el proyecto del primer desafío para evaluar conocimientos de java/springboot por sobre el backend que solicitan ahora.

En el primer desafío tuve que enviar un backend más robusto con springboot, incluyendo spring security, JWT, patrón de arquitectura mvc, patrones de diseño DAO y DTO, documentacion del api con api swagger, archivo openapi.yaml con el diseño de la api y mucho más. El backend se encuentra en el siguiente link :  [https://github.com/mguerreroinostroza/desafio-spring-boot/tree/manuelguerreroinostroza](https://github.com/mguerreroinostroza/desafio-spring-boot/tree/manuelguerreroinostroza). 
 
 El backend del desafío actual es más sencillo comparándolo con el otro(o asi lo veo yo), por ejemplo manejando CORS, manteniendo en h2 y con un import.sql o algún schema.sql para ingresar usuarios al inicio. Utilizando un package utils para validar rut, convertir rut. Desde el frontend llegaría el rut entero como String y en el backend deberia separarlo y guardarlo según el modelo como rut Long y dv String. Lo mismo para la fecha de nacimiento transformandola de String a Date La constraseña la almacenaria encryptada con bcrypt. Para el id de usuario ocuparía UUID en ves de usar el rut como llave primaria o un id incremental Long. 


El backend actual al que se conecta el cliente frontend ya sea de vercel o docker en local es `un backend real` de MockApi y aca puedes ver el endpoint: [https://67ad5d3e3f5a4e1477dd746f.mockapi.io/api/v1/users](https://67ad5d3e3f5a4e1477dd746f.mockapi.io/api/v1/users). Sigue las buenas practicas de `/api/version/recurso`. Puedes probarlo desde Postman o similares con los verbos HTTP de GET, POST, PUT y DELETE.

MockApi permite crear un api de pruebas y poder hacer peticiones a diferencia de usar un archivo data.json dentro del proyecto o levantar un mock server en local(su free tier tiene algunas limitaciones).