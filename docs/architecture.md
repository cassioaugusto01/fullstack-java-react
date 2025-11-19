# Arquitetura do Projeto

## Visão Geral

Este projeto implementa uma arquitetura de **microserviços** usando Spring Boot no backend e React + TypeScript no frontend.

## Arquitetura de Microserviços

### Componentes Principais

```
┌─────────────┐
│   Client    │
│  (React)    │
└──────┬──────┘
       │
       │ HTTP
       │
┌──────▼──────────────┐
│   API Gateway       │
│  (Port 8080)        │
└──────┬──────────────┘
       │
       ├──────────────┬──────────────┐
       │              │              │
┌──────▼──────┐ ┌────▼──────┐ ┌─────▼──────┐
│User Service │ │Product   │ │  Eureka    │
│(Port 8081)  │ │Service   │ │  Server    │
│             │ │(Port 8082)│ │(Port 8761) │
└─────────────┘ └───────────┘ └────────────┘
```

### 1. API Gateway

**Responsabilidades:**
- Ponto de entrada único para todas as requisições
- Roteamento para os microserviços apropriados
- Balanceamento de carga
- CORS configuration
- Centralização de cross-cutting concerns

**Tecnologias:**
- Spring Cloud Gateway
- Eureka Client (Service Discovery)

### 2. User Service

**Responsabilidades:**
- Gerenciamento completo de usuários
- CRUD operations
- Validações de negócio
- Persistência de dados

**Camadas:**
- **Controller**: Recebe requisições HTTP
- **Service**: Lógica de negócio
- **Repository**: Acesso a dados
- **Domain**: Entidades e DTOs

### 3. Product Service

**Responsabilidades:**
- Gerenciamento completo de produtos
- CRUD operations
- Validações de negócio
- Persistência de dados

**Estrutura similar ao User Service**

### 4. Service Discovery (Eureka)

**Responsabilidades:**
- Registro de serviços
- Descoberta de serviços
- Health checks

## Padrões Arquiteturais

### 1. Domain-Driven Design (DDD)

- **Domain Layer**: Entidades, DTOs, Exceções de domínio
- **Infrastructure Layer**: Controllers, Exception Handlers
- **Application Layer**: Services, Mappers

### 2. Repository Pattern

- Abstração do acesso a dados
- Facilita testes unitários
- Spring Data JPA implementa automaticamente

### 3. DTO Pattern

- Separação entre entidades de domínio e dados de transferência
- Request DTOs: dados de entrada
- Response DTOs: dados de saída
- Evita expor estrutura interna

### 4. Exception Handling

- Exceções customizadas por domínio
- Global Exception Handler
- Respostas padronizadas de erro

## Frontend Architecture

### Estrutura de Componentes

```
src/
├── components/
│   ├── common/          # Componentes reutilizáveis
│   ├── layout/          # Componentes de layout
│   ├── users/           # Componentes específicos de usuários
│   └── products/        # Componentes específicos de produtos
├── pages/               # Páginas da aplicação
├── services/            # Serviços de API
└── types/               # Definições TypeScript
```

### Padrões Aplicados

1. **Componentização**
   - Componentes pequenos e focados
   - Reutilização máxima
   - Props tipadas

2. **Performance**
   - React.memo para evitar re-renders
   - useMemo para valores computados
   - useCallback para handlers
   - Lazy loading de rotas

3. **Type Safety**
   - TypeScript em todo o código
   - Interfaces bem definidas
   - Type checking em tempo de compilação

## Comunicação entre Serviços

### Service Discovery

- Eureka Server registra todos os serviços
- API Gateway usa service discovery para roteamento
- Load balancing automático

### API Communication

- RESTful APIs
- JSON como formato de dados
- HTTP status codes apropriados

## Banco de Dados

### Desenvolvimento
- H2 Database (in-memory)
- Facilita desenvolvimento e testes

### Produção
- PostgreSQL (configurável)
- Cada serviço pode ter seu próprio banco

## Segurança (Futuro)

- JWT Authentication
- OAuth2
- HTTPS
- Rate limiting

## Escalabilidade

- Cada microserviço pode escalar independentemente
- Stateless services
- Load balancing via API Gateway

## Monitoramento (Futuro)

- Spring Boot Actuator
- Health checks
- Metrics
- Distributed tracing

