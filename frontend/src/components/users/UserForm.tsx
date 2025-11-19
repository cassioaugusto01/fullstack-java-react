import React, { memo, useCallback } from 'react'
import { User, UserRequest } from '../../types'
import Button from '../common/Button'

/**
 * User Form Component
 * 
 * Formulário reutilizável para criar/editar usuários.
 * 
 * Performance:
 * - React.memo para evitar re-renders
 * - useCallback para handlers
 * 
 * Componentização:
 * - Componente reutilizável
 * - Lógica de formulário isolada
 */

interface UserFormProps {
  user?: User
  onSubmit: (user: UserRequest) => void
  onCancel: () => void
}

const UserForm: React.FC<UserFormProps> = memo(({ user, onSubmit, onCancel }) => {
  const handleSubmit = useCallback((e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    
    const userData: UserRequest = {
      email: formData.get('email') as string,
      name: formData.get('name') as string,
      phone: formData.get('phone') as string || undefined,
    }

    onSubmit(userData)
  }, [onSubmit])

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.75rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem',
    marginBottom: '1rem',
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
          Email *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          defaultValue={user?.email || ''}
          style={inputStyle}
        />
      </div>

      <div>
        <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
          Name *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          defaultValue={user?.name || ''}
          style={inputStyle}
        />
      </div>

      <div>
        <label htmlFor="phone" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
          Phone
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          defaultValue={user?.phone || ''}
          style={inputStyle}
        />
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          {user ? 'Update' : 'Create'}
        </Button>
      </div>
    </form>
  )
})

UserForm.displayName = 'UserForm'

export default UserForm

