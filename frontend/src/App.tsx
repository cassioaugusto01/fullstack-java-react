import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/layout/Layout'
import LoadingSpinner from './components/common/LoadingSpinner'

/**
 * App Component
 * 
 * Componente principal da aplicação.
 * 
 * Performance Optimization:
 * - Lazy loading de rotas para code splitting
 * - Suspense para loading states
 * - Reduz o bundle inicial
 * 
 * Clean Code:
 * - Separação de responsabilidades
 * - Estrutura clara e organizada
 */

// Lazy loading de rotas para melhor performance
const UsersPage = lazy(() => import('./pages/UsersPage'))
const ProductsPage = lazy(() => import('./pages/ProductsPage'))
const HomePage = lazy(() => import('./pages/HomePage'))

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/users" element={<UsersPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  )
}

export default App

