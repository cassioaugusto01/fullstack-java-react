# Guia de Clean Code

Este documento explica os princípios de Clean Code aplicados no projeto.

## Princípios Fundamentais

### 1. Nomes Descritivos

**❌ Ruim:**
```java
public void proc(User u) {
    // ...
}
```

**✅ Bom:**
```java
public void processUser(User user) {
    // ...
}
```

**Aplicado no projeto:**
- Classes: `UserService`, `UserController`, `UserRepository`
- Métodos: `createUser()`, `getUserById()`, `findByEmail()`
- Variáveis: `userRequestDTO`, `createdUser`, `activeUsers`

### 2. Funções Pequenas e Focadas

**Princípio:** Uma função deve fazer uma coisa e fazer bem.

**Exemplo do projeto:**
```java
// ✅ Função pequena e focada
public UserResponseDTO getUserById(Long id) {
    log.debug("Fetching user with id: {}", id);
    User user = findUserById(id);
    return userMapper.toResponseDTO(user);
}

// ✅ Função auxiliar privada
private User findUserById(Long id) {
    return userRepository.findById(id)
            .orElseThrow(() -> new UserNotFoundException("User not found with id: " + id));
}
```

### 3. DRY (Don't Repeat Yourself)

**Aplicado:**
- DTOs reutilizáveis
- Exception handlers centralizados
- Componentes React reutilizáveis
- Serviços de API centralizados

### 4. SOLID Principles

#### Single Responsibility Principle (SRP)

Cada classe tem uma única responsabilidade:

- `UserController`: Apenas recebe requisições HTTP
- `UserService`: Apenas lógica de negócio
- `UserRepository`: Apenas acesso a dados
- `UserMapper`: Apenas conversão de objetos

#### Open/Closed Principle (OCP)

Classes abertas para extensão, fechadas para modificação:

```java
// ✅ Interface permite extensão
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
}
```

#### Liskov Substitution Principle (LSP)

Subtipos devem ser substituíveis por seus tipos base.

#### Interface Segregation Principle (ISP)

Interfaces específicas e focadas.

#### Dependency Inversion Principle (DIP)

Depender de abstrações, não de implementações:

```java
// ✅ Dependência de interface (abstração)
@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository; // Interface, não implementação
}
```

### 5. Tratamento de Exceções

**Exceções Específicas:**
```java
// ✅ Exceção específica
public class UserNotFoundException extends RuntimeException {
    public UserNotFoundException(String message) {
        super(message);
    }
}
```

**Exception Handler Global:**
```java
// ✅ Tratamento centralizado
@RestControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(UserNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleUserNotFoundException(...) {
        // ...
    }
}
```

### 6. Validações

**Bean Validation:**
```java
// ✅ Validações declarativas
public class UserRequestDTO {
    @NotBlank(message = "Email is required")
    @Email(message = "Email must be valid")
    private String email;
}
```

### 7. Logging

**Logging Estruturado:**
```java
// ✅ Logging adequado
log.info("Creating user with email: {}", userRequestDTO.getEmail());
log.debug("Fetching user with id: {}", id);
log.error("Unexpected error: ", ex);
```

## Clean Code no Frontend

### 1. Componentização

**Componentes Pequenos e Focados:**
```typescript
// ✅ Componente focado
const UserCard: React.FC<UserCardProps> = memo(({ user, onEdit, onDelete }) => {
    // Apenas renderização de um card
});
```

### 2. Type Safety

**TypeScript em Todo o Código:**
```typescript
// ✅ Tipos bem definidos
interface User {
    id: number
    email: string
    name: string
    // ...
}
```

### 3. Performance

**Otimizações Aplicadas:**
```typescript
// ✅ React.memo para evitar re-renders
const UserCard = memo(({ user, onEdit, onDelete }) => {
    // ...
});

// ✅ useCallback para handlers
const handleEdit = useCallback((user: User) => {
    setEditingUser(user);
    setIsModalOpen(true);
}, []);

// ✅ useMemo para valores computados
const activeUsers = useMemo(() => {
    return users.filter(user => user.active);
}, [users]);
```

### 4. Separação de Responsabilidades

**Estrutura Clara:**
- `services/api.ts`: Comunicação HTTP
- `components/`: Componentes de UI
- `pages/`: Páginas da aplicação
- `types/`: Definições de tipos

## Code Review Checklist

Ao revisar código, verifique:

- [ ] Nomes descritivos e claros
- [ ] Funções pequenas e focadas
- [ ] Sem duplicação de código
- [ ] Tratamento adequado de erros
- [ ] Validações apropriadas
- [ ] Logging adequado
- [ ] Documentação quando necessário
- [ ] Testes unitários (quando aplicável)
- [ ] Type safety (TypeScript)
- [ ] Performance (React optimizations)

## Exemplos de Melhorias

### Antes (Ruim)
```java
public void save(User u) {
    if (u != null) {
        if (u.getEmail() != null) {
            // ... código complexo
        }
    }
}
```

### Depois (Bom)
```java
public UserResponseDTO createUser(UserRequestDTO userRequestDTO) {
    log.info("Creating user with email: {}", userRequestDTO.getEmail());
    
    validateEmailNotExists(userRequestDTO.getEmail());
    
    User user = userMapper.toEntity(userRequestDTO);
    user.setActive(true);
    
    User savedUser = userRepository.save(user);
    log.info("User created successfully with id: {}", savedUser.getId());
    
    return userMapper.toResponseDTO(savedUser);
}
```

## Conclusão

Clean Code não é apenas sobre código que funciona, mas sobre código que é:
- **Legível**: Fácil de entender
- **Manutenível**: Fácil de modificar
- **Testável**: Fácil de testar
- **Extensível**: Fácil de estender

Este projeto demonstra todos esses princípios em prática.

