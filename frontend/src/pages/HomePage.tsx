import React from 'react'

/**
 * Home Page
 * 
 * Página inicial da aplicação.
 */
const HomePage: React.FC = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h1 style={{ marginBottom: '1rem', color: '#2c3e50' }}>
        Welcome to Fullstack Java + React
      </h1>
      <p style={{ marginBottom: '1rem', color: '#7f8c8d', lineHeight: '1.6' }}>
        This is a fullstack application demonstrating:
      </p>
      <ul style={{ marginLeft: '2rem', color: '#7f8c8d', lineHeight: '2' }}>
        <li>Java and Spring Boot microservices architecture</li>
        <li>React with TypeScript</li>
        <li>Componentization and code reusability</li>
        <li>Performance optimizations</li>
        <li>Clean Code principles</li>
      </ul>
    </div>
  )
}

export default HomePage

