import React, { memo } from 'react'
import { Product } from '../../types'
import Button from '../common/Button'

interface ProductCardProps {
  product: Product
  onEdit: (product: Product) => void
  onDelete: (id: number) => void
}

const ProductCard: React.FC<ProductCardProps> = memo(({ product, onEdit, onDelete }) => {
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
        <h3 style={{ margin: '0 0 0.5rem 0', color: '#2c3e50' }}>{product.name}</h3>
        {product.description && (
          <p style={{ margin: '0.5rem 0', color: '#7f8c8d', fontSize: '0.9rem' }}>
            {product.description}
          </p>
        )}
        <p style={{ margin: '0.5rem 0', color: '#27ae60', fontSize: '1.2rem', fontWeight: 'bold' }}>
          ${product.price.toFixed(2)}
        </p>
        <p style={{ margin: '0.25rem 0', color: '#7f8c8d', fontSize: '0.9rem' }}>
          Stock: {product.stock}
        </p>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
        <Button
          variant="primary"
          onClick={() => onEdit(product)}
          style={{ flex: 1 }}
        >
          Edit
        </Button>
        <Button
          variant="danger"
          onClick={() => onDelete(product.id)}
          style={{ flex: 1 }}
        >
          Delete
        </Button>
      </div>
    </div>
  )
})

ProductCard.displayName = 'ProductCard'

export default ProductCard

