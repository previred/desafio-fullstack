FROM eclipse-temurin:17-jdk AS builder
WORKDIR /app
COPY . .
RUN ./mvnw clean package -DskipTests

FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=builder /app/target/user-crud-api.jar app.jar
EXPOSE 8080
CMD ["java", "-jar", "app.jar"]