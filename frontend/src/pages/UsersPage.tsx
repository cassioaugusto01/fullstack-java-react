import React, { useState, useEffect, useCallback, useMemo } from 'react'
import { User, UserRequest, ApiError } from '../types'
import { userApi } from '../services/api'
import UserList from '../components/users/UserList'
import UserForm from '../components/users/UserForm'
import Modal from '../components/common/Modal'
import Button from '../components/common/Button'
import LoadingSpinner from '../components/common/LoadingSpinner'

/**
 * Users Page
 * 
 * Página de gerenciamento de usuários.
 * 
 * Performance Optimizations:
 * - useCallback para handlers (evita recriação de funções)
 * - useMemo para valores computados
 * - Estado local gerenciado eficientemente
 * 
 * Clean Code:
 * - Separação de lógica e apresentação
 * - Custom hooks poderiam ser extraídos se necessário
 * - Error handling adequado
 */
const UsersPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
  const [editingUser, setEditingUser] = useState<User | undefined>(undefined)

  // useCallback para evitar recriação da função
  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await userApi.getAll()
      setUsers(data)
    } catch (err) {
      const apiError = err as ApiError
      setError(apiError.message || 'Failed to fetch users')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  const handleCreate = useCallback(() => {
    setEditingUser(undefined)
    setIsModalOpen(true)
  }, [])

  const handleEdit = useCallback((user: User) => {
    setEditingUser(user)
    setIsModalOpen(true)
  }, [])

  const handleDelete = useCallback(async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this user?')) {
      return
    }

    try {
      await userApi.delete(id)
      await fetchUsers()
    } catch (err) {
      const apiError = err as ApiError
      alert(apiError.message || 'Failed to delete user')
    }
  }, [fetchUsers])

  const handleSubmit = useCallback(async (userData: UserRequest) => {
    try {
      if (editingUser) {
        await userApi.update(editingUser.id, userData)
      } else {
        await userApi.create(userData)
      }
      setIsModalOpen(false)
      setEditingUser(undefined)
      await fetchUsers()
    } catch (err) {
      const apiError = err as ApiError
      alert(apiError.message || 'Failed to save user')
    }
  }, [editingUser, fetchUsers])

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false)
    setEditingUser(undefined)
  }, [])

  // useMemo para título do modal
  const modalTitle = useMemo(() => {
    return editingUser ? 'Edit User' : 'Create User'
  }, [editingUser])

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ margin: 0, color: '#2c3e50' }}>Users</h1>
        <Button variant="primary" onClick={handleCreate}>
          + Create User
        </Button>
      </div>

      {error && (
        <div
          style={{
            backgroundColor: '#fee',
            color: '#c33',
            padding: '1rem',
            borderRadius: '4px',
            marginBottom: '1rem',
          }}
        >
          {error}
        </div>
      )}

      <UserList
        users={users}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={modalTitle}
      >
        <UserForm
          user={editingUser}
          onSubmit={handleSubmit}
          onCancel={handleCloseModal}
        />
      </Modal>
    </div>
  )
}

export default UsersPage

