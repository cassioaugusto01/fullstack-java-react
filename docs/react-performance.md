# Guia de Performance no React

Este documento explica as otimizações de performance aplicadas no projeto React.

## Otimizações Implementadas

### 1. React.memo

**O que é:** Evita re-renders desnecessários de componentes.

**Quando usar:** Componentes que recebem props que raramente mudam.

**Exemplo no projeto:**
```typescript
// ✅ Componente memoizado
const UserCard: React.FC<UserCardProps> = memo(({ user, onEdit, onDelete }) => {
    // Componente só re-renderiza se props mudarem
    return (
        <div>
            {/* ... */}
        </div>
    );
});
```

**Benefício:** Se a lista de usuários não mudou, os cards não re-renderizam.

### 2. useMemo

**O que é:** Memoriza valores computados.

**Quando usar:** Cálculos custosos ou filtros/transformações de arrays.

**Exemplo no projeto:**
```typescript
// ✅ Valor memorizado
const activeUsers = useMemo(() => {
    return users.filter(user => user.active);
}, [users]); // Só recalcula se 'users' mudar
```

**Benefício:** Evita recalcular o filtro a cada render.

### 3. useCallback

**O que é:** Memoriza funções.

**Quando usar:** Funções passadas como props para componentes memoizados.

**Exemplo no projeto:**
```typescript
// ✅ Handler memorizado
const handleEdit = useCallback((user: User) => {
    setEditingUser(user);
    setIsModalOpen(true);
}, []); // Função não muda entre renders

// Passado para componente memoizado
<UserCard user={user} onEdit={handleEdit} onDelete={handleDelete} />
```

**Benefício:** Componentes filhos memoizados não re-renderizam desnecessariamente.

### 4. Lazy Loading (Code Splitting)

**O que é:** Carrega componentes apenas quando necessário.

**Exemplo no projeto:**
```typescript
// ✅ Lazy loading de rotas
const UsersPage = lazy(() => import('./pages/UsersPage'));
const ProductsPage = lazy(() => import('./pages/ProductsPage'));

// Com Suspense
<Suspense fallback={<LoadingSpinner />}>
    <Routes>
        <Route path="/users" element={<UsersPage />} />
        <Route path="/products" element={<ProductsPage />} />
    </Routes>
</Suspense>
```

**Benefício:** 
- Bundle inicial menor
- Carrega código sob demanda
- Melhor First Contentful Paint (FCP)

### 5. Event Handler Optimization

**Exemplo:**
```typescript
// ✅ useCallback para handlers
const handleSubmit = useCallback(async (userData: UserRequest) => {
    try {
        if (editingUser) {
            await userApi.update(editingUser.id, userData);
        } else {
            await userApi.create(userData);
        }
        setIsModalOpen(false);
        await fetchUsers();
    } catch (err) {
        // error handling
    }
}, [editingUser, fetchUsers]);
```

## Estratégias de Performance

### 1. Renderização Condicional Eficiente

```typescript
// ✅ Early return
if (loading) {
    return <LoadingSpinner />;
}

// ✅ Conditional rendering
{error && (
    <div style={{ /* ... */ }}>
        {error}
    </div>
)}
```

### 2. Listas Otimizadas

```typescript
// ✅ useMemo para listas filtradas
const activeUsers = useMemo(() => {
    return users.filter(user => user.active);
}, [users]);

// ✅ Keys estáveis
{activeUsers.map((user) => (
    <UserCard key={user.id} user={user} />
))}
```

### 3. Estado Local vs Global

- **Estado Local:** Quando possível, use estado local
- **Estado Global:** Apenas quando necessário compartilhar

## Métricas de Performance

### O que medir:

1. **First Contentful Paint (FCP)**
   - Tempo até o primeiro conteúdo visível

2. **Time to Interactive (TTI)**
   - Tempo até a página ser interativa

3. **Bundle Size**
   - Tamanho do JavaScript inicial

4. **Re-renders**
   - Quantidade de re-renders desnecessários

## Ferramentas de Análise

### React DevTools Profiler

1. Instale React DevTools
2. Abra a aba "Profiler"
3. Grave uma sessão
4. Analise quais componentes re-renderizam

### Lighthouse

- Execute no Chrome DevTools
- Analise performance score
- Identifique oportunidades de melhoria

## Boas Práticas

### ✅ Fazer

1. Use `React.memo` para componentes pesados
2. Use `useMemo` para cálculos custosos
3. Use `useCallback` para handlers passados como props
4. Implemente lazy loading para rotas
5. Otimize imagens e assets
6. Use keys estáveis em listas

### ❌ Evitar

1. Não memoize tudo (overhead)
2. Não criar funções inline em render
3. Não usar índices como keys (quando possível)
4. Não fazer cálculos pesados no render
5. Não carregar tudo no bundle inicial

## Exemplo Completo

```typescript
// ✅ Componente otimizado
const UsersPage: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    
    // ✅ useCallback para função estável
    const fetchUsers = useCallback(async () => {
        setLoading(true);
        const data = await userApi.getAll();
        setUsers(data);
        setLoading(false);
    }, []);
    
    // ✅ useMemo para lista filtrada
    const activeUsers = useMemo(() => {
        return users.filter(user => user.active);
    }, [users]);
    
    // ✅ useCallback para handlers
    const handleEdit = useCallback((user: User) => {
        setEditingUser(user);
        setIsModalOpen(true);
    }, []);
    
    if (loading) return <LoadingSpinner />;
    
    return (
        <UserList
            users={activeUsers}
            onEdit={handleEdit}
            onDelete={handleDelete}
        />
    );
};
```

## Conclusão

As otimizações de performance no React são essenciais para:
- Melhor experiência do usuário
- Menor uso de recursos
- Aplicações mais rápidas e responsivas

Este projeto demonstra todas essas técnicas em prática.

