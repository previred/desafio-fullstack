# Instrucciones para Ejecutar el Backend "prueba" con Docker

Este documento proporciona las instrucciones necesarias para instalar Docker, construir y ejecutar el backend de la aplicación "prueba" utilizando Docker. Se asume que la aplicación está desarrollada con Spring Boot y utiliza H2 como base de datos en memoria.

## Requisitos Previos

### Instalación de Docker

#### Windows 11

1. **Descargar Docker Desktop**:
    - Visita la [página oficial de Docker](https://www.docker.com/get-started/) y descarga Docker Desktop para Windows.

2. **Instalar Docker Desktop**:
    - Ejecuta el instalador descargado.
    - Durante la instalación, selecciona la opción para utilizar WSL 2 en lugar de Hyper-V si es aplicable.
    - Sigue las instrucciones del instalador y reinicia el sistema si es necesario.

3. **Configurar WSL 2**:
    - Docker Desktop puede requerir WSL 2 (Subsistema de Windows para Linux). Si no está instalado, Docker te guiará para instalarlo.
    - Asegúrate de que la característica "Plataforma de máquina virtual" esté habilitada:
        - Ve a "Panel de control" > "Programas" > "Activar o desactivar las características de Windows".
        - Marca "Plataforma de máquina virtual" y haz clic en "Aceptar".

4. **Iniciar Docker Desktop**:
    - Después de la instalación y configuración, inicia Docker Desktop desde el menú de inicio.

Para más detalles, consulta la [guía oficial de Microsoft](https://learn.microsoft.com/es-es/windows/wsl/tutorials/wsl-containers).

#### macOS

1. **Descargar Docker Desktop**:
    - Visita la [página oficial de Docker](https://www.docker.com/get-started/) y descarga Docker Desktop para macOS.

2. **Instalar Docker Desktop**:
    - Abre el archivo `.dmg` descargado.
    - Arrastra el icono de Docker a la carpeta "Aplicaciones".

3. **Iniciar Docker Desktop**:
    - Ve a la carpeta "Aplicaciones" y abre Docker.
    - Es posible que se te solicite ingresar tus credenciales de administrador para completar la instalación.

#### Linux

Los pasos pueden variar según la distribución de Linux. A continuación, se presentan instrucciones generales para distribuciones basadas en Debian y Red Hat.

**Distribuciones basadas en Debian (por ejemplo, Ubuntu):**

1. **Actualizar el índice de paquetes**:

   sudo apt update
2. **Instalar paquetes necesarios**:


sudo apt install apt-transport-https ca-certificates curl software-properties-common
3. **Agregar la clave GPG de Docker**:


curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo apt-key add -
4. **Agregar el repositorio de Docker**:


sudo add-apt-repository "deb [arch=amd64] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable"
5. **Actualizar el índice de paquetes nuevamente**:


sudo apt update
6. **Instalar Docker**:

sudo apt install docker-ce
5. **Iniciar y habilitar Docker**:

sudo systemctl start docker
sudo systemctl enable docker

6. **Distribuciones basadas en Red Hat (por ejemplo, CentOS)**:

**Instalar paquetes necesarios**:


sudo yum install -y yum-utils device-mapper-persistent-data lvm2
**Agregar el repositorio de Docker**:


sudo yum-config-manager --add-repo https://download.docker.com/linux/centos/docker-ce.repo
**Instalar Docker**:

sudo yum install docker-ce
**Iniciar y habilitar Docker**:


sudo systemctl start docker
sudo systemctl enable docker
**Para instrucciones más detalladas y para otras distribuciones, consulta la documentación oficial de Docker.**

7. **Después de instalar Docker, verifica que esté funcionando correctamente ejecutando**:


docker --version

**Deberías obtener una salida indicando la versión instalada de Docker, por ejemplo**

Docker version 20.10.7, build f0df350
**Además, puedes ejecutar un contenedor de prueba**:


docker run hello-world
**Si Docker está instalado correctamente, verás un mensaje indicando que la instalación fue exitosa.**

**Construcción y Ejecución de la Aplicación "prueba" con Docker**
**Navegar al Directorio del Proyecto  Abre una terminal y dirígete al directorio raíz de tu proyecto "prueba"**:

cd /ruta/a/tu/proyecto/prueba
