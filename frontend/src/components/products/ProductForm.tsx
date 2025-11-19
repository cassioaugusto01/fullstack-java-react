import React, { memo, useCallback } from 'react'
import { Product, ProductRequest } from '../../types'
import Button from '../common/Button'

interface ProductFormProps {
  product?: Product
  onSubmit: (product: ProductRequest) => void
  onCancel: () => void
}

const ProductForm: React.FC<ProductFormProps> = memo(({ product, onSubmit, onCancel }) => {
  const handleSubmit = useCallback((e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    
    const productData: ProductRequest = {
      name: formData.get('name') as string,
      description: formData.get('description') as string || undefined,
      price: parseFloat(formData.get('price') as string),
      stock: parseInt(formData.get('stock') as string, 10),
    }

    onSubmit(productData)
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
        <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
          Name *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          defaultValue={product?.name || ''}
          style={inputStyle}
        />
      </div>

      <div>
        <label htmlFor="description" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          defaultValue={product?.description || ''}
          style={inputStyle}
        />
      </div>

      <div>
        <label htmlFor="price" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
          Price *
        </label>
        <input
          type="number"
          id="price"
          name="price"
          step="0.01"
          min="0.01"
          required
          defaultValue={product?.price || ''}
          style={inputStyle}
        />
      </div>

      <div>
        <label htmlFor="stock" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
          Stock *
        </label>
        <input
          type="number"
          id="stock"
          name="stock"
          min="0"
          required
          defaultValue={product?.stock || ''}
          style={inputStyle}
        />
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          {product ? 'Update' : 'Create'}
        </Button>
      </div>
    </form>
  )
})

ProductForm.displayName = 'ProductForm'

export default ProductForm

