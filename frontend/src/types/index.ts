/**
 * Type Definitions
 * 
 * Centralização de tipos TypeScript para type safety.
 * 
 * Clean Code:
 * - Tipos bem definidos
 * - Reutilização de tipos
 * - Documentação clara
 */

export interface User {
  id: number
  email: string
  name: string
  phone?: string
  active: boolean
  createdAt: string
  updatedAt: string
}

export interface Product {
  id: number
  name: string
  description?: string
  price: number
  stock: number
  active: boolean
  createdAt: string
  updatedAt: string
}

export interface UserRequest {
  email: string
  name: string
  phone?: string
}

export interface ProductRequest {
  name: string
  description?: string
  price: number
  stock: number
}

export interface ApiError {
  timestamp: string
  status: number
  error: string
  message: string
  details?: Record<string, string>
}

