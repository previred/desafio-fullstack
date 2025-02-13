# Deploy Frontend and Backend

## Prerequisites

Before running the projects, ensure that you have the following tools installed on your computer:

- Maven
- Node.js
- Docker

---

## Steps to Execute the Spring Boot Project with Docker

### 1. Compile the Project and Generate the JAR

Before running the Docker container, build the JAR file of your Spring Boot project.

- Open (cmd) or PowerShell and navigate to your Spring Boot project folder:
  ```
  cd C:\xxxx\xxxx\adminUsuarios
  ```
- Run the following command in the root directory:
  ```
  mvn clean package
  ```
- This will generate the JAR file inside the 'target/' folder.

### 2. Verify the Dockerfile

Ensure that your Dockerfile is correctly defined in the root of your project.

Your Dockerfile should look like this:

```
FROM openjdk:17-jdk-slim
ARG JAR_FILE=target/adminUsuarios-0.0.1-SNAPSHOT.jar
COPY ${JAR_FILE} app_adminUsuarios.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app_adminUsuarios.jar"]
```

The 'JAR_FILE' path should match the JAR name generated in the 'target/' folder.

### 3. Build the Docker Image

Make sure 'Docker Desktop' is running on your machine.

Run the following command inside your project directory (where the Dockerfile is located):

```
docker build -t app_adminUsuarios .
```

This command:
- Creates a Docker image named app_adminUsuarios.
- Uses the Dockerfile to package your application.
- If successful, a confirmation message will appear.

### 4. Run the Docker Container

Start the container with:

```
docker run -d -p 8080:8080 --name adminUsuarios_container app_adminUsuarios
```

This command:
- Runs the container in detached mode (-d), so it runs in the background.
- Maps port 8080 of the container to port 8080 of your machine (-p 8080:8080).
- Assigns the container the name adminUsuarios_container.
- Uses the image app_adminUsuarios.

### 5. Check Running Containers

To verify that the container is running, use:

```
docker ps
```

You should see your container in the list.

### 6. Test the API

Once the container is running. Go to:

```
http://localhost:8080/swagger-ui/index.html#/
```

You should see your API application running successfully!

### 7. Stop and Clean Up Docker Processes

Once you have verified that the API is working correctly, you can stop all Docker processes using these commands:

#### Stop the Running Container:

```
docker stop adminUsuarios_container
```

#### Remove the Container:

```
docker rm adminUsuarios_container
```

#### Remove the Image:

```
docker rmi app_adminUsuarios
```

---

## Steps to Run the React Project with Vite

### 1. Navigate to Your Project Directory

Open (cmd) or PowerShell, then navigate to your React project folder:

```
cd C:\xxx\xxx\adminUsuariosFront
```

### 2. Install Dependencies

If you haven't installed the project dependencies yet, run:

```
npm install
```

This will install all the required dependencies from 'package.json'.

### 3. Start the Development Server

Run the following command to start your Vite project:

```
npm run dev
```

This will:
- Start the development server.
- Display the local and network URLs in the terminal.

### 4. Open the Project in Your Browser

Go to:

```
http://localhost:5173/
```

You should see your React application running successfully!

