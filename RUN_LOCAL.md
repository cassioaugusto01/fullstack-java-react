# 🚀 Como Rodar Localmente

## Opção 1: Docker Compose Simplificado (Recomendado)

Este é o método mais fácil para rodar tudo junto:

```bash
# Na raiz do projeto
docker-compose -f docker-compose.dev.yml up --build
```

Isso irá:
- ✅ Buildar todos os serviços
- ✅ Subir User Service (porta 8081)
- ✅ Subir Product Service (porta 8082)
- ✅ Subir API Gateway (porta 8080)
- ✅ Subir Frontend em modo dev (porta 5173)

**Acesse:** http://localhost:5173

### Ver logs de um serviço específico:
```bash
docker-compose -f docker-compose.dev.yml logs -f user-service
docker-compose -f docker-compose.dev.yml logs -f api-gateway
docker-compose -f docker-compose.dev.yml logs -f frontend
```

### Parar tudo:
```bash
docker-compose -f docker-compose.dev.yml down
```

## Opção 2: Rodar Manualmente (Sem Docker)

### Backend

#### 1. User Service
```bash
cd backend/user-service
mvn clean install
mvn spring-boot:run
```
Acesse: http://localhost:8081

#### 2. Product Service
```bash
cd backend/product-service
mvn clean install
mvn spring-boot:run
```
Acesse: http://localhost:8082

#### 3. API Gateway (Opcional)
```bash
cd backend/api-gateway
mvn clean install
mvn spring-boot:run
```
Acesse: http://localhost:8080

### Frontend

```bash
cd frontend
npm install
npm run dev
```
Acesse: http://localhost:5173

## Troubleshooting

### Problema: Porta já em uso

**Solução:** Pare o processo que está usando a porta ou altere a porta no `application.yml`

```bash
# Verificar qual processo está usando a porta
lsof -i :8081
lsof -i :8082
lsof -i :8080
lsof -i :5173

# Matar o processo (substitua PID pelo número do processo)
kill -9 <PID>
```

### Problema: Docker build falha

**Solução:** Limpe o cache do Docker e tente novamente

```bash
docker system prune -a
docker-compose -f docker-compose.dev.yml build --no-cache
```

### Problema: Frontend não conecta ao backend

**Solução:** 
1. Verifique se o backend está rodando
2. Verifique o proxy no `vite.config.ts`
3. Verifique CORS no backend

### Problema: Erro de Maven

**Solução:** 
```bash
# Limpe o cache do Maven
rm -rf ~/.m2/repository

# Tente buildar novamente
mvn clean install
```

### Problema: Node modules

**Solução:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

## Testando os Endpoints

### Direto nos serviços:

**User Service:**
```bash
curl http://localhost:8081/users
curl http://localhost:8081/actuator/health
```

**Product Service:**
```bash
curl http://localhost:8082/products
curl http://localhost:8082/actuator/health
```

### Via API Gateway:

```bash
curl http://localhost:8080/api/users
curl http://localhost:8080/api/products
```

## Estrutura Simplificada

Esta versão simplificada:
- ✅ Não usa Eureka (mais simples para desenvolvimento)
- ✅ Usa H2 em memória (não precisa de PostgreSQL)
- ✅ Frontend em modo dev (hot reload)
- ✅ Health checks configurados

## Próximos Passos

Depois que estiver funcionando:
1. Explore o código
2. Teste criar/editar/deletar usuários e produtos
3. Veja os logs para entender o fluxo
4. Leia a documentação em `docs/`

