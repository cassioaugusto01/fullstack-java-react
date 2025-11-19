import React, { memo, useMemo } from 'react'
import { Product } from '../../types'
import ProductCard from './ProductCard'

interface ProductListProps {
  products: Product[]
  onEdit: (product: Product) => void
  onDelete: (id: number) => void
}

const ProductList: React.FC<ProductListProps> = memo(({ products, onEdit, onDelete }) => {
  const activeProducts = useMemo(() => {
    return products.filter(product => product.active)
  }, [products])

  if (activeProducts.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem', color: '#7f8c8d' }}>
        No products found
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
      {activeProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
})

ProductList.displayName = 'ProductList'

export default ProductList

