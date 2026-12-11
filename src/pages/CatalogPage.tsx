import { useState } from 'react'
import { useShop } from '../context/ShopContext'
import { ProductList } from '../components/ProductList'

export function CatalogPage() {
  const { products } = useShop()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Все')
  const [onlyInStock, setOnlyInStock] = useState(false)

  const categories = ['Все', 'Мёд', 'Пыльца', 'Прополис', 'Наборы']

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
    const matchCategory = category === 'Все' || p.category === category
    const matchStock = !onlyInStock || p.inStock
    return matchSearch && matchCategory && matchStock
  })

  return (
    <div>
      <h1>Каталог товаров</h1>
      <div className="filters">
        <input 
          type="text" 
          placeholder="Поиск по названию..." 
          value={search} 
          onChange={e => setSearch(e.target.value)} 
          className="search-input"
        />
        <select value={category} onChange={e => setCategory(e.target.value)} className="select-input">
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <label className="checkbox-label">
          <input type="checkbox" checked={onlyInStock} onChange={e => setOnlyInStock(e.target.checked)} />
          Только в наличии
        </label>
      </div>

      {filtered.length > 0 ? (
        <ProductList products={filtered} title="Найденные товары" />
      ) : (
        <p>По вашему запросу ничего не найдено.</p>
      )}
    </div>
  )
}