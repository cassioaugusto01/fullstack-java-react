import React, { memo } from 'react'
import { Link, useLocation } from 'react-router-dom'

/**
 * Layout Component
 * 
 * Componente de layout principal com navegação.
 * 
 * Performance:
 * - React.memo para evitar re-renders
 * - useLocation hook para highlight de rota ativa
 * 
 * Componentização:
 * - Layout reutilizável
 * - Navegação centralizada
 */

interface LayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = memo(({ children }) => {
  const location = useLocation()

  const navStyle: React.CSSProperties = {
    backgroundColor: '#2c3e50',
    padding: '1rem',
    marginBottom: '2rem',
  }

  const navContentStyle: React.CSSProperties = {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    gap: '2rem',
    alignItems: 'center',
  }

  const linkStyle = (isActive: boolean): React.CSSProperties => ({
    color: isActive ? '#3498db' : 'white',
    textDecoration: 'none',
    fontWeight: isActive ? 'bold' : 'normal',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    transition: 'background-color 0.2s',
  })

  const containerStyle: React.CSSProperties = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1rem',
  }

  return (
    <div>
      <nav style={navStyle}>
        <div style={navContentStyle}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: '1.5rem', fontWeight: 'bold' }}>
            Fullstack App
          </Link>
          <Link to="/" style={linkStyle(location.pathname === '/')}>
            Home
          </Link>
          <Link to="/users" style={linkStyle(location.pathname === '/users')}>
            Users
          </Link>
          <Link to="/products" style={linkStyle(location.pathname === '/products')}>
            Products
          </Link>
        </div>
      </nav>
      <main style={containerStyle}>
        {children}
      </main>
    </div>
  )
})

Layout.displayName = 'Layout'

export default Layout

