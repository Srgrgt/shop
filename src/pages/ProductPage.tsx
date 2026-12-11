import { useParams, Link, useNavigate } from 'react-router-dom'
import { useShop } from '../context/ShopContext'

export function ProductPage() {
  const { productId } = useParams()
  const { products, addToCart, toggleFavorite, favorites } = useShop()
  const navigate = useNavigate()

  const product = products.find(p => p.id === productId)
  if (!product) return <h2>Товар не найден</h2>

  const isFav = favorites.includes(product.id)

  return (
    <div>
      <button onClick={() => navigate(-1)} className="btn-secondary">← Назад</button>
      
      <div className="product-detail">
        <div className="product-detail-emoji">{product.emoji}</div>
        <div className="product-detail-info">
          <h1>{product.name}</h1>
          <p className="product-meta">{product.category} {product.honeyType && `· ${product.honeyType}`}</p>
          <p className="product-region">📍 {product.region} · {product.apiary}</p>
          <p>{product.description}</p>
          
          <div className="product-detail-price">
            <strong>{product.price} ₽</strong> <span>/ {product.weight} кг</span>
          </div>
          
          <div className="product-detail-actions">
            <button 
              onClick={() => addToCart(product)} 
              disabled={!product.inStock}
              className="btn-primary"
            >
              {product.inStock ? 'Добавить в корзину' : 'Нет в наличии'}
            </button>
            <button onClick={() => toggleFavorite(product.id)} className="btn-secondary">
              {isFav ? '❤️ В избранном' : '🤍 В избранное'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}