import React, { memo } from 'react'
import { User } from '../../types'
import Button from '../common/Button'

/**
 * User Card Component
 * 
 * Componente que exibe um card de usuário.
 * 
 * Performance:
 * - React.memo para evitar re-renders desnecessários
 * 
 * Componentização:
 * - Componente pequeno e focado
 * - Reutilizável
 */

interface UserCardProps {
  user: User
  onEdit: (user: User) => void
  onDelete: (id: number) => void
}

const UserCard: React.FC<UserCardProps> = memo(({ user, onEdit, onDelete }) => {
  const cardStyle: React.CSSProperties = {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '1.5rem',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  }

  return (
    <div style={cardStyle}>
      <div>
        <h3 style={{ margin: '0 0 0.5rem 0', color: '#2c3e50' }}>{user.name}</h3>
        <p style={{ margin: '0.25rem 0', color: '#7f8c8d', fontSize: '0.9rem' }}>
          📧 {user.email}
        </p>
        {user.phone && (
          <p style={{ margin: '0.25rem 0', color: '#7f8c8d', fontSize: '0.9rem' }}>
            📞 {user.phone}
          </p>
        )}
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
        <Button
          variant="primary"
          onClick={() => onEdit(user)}
          style={{ flex: 1 }}
        >
          Edit
        </Button>
        <Button
          variant="danger"
          onClick={() => onDelete(user.id)}
          style={{ flex: 1 }}
        >
          Delete
        </Button>
      </div>
    </div>
  )
})

UserCard.displayName = 'UserCard'

export default UserCard

