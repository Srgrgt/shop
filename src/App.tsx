import { useState, useEffect } from 'react'
import type { Product } from './types/product'
import { fetchProductsMock } from './data/dashboardMock'
import { PageHeader } from './components/PageHeader'
import { DashboardStats } from './components/DashboardStats'
import { ProductList } from './components/ProductList'
import './App.css'

function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isMounted = true
    setIsLoading(true)

    fetchProductsMock()
      .then((data) => {
        if (isMounted) {
          setProducts(data)
          setIsLoading(false)
        }
      })
      .catch(() => {
        if (isMounted) {
          setError('Не удалось загрузить товары')
          setIsLoading(false)
        }
      })

    return () => {
      isMounted = false
    }
  }, [])

  if (isLoading) {
    return (
      <div className="app">
        <PageHeader />
        <main className="main">
          <h1>Загрузка товаров...</h1>
        </main>
      </div>
    )
  }

  if (error) {
    return (
      <div className="app">
        <PageHeader />
        <main className="main">
          <h1>Ошибка</h1>
          <p>{error}</p>
        </main>
      </div>
    )
  }


  const inStock = products.filter((p) => p.inStock)
  const avgPrice = Math.round(inStock.reduce((sum, p) => sum + p.price, 0) / (inStock.length || 1))
  const avgRating = (products.reduce((sum, p) => sum + p.rating, 0) / (products.length || 1)).toFixed(1)

  const hits = products.filter((p) => p.rating >= 4.7)
  const newItems = products.filter((p) => {
    const REFERENCE_DATE = new Date('2026-09-01')
    const diffDays = (REFERENCE_DATE.getTime() - new Date(p.harvestDate).getTime()) / (1000 * 60 * 60 * 24)
    return diffDays <= 60
  })

  return (
    <div className="app">
      <PageHeader />
      <main className="main">
        <h1>Витрина натурального мёда</h1>
        <p className="subtitle">
          Прозрачное происхождение: сорт, регион сбора и пасека в каждой карточке.
        </p>

        <DashboardStats 
          total={products.length} 
          inStockCount={inStock.length} 
          avgPrice={avgPrice} 
          avgRating={avgRating} 
        />

        <ProductList products={hits} title="Хиты продаж" />
        <ProductList products={newItems} title="Новинки" />
        <ProductList products={products} title="Все товары" />
      </main>
      <footer className="footer">
        <span>© 2026 Медовая лавка — учебный проект</span>
      </footer>
    </div>
  )
}

export default App