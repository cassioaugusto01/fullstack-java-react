# Multi-stage build para otimizar tamanho da imagem
FROM maven:3.9-eclipse-temurin-17 AS build

WORKDIR /app

# Copia arquivos de configuração Maven
COPY pom.xml .
COPY src ./src

# Build da aplicação
RUN mvn clean package -DskipTests

# Stage de runtime
FROM eclipse-temurin:17-jre

# Instala wget para health checks (Debian/Ubuntu)
RUN apt-get update && apt-get install -y wget && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copia o JAR do stage de build
COPY --from=build /app/target/*.jar app.jar

# Expõe a porta
EXPOSE 8080

# Comando para executar
ENTRYPOINT ["java", "-jar", "app.jar"]
