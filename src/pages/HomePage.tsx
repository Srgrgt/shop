import { Link } from 'react-router-dom'
import { useShop } from '../context/ShopContext'
import { DashboardStats } from '../components/DashboardStats'
import { ProductList } from '../components/ProductList'

export function HomePage() {
  const { products } = useShop()
  
  const inStock = products.filter((p) => p.inStock)
  const avgPrice = Math.round(inStock.reduce((sum, p) => sum + p.price, 0) / (inStock.length || 1))
  const avgRating = (products.reduce((sum, p) => sum + p.rating, 0) / (products.length || 1)).toFixed(1)
  
  const hits = products.filter((p) => p.rating >= 4.7)
  const newItems = products.filter((p) => {
    const diffDays = (new Date('2026-09-01').getTime() - new Date(p.harvestDate).getTime()) / (1000 * 60 * 60 * 24)
    return diffDays <= 60
  })

  return (
    <div>
      <h1>Витрина натурального мёда</h1>
      <p className="subtitle">Прозрачное происхождение: сорт, регион сбора и пасека в каждой карточке.</p>
      
      <DashboardStats total={products.length} inStockCount={inStock.length} avgPrice={avgPrice} avgRating={avgRating} />
      
      <ProductList products={hits} title="Хиты продаж" />
      <ProductList products={newItems} title="Новинки" />

      <div style={{ marginTop: '30px', textAlign: 'center' }}>
        <Link to="/catalog" className="btn-primary">Перейти в каталог →</Link>
      </div>
    </div>
  )
}