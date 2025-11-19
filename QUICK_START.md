# Guia Rápido de Início

## 🚀 Início Rápido

### Pré-requisitos

- Java 17 ou superior
- Maven 3.6+
- Node.js 18+ e npm
- Docker e Docker Compose (opcional, para executar tudo junto)

### Opção 1: Executar Localmente (Desenvolvimento)

#### Backend

1. **Eureka Server (Service Discovery)**
   - Nota: Para simplificar, você pode usar o docker-compose ou configurar um Eureka Server separado
   - Por enquanto, os serviços podem rodar sem Eureka (comente as anotações @EnableEurekaClient)

2. **User Service**
```bash
cd backend/user-service
mvn clean install
mvn spring-boot:run
```
   - Serviço rodará em: http://localhost:8081

3. **Product Service**
```bash
cd backend/product-service
mvn clean install
mvn spring-boot:run
```
   - Serviço rodará em: http://localhost:8082

4. **API Gateway** (opcional, pode acessar serviços diretamente)
```bash
cd backend/api-gateway
mvn clean install
mvn spring-boot:run
```
   - Gateway rodará em: http://localhost:8080

#### Frontend

```bash
cd frontend
npm install
npm run dev
```
   - Frontend rodará em: http://localhost:5173

### Opção 2: Executar com Docker Compose (Recomendado)

**Versão Simplificada (sem Eureka):**
```bash
# Na raiz do projeto
docker-compose -f docker-compose.dev.yml up --build
```

Isso irá subir:
- API Gateway (porta 8080)
- User Service (porta 8081)
- Product Service (porta 8082)
- Frontend em modo dev (porta 5173)

**Acesse:** http://localhost:5173

**Ver logs:**
```bash
docker-compose -f docker-compose.dev.yml logs -f
```

**Parar tudo:**
```bash
docker-compose -f docker-compose.dev.yml down
```

**Nota:** Esta versão usa H2 em memória (não precisa de PostgreSQL) e não usa Eureka para simplificar o desenvolvimento local.

### Testando a Aplicação

1. Acesse: http://localhost:5173
2. Navegue para "Users" ou "Products"
3. Crie, edite e delete registros

### Endpoints da API

#### User Service (direto)
- GET http://localhost:8081/users
- GET http://localhost:8081/users/{id}
- POST http://localhost:8081/users
- PUT http://localhost:8081/users/{id}
- DELETE http://localhost:8081/users/{id}

#### Product Service (direto)
- GET http://localhost:8082/products
- GET http://localhost:8082/products/{id}
- POST http://localhost:8082/products
- PUT http://localhost:8082/products/{id}
- DELETE http://localhost:8082/products/{id}

#### Via API Gateway
- GET http://localhost:8080/api/users
- GET http://localhost:8080/api/products
- (etc...)

## 🔧 Configuração sem Eureka (Simplificado)

Se você quiser executar sem Eureka (para desenvolvimento rápido):

1. Comente `@EnableEurekaClient` nas classes de aplicação
2. No `application.yml` do API Gateway, use URLs diretas:
```yaml
spring:
  cloud:
    gateway:
      routes:
        - id: user-service
          uri: http://localhost:8081
          predicates:
            - Path=/api/users/**
```

## 📚 Documentação Completa

- [README.md](./README.md) - Visão geral do projeto
- [docs/architecture.md](./docs/architecture.md) - Arquitetura detalhada
- [docs/clean-code.md](./docs/clean-code.md) - Princípios de Clean Code
- [docs/react-performance.md](./docs/react-performance.md) - Otimizações React
- [docs/aws-deployment.md](./docs/aws-deployment.md) - Deploy AWS

## 🐛 Troubleshooting

### Porta já em uso
- Altere a porta no `application.yml` do serviço

### Erro de conexão com banco
- Verifique se o H2 está configurado corretamente
- Para produção, configure PostgreSQL

### Frontend não conecta ao backend
- Verifique se o backend está rodando
- Verifique o proxy no `vite.config.ts`
- Verifique CORS no backend

## 💡 Dicas para Entrevista

Este projeto demonstra:

✅ **Java/Spring Boot:**
- Arquitetura de microserviços
- Clean Code principles
- DTOs, Services, Repositories
- Exception handling
- Bean Validation

✅ **React/TypeScript:**
- Componentização
- Reutilização de componentes
- Performance (memo, useMemo, useCallback)
- Lazy loading
- Type safety

✅ **Arquitetura:**
- Microserviços
- API Gateway
- Service Discovery
- Docker containerization

✅ **Boas Práticas:**
- Code organization
- Documentation
- Error handling
- Logging

Estude o código, entenda cada decisão arquitetural e esteja preparado para explicar!

