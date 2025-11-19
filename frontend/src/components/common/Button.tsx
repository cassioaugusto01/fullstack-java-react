import React, { memo } from 'react'

/**
 * Button Component
 * 
 * Componente reutilizável de botão.
 * 
 * Performance:
 * - React.memo para evitar re-renders desnecessários
 * - Props tipadas com TypeScript
 * 
 * Componentização:
 * - Componente genérico e reutilizável
 * - Variantes através de props
 */

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger'
  children: React.ReactNode
}

const Button: React.FC<ButtonProps> = memo(({
  variant = 'primary',
  children,
  style,
  ...props
}) => {
  const baseStyle: React.CSSProperties = {
    padding: '10px 20px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '500',
    transition: 'background-color 0.2s',
    ...style,
  }

  const variantStyles: Record<string, React.CSSProperties> = {
    primary: {
      backgroundColor: '#3498db',
      color: 'white',
    },
    secondary: {
      backgroundColor: '#95a5a6',
      color: 'white',
    },
    danger: {
      backgroundColor: '#e74c3c',
      color: 'white',
    },
  }

  return (
    <button
      style={{
        ...baseStyle,
        ...variantStyles[variant],
      }}
      {...props}
    >
      {children}
    </button>
  )
})

Button.displayName = 'Button'

export default Button

