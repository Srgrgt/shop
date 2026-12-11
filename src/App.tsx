import { useMemo } from 'react'
import { mockProducts } from './data/mockProducts'
import type { Product } from './types/product'
import './App.css'

const REFERENCE_DATE = new Date('2026-09-01')

function isNew(product: Product): boolean {
  const harvest = new Date(product.harvestDate)
  const diffDays =
    (REFERENCE_DATE.getTime() - harvest.getTime()) / (1000 * 60 * 60 * 24)
  return diffDays <= 60
}

function App() {
  const stats = useMemo(() => {
    const inStock = mockProducts.filter((p) => p.inStock)
    const avgPrice = inStock.reduce((sum, p) => sum + p.price, 0) / (inStock.length || 1)
    const avgRating =
      mockProducts.reduce((sum, p) => sum + p.rating, 0) / (mockProducts.length || 1)
    return {
      total: mockProducts.length,
      inStockCount: inStock.length,
      avgPrice: Math.round(avgPrice),
      avgRating: avgRating.toFixed(1),
    }
  }, [])

  const hits = mockProducts.filter((p) => p.rating >= 4.7)
  const newItems = mockProducts.filter((p) => isNew(p))

  return (
    <div className="app">
      <header className="header">
        <div className="logo">🍯 Медовая лавка</div>
        <span className="tag">mock-данные</span>
      </header>

      <main className="main">
        <h1>Витрина натурального мёда</h1>
        <p className="subtitle">
          Прозрачное происхождение: сорт, регион сбора и пасека в каждой карточке.
        </p>

        <section className="stats">
          <div className="stat-card">
            <span className="stat-value">{stats.total}</span>
            <span className="stat-label">товаров</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{stats.inStockCount}</span>
            <span className="stat-label">в наличии</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{stats.avgPrice} ₽</span>
            <span className="stat-label">средняя цена</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{stats.avgRating}</span>
            <span className="stat-label">средний рейтинг</span>
          </div>
        </section>

        <section>
          <h2>Хиты продаж</h2>
          <div className="product-grid">
            {hits.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        <section>
          <h2>Новинки</h2>
          <div className="product-grid">
            {newItems.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        <section>
          <h2>Все товары</h2>
          <div className="product-grid">
            {mockProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© 2026 Медовая лавка — учебный проект</span>
      </footer>
    </div>
  )
}

function ProductCard({ product }: { product: Product }) {
  return (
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
  )
}

export default App