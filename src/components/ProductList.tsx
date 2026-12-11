import { Link } from 'react-router-dom'
import type { Product } from '../types/product'

interface ProductListProps {
  products: Product[];
  title: string;
}

function isNew(product: Product): boolean {
  const REFERENCE_DATE = new Date('2026-09-01')
  const harvest = new Date(product.harvestDate)
  const diffDays = (REFERENCE_DATE.getTime() - harvest.getTime()) / (1000 * 60 * 60 * 24)
  return diffDays <= 60
}

export function ProductList({ products, title }: ProductListProps) {
  if (products.length === 0) return <section><h2>{title}</h2><p>Товаров пока нет.</p></section>

  return (
    <section>
      <h2>{title}</h2>
      <div className="product-grid">
        {products.map((product) => (
          <Link to={`/catalog/${product.id}`} key={product.id} style={{ textDecoration: 'none', color: 'inherit' }}>
            <article className="product-card">
              <div className="product-emoji">{product.emoji}</div>
              <h3>{product.name}</h3>
              <p className="product-meta">
                {product.category}
                {product.honeyType ? ` · ${product.honeyType}` : ''}
              </p>
              <p className="product-region">
                {product.region} · {product.apiary}
              </p>
              <p className="product-desc">{product.description}</p>
              <div className="product-footer">
                <span className="product-price">{product.price} ₽</span>
                <span className="product-weight">{product.weight} кг</span>
              </div>
              <div className="product-badges">
                <span className={`badge ${product.inStock ? 'badge-in' : 'badge-out'}`}>
                  {product.inStock ? 'В наличии' : 'Нет в наличии'}
                </span>
                {product.rating >= 4.7 && <span className="badge badge-hit">Хит</span>}
                {isNew(product) && <span className="badge badge-new">Новинка</span>}
              </div>
            </article>
          </Link>
        ))}
      </div>
    </section>
  )
}