import React, { useState, useEffect, useCallback, useMemo } from 'react'
import { Product, ProductRequest, ApiError } from '../types'
import { productApi } from '../services/api'
import ProductList from '../components/products/ProductList'
import ProductForm from '../components/products/ProductForm'
import Modal from '../components/common/Modal'
import Button from '../components/common/Button'
import LoadingSpinner from '../components/common/LoadingSpinner'

/**
 * Products Page
 * 
 * Página de gerenciamento de produtos.
 * Mesmas otimizações de performance aplicadas.
 */
const ProductsPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
  const [editingProduct, setEditingProduct] = useState<Product | undefined>(undefined)

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await productApi.getAll()
      setProducts(data)
    } catch (err) {
      const apiError = err as ApiError
      setError(apiError.message || 'Failed to fetch products')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const handleCreate = useCallback(() => {
    setEditingProduct(undefined)
    setIsModalOpen(true)
  }, [])

  const handleEdit = useCallback((product: Product) => {
    setEditingProduct(product)
    setIsModalOpen(true)
  }, [])

  const handleDelete = useCallback(async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return
    }

    try {
      await productApi.delete(id)
      await fetchProducts()
    } catch (err) {
      const apiError = err as ApiError
      alert(apiError.message || 'Failed to delete product')
    }
  }, [fetchProducts])

  const handleSubmit = useCallback(async (productData: ProductRequest) => {
    try {
      if (editingProduct) {
        await productApi.update(editingProduct.id, productData)
      } else {
        await productApi.create(productData)
      }
      setIsModalOpen(false)
      setEditingProduct(undefined)
      await fetchProducts()
    } catch (err) {
      const apiError = err as ApiError
      alert(apiError.message || 'Failed to save product')
    }
  }, [editingProduct, fetchProducts])

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false)
    setEditingProduct(undefined)
  }, [])

  const modalTitle = useMemo(() => {
    return editingProduct ? 'Edit Product' : 'Create Product'
  }, [editingProduct])

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ margin: 0, color: '#2c3e50' }}>Products</h1>
        <Button variant="primary" onClick={handleCreate}>
          + Create Product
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

      <ProductList
        products={products}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={modalTitle}
      >
        <ProductForm
          product={editingProduct}
          onSubmit={handleSubmit}
          onCancel={handleCloseModal}
        />
      </Modal>
    </div>
  )
}

export default ProductsPage

