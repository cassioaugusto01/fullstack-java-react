# Fullstack Java + React - Projeto de Preparação para Entrevista

## 📋 Sobre o Projeto

Este projeto foi criado como base de estudo e preparação para entrevistas de desenvolvedor Full-Stack Sênior, focando nas tecnologias e conceitos mencionados na vaga:

- **TypeScript e React.js** (componentização, reutilização e performance)
- **Java e Spring Boot** (foco principal)
- **Arquitetura de Microserviços** e **AWS**
- **Clean Code** e **Code Reviews**
- **Boas Práticas de Desenvolvimento**

## 🏗️ Arquitetura

### Backend (Microserviços)

O backend segue uma arquitetura de microserviços com os seguintes serviços:

1. **API Gateway** (`api-gateway`)
   - Ponto de entrada único para todas as requisições
   - Roteamento e balanceamento de carga
   - Autenticação e autorização centralizada

2. **User Service** (`user-service`)
   - Gerenciamento de usuários
   - CRUD completo de usuários
   - Validações e regras de negócio

3. **Product Service** (`product-service`)
   - Gerenciamento de produtos
   - CRUD completo de produtos
   - Integração com outros serviços

### Frontend (React + TypeScript)

- **Componentização**: Componentes reutilizáveis e bem estruturados
- **Performance**: Otimizações com React.memo, useMemo, useCallback, lazy loading
- **TypeScript**: Tipagem forte para maior segurança e manutenibilidade
- **Clean Code**: Código limpo, legível e bem organizado

## 🚀 Tecnologias Utilizadas

### Backend
- Java 17+
- Spring Boot 3.x
- Spring Cloud Gateway
- Spring Data JPA
- H2 Database (desenvolvimento) / PostgreSQL (produção)
- Maven
- Docker

### Frontend
- React 18+
- TypeScript 5+
- Vite
- React Router
- Axios
- Material-UI (opcional)

### DevOps
- Docker & Docker Compose
- AWS (configurações e exemplos)

## 📁 Estrutura do Projeto

```
fullstack-java-react/
├── backend/
│   ├── api-gateway/          # API Gateway Service
│   ├── user-service/          # User Microservice
│   ├── product-service/       # Product Microservice
│   └── shared/                # Bibliotecas compartilhadas
├── frontend/                  # React + TypeScript Application
├── docker/                    # Configurações Docker
├── docs/                      # Documentação adicional
└── README.md                  # Este arquivo
```

## 🛠️ Como Executar

### Pré-requisitos
- Java 17 ou superior
- Node.js 18+ e npm/yarn
- Docker e Docker Compose (opcional)

### Backend

1. Navegue até o diretório do serviço:
```bash
cd backend/api-gateway
cd backend/user-service
cd backend/product-service
```

2. Execute cada serviço:
```bash
mvn spring-boot:run
```

Ou use Docker Compose para subir todos os serviços:
```bash
docker-compose up
```

### Frontend

1. Navegue até o diretório frontend:
```bash
cd frontend
```

2. Instale as dependências:
```bash
npm install
```

3. Execute o projeto:
```bash
npm run dev
```

## 📚 Conceitos Demonstrados

### Backend (Java/Spring Boot)

1. **Clean Code**
   - Nomes descritivos
   - Funções pequenas e focadas
   - DRY (Don't Repeat Yourself)
   - SOLID principles
   - Tratamento de exceções adequado

2. **Arquitetura de Microserviços**
   - Separação de responsabilidades
   - Comunicação entre serviços
   - API Gateway pattern
   - Service Discovery

3. **Boas Práticas**
   - DTOs para transferência de dados
   - Validações com Bean Validation
   - Exception handling global
   - Logging estruturado
   - Testes unitários e de integração

### Frontend (React/TypeScript)

1. **Componentização**
   - Componentes funcionais
   - Separação de lógica e apresentação
   - Custom hooks
   - Componentes reutilizáveis

2. **Performance**
   - React.memo para evitar re-renders desnecessários
   - useMemo e useCallback para otimização
   - Lazy loading de rotas e componentes
   - Code splitting

3. **TypeScript**
   - Tipagem forte
   - Interfaces e tipos bem definidos
   - Generics quando apropriado

## 📖 Documentação Adicional

- [Guia de Arquitetura](./docs/architecture.md)
- [Guia de Clean Code](./docs/clean-code.md)
- [Guia de Performance React](./docs/react-performance.md)
- [Guia de Deploy AWS](./docs/aws-deployment.md)

## 🎯 Objetivos de Aprendizado

Ao estudar este projeto, você será capaz de:

1. Explicar e implementar arquitetura de microserviços
2. Demonstrar conhecimento em Clean Code e boas práticas
3. Implementar otimizações de performance no React
4. Trabalhar com TypeScript de forma eficiente
5. Entender e aplicar padrões de design comuns
6. Preparar aplicações para deploy em AWS

## 📝 Notas para Entrevista

Este projeto demonstra:
- ✅ Experiência com Java e Spring Boot
- ✅ Conhecimento em TypeScript e React
- ✅ Entendimento de arquitetura de microserviços
- ✅ Aplicação de Clean Code
- ✅ Otimizações de performance
- ✅ Boas práticas de desenvolvimento

## 🤝 Contribuindo

Este é um projeto de estudo. Sinta-se livre para:
- Adicionar novos recursos
- Melhorar a documentação
- Corrigir bugs
- Adicionar testes

## 📄 Licença

Este projeto é para fins educacionais.

