import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useShop } from '../context/ShopContext'

export function CartPage() {
  const { cart, updateQuantity, removeFromCart, placeOrder } = useShop()
  const [address, setAddress] = useState('')
  const [isOrdered, setIsOrdered] = useState(false)

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handleCheckout = () => {
    if (!address.trim()) return alert('Введите адрес доставки!')
    if (cart.length === 0) return
    placeOrder(address)
    setIsOrdered(true)
  }

  if (isOrdered) {
    return (
      <div style={{ textAlign: 'center', padding: '50px 0' }}>
        <h1>Заказ успешно оформлен! 🎉</h1>
        <p>Вы можете отследить его статус в личном кабинете.</p>
        <Link to="/account" className="btn-primary" style={{ marginTop: '20px', display: 'inline-block' }}>Перейти в кабинет</Link>
      </div>
    )
  }

  if (cart.length === 0) {
    return <h2>Корзина пуста. <Link to="/catalog" style={{ color: '#f5b301' }}>Перейти в каталог</Link></h2>
  }

  return (
    <div>
      <h1>Корзина</h1>
      <div className="cart-list">
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-info">
              <h3>{item.emoji} {item.name}</h3>
              <p>{item.price} ₽ / {item.weight} кг</p>
            </div>
            <div className="cart-item-controls">
              <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
              <button onClick={() => removeFromCart(item.id)} className="btn-remove">Удалить</button>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <h2>Итого: {total} ₽</h2>
        <input 
          type="text" 
          placeholder="Адрес доставки" 
          value={address} 
          onChange={e => setAddress(e.target.value)}
          className="search-input"
          style={{ width: '100%', marginBottom: '15px' }}
        />
        <button onClick={handleCheckout} className="btn-primary" style={{ width: '100%' }}>Оформить заказ</button>
      </div>
    </div>
  )
}