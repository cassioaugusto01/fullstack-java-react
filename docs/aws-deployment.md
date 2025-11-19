# Guia de Deploy AWS

Este documento explica como fazer deploy da aplicação na AWS.

## Arquitetura AWS

### Componentes Sugeridos

```
┌─────────────┐
│   CloudFront│  (CDN para frontend)
└──────┬──────┘
       │
┌──────▼──────────────┐
│   S3 + CloudFront   │  (Frontend estático)
└─────────────────────┘

┌─────────────────────┐
│  Application        │
│  Load Balancer      │  (ALB)
└──────┬──────────────┘
       │
       ├──────────────┬──────────────┐
       │              │              │
┌──────▼──────┐ ┌────▼──────┐ ┌─────▼──────┐
│API Gateway  │ │User      │ │Product     │
│(ECS/Fargate)│ │Service   │ │Service     │
│             │ │(ECS)     │ │(ECS)       │
└─────────────┘ └──────────┘ └────────────┘
       │              │              │
┌──────▼──────────────▼──────────────▼─────┐
│         RDS (PostgreSQL)                  │
│    (Multi-AZ para alta disponibilidade)  │
└───────────────────────────────────────────┘
```

## Opções de Deploy

### Opção 1: ECS (Elastic Container Service) com Fargate

**Vantagens:**
- Serverless (sem gerenciar servidores)
- Escalabilidade automática
- Integração com ALB

**Passos:**

1. **Criar ECR (Elastic Container Registry)**
```bash
aws ecr create-repository --repository-name fullstack-api-gateway
aws ecr create-repository --repository-name fullstack-user-service
aws ecr create-repository --repository-name fullstack-product-service
aws ecr create-repository --repository-name fullstack-frontend
```

2. **Fazer push das imagens Docker**
```bash
# Login no ECR
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <account-id>.dkr.ecr.us-east-1.amazonaws.com

# Build e push
docker build -t fullstack-api-gateway ./backend/api-gateway
docker tag fullstack-api-gateway:latest <account-id>.dkr.ecr.us-east-1.amazonaws.com/fullstack-api-gateway:latest
docker push <account-id>.dkr.ecr.us-east-1.amazonaws.com/fullstack-api-gateway:latest
```

3. **Criar Cluster ECS**
```bash
aws ecs create-cluster --cluster-name fullstack-cluster
```

4. **Criar Task Definitions**
- Definir recursos (CPU, memória)
- Configurar variáveis de ambiente
- Configurar health checks

5. **Criar Services**
- Configurar número de tarefas
- Configurar Auto Scaling
- Configurar Load Balancer

### Opção 2: EC2 com Docker Compose

**Vantagens:**
- Mais controle
- Mais barato para cargas pequenas
- Fácil de configurar

**Passos:**

1. **Criar EC2 Instance**
   - Ubuntu 22.04 LTS
   - t3.medium ou maior
   - Security Group com portas: 80, 443, 8080, 8081, 8082

2. **Instalar Docker e Docker Compose**
```bash
sudo apt update
sudo apt install docker.io docker-compose -y
sudo usermod -aG docker ubuntu
```

3. **Clonar e executar**
```bash
git clone <repo>
cd fullstack-java-react
docker-compose up -d
```

### Opção 3: Elastic Beanstalk

**Vantagens:**
- Mais simples
- Gerenciamento automático
- Boa para começar

## Configurações Específicas

### RDS (PostgreSQL)

1. **Criar RDS Instance**
   - Engine: PostgreSQL 15
   - Multi-AZ para produção
   - Backup automático habilitado
   - Security Group permitindo acesso dos serviços

2. **Atualizar application.yml**
```yaml
spring:
  datasource:
    url: jdbc:postgresql://<rds-endpoint>:5432/userdb
    username: ${DB_USERNAME}
    password: ${DB_PASSWORD}
```

### S3 + CloudFront (Frontend)

1. **Build do frontend**
```bash
cd frontend
npm run build
```

2. **Upload para S3**
```bash
aws s3 sync dist/ s3://fullstack-frontend-bucket/
```

3. **Configurar CloudFront**
   - Origin: S3 bucket
   - Cache behaviors
   - SSL certificate

### Application Load Balancer (ALB)

1. **Criar ALB**
   - Internet-facing
   - Security Group apropriado
   - Target Groups para cada serviço

2. **Configurar Health Checks**
   - Path: `/actuator/health`
   - Interval: 30s
   - Timeout: 5s

### Auto Scaling

**Configurar Auto Scaling Groups:**
- Min: 2 instances
- Desired: 3 instances
- Max: 10 instances
- Policies baseadas em CPU/Memory

## Variáveis de Ambiente

### Secrets Manager

Armazenar secrets no AWS Secrets Manager:

```json
{
  "DB_USERNAME": "admin",
  "DB_PASSWORD": "secure-password",
  "JWT_SECRET": "jwt-secret-key"
}
```

### Systems Manager Parameter Store

Para configurações não sensíveis:

```
/fullstack/eureka/url
/fullstack/api/gateway/url
```

## Monitoramento

### CloudWatch

- Logs de aplicação
- Métricas customizadas
- Dashboards
- Alarms

### X-Ray (Distributed Tracing)

Para rastrear requisições entre microserviços.

## CI/CD

### GitHub Actions / GitLab CI

**Pipeline exemplo:**
1. Build
2. Test
3. Build Docker images
4. Push to ECR
5. Deploy to ECS

## Custos Estimados

**Desenvolvimento:**
- EC2 t3.medium: ~$30/mês
- RDS db.t3.micro: ~$15/mês
- S3 + CloudFront: ~$5/mês
- **Total: ~$50/mês**

**Produção:**
- ECS Fargate: ~$100-200/mês
- RDS Multi-AZ: ~$150/mês
- ALB: ~$20/mês
- CloudFront: ~$10/mês
- **Total: ~$280-380/mês**

## Segurança

1. **Security Groups**
   - Apenas portas necessárias
   - IPs restritos quando possível

2. **IAM Roles**
   - Least privilege principle
   - Roles específicas por serviço

3. **VPC**
   - Subnets privadas para serviços
   - NAT Gateway para acesso externo

4. **SSL/TLS**
   - Certificados ACM
   - HTTPS em todas as comunicações

## Checklist de Deploy

- [ ] ECR repositories criados
- [ ] Imagens Docker buildadas e publicadas
- [ ] ECS Cluster criado
- [ ] Task Definitions configuradas
- [ ] Services criados e rodando
- [ ] RDS configurado
- [ ] Security Groups configurados
- [ ] ALB configurado
- [ ] CloudFront configurado
- [ ] Health checks funcionando
- [ ] Auto Scaling configurado
- [ ] Monitoring configurado
- [ ] Backup configurado
- [ ] SSL certificates configurados

## Conclusão

Este guia fornece uma visão geral do deploy na AWS. A escolha da arquitetura depende de:
- Volume de tráfego
- Orçamento
- Requisitos de disponibilidade
- Equipe e expertise

