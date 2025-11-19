import React, { memo, useMemo } from 'react'
import { User } from '../../types'
import UserCard from './UserCard'

/**
 * User List Component
 * 
 * Componente que exibe lista de usuários.
 * 
 * Performance:
 * - React.memo para evitar re-renders
 * - useMemo para otimizar lista renderizada
 * 
 * Componentização:
 * - Separação de responsabilidades
 * - Reutilização de UserCard
 */

interface UserListProps {
  users: User[]
  onEdit: (user: User) => void
  onDelete: (id: number) => void
}

const UserList: React.FC<UserListProps> = memo(({ users, onEdit, onDelete }) => {
  // useMemo para evitar recálculo desnecessário
  const activeUsers = useMemo(() => {
    return users.filter(user => user.active)
  }, [users])

  if (activeUsers.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem', color: '#7f8c8d' }}>
        No users found
      </div>
    )
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '1rem',
      }}
    >
      {activeUsers.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
})

UserList.displayName = 'UserList'

export default UserList

