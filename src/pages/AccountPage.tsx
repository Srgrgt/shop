import { useState } from 'react'
import { useShop } from '../context/ShopContext'
import { Link } from 'react-router-dom'

export function AccountPage() {
  const { orders, favorites, products } = useShop()
  const [tab, setTab] = useState<'orders' | 'favorites'>('orders')

  const favProducts = products.filter(p => favorites.includes(p.id))

  return (
    <div>
      <h1>Личный кабинет</h1>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <button onClick={() => setTab('orders')} className={tab === 'orders' ? 'btn-primary' : 'btn-secondary'}>Мои заказы</button>
        <button onClick={() => setTab('favorites')} className={tab === 'favorites' ? 'btn-primary' : 'btn-secondary'}>Избранное</button>
      </div>

      {tab === 'orders' && (
        <div>
          {orders.length === 0 ? <p>У вас пока нет заказов.</p> : (
            orders.map(o => (
              <div key={o.id} className="order-card">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <strong>Заказ №{o.id}</strong>
                  <span>{o.date}</span>
                </div>
                <p>Сумма: {o.total} ₽</p>
                <p>Адрес: {o.address}</p>
                <div style={{ marginTop: '10px', fontSize: '13px', color: '#666' }}>
                  {o.items.map(i => <div key={i.id}>{i.name} x {i.quantity}</div>)}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'favorites' && (
        <div>
          {favProducts.length === 0 ? <p>В избранном пусто.</p> : (
            <div className="product-grid">
              {favProducts.map(p => (
                <div key={p.id} className="product-card">
                  <div className="product-emoji">{p.emoji}</div>
                  <h3>{p.name}</h3>
                  <p>{p.price} ₽</p>
                  <Link to={`/catalog/${p.id}`} className="btn-secondary" style={{ marginTop: '10px', display: 'inline-block' }}>Открыть</Link>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}