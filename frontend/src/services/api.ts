import axios, { AxiosInstance, AxiosError } from 'axios'
import { User, Product, UserRequest, ProductRequest, ApiError } from '../types'

/**
 * API Service
 * 
 * Serviço centralizado para comunicação com a API.
 * 
 * Clean Code Principles:
 * - Single Responsibility: apenas comunicação HTTP
 * - DRY: métodos reutilizáveis
 * - Error handling centralizado
 * - Type safety com TypeScript
 * 
 * Performance:
 * - Axios instance reutilizável
 * - Interceptors para tratamento global
 */

const api: AxiosInstance = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Interceptor para tratamento de erros
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiError>) => {
    if (error.response) {
      // Erro da API
      const apiError = error.response.data
      console.error('API Error:', apiError)
      throw apiError
    } else if (error.request) {
      // Erro de rede
      console.error('Network Error:', error.request)
      throw {
        timestamp: new Date().toISOString(),
        status: 0,
        error: 'Network Error',
        message: 'Unable to connect to the server',
      } as ApiError
    } else {
      // Erro desconhecido
      console.error('Error:', error.message)
      throw {
        timestamp: new Date().toISOString(),
        status: 500,
        error: 'Unknown Error',
        message: error.message,
      } as ApiError
    }
  }
)

/**
 * User API Methods
 */
export const userApi = {
  getAll: async (): Promise<User[]> => {
    const response = await api.get<User[]>('/users')
    return response.data
  },

  getById: async (id: number): Promise<User> => {
    const response = await api.get<User>(`/users/${id}`)
    return response.data
  },

  create: async (user: UserRequest): Promise<User> => {
    const response = await api.post<User>('/users', user)
    return response.data
  },

  update: async (id: number, user: UserRequest): Promise<User> => {
    const response = await api.put<User>(`/users/${id}`, user)
    return response.data
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/users/${id}`)
  },
}

/**
 * Product API Methods
 */
export const productApi = {
  getAll: async (): Promise<Product[]> => {
    const response = await api.get<Product[]>('/products')
    return response.data
  },

  getById: async (id: number): Promise<Product> => {
    const response = await api.get<Product>(`/products/${id}`)
    return response.data
  },

  create: async (product: ProductRequest): Promise<Product> => {
    const response = await api.post<Product>('/products', product)
    return response.data
  },

  update: async (id: number, product: ProductRequest): Promise<Product> => {
    const response = await api.put<Product>(`/products/${id}`, product)
    return response.data
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/products/${id}`)
  },
}

export default api

