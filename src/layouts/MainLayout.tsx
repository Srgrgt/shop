import { NavLink, Outlet } from 'react-router-dom'
import { useShop } from '../context/ShopContext'

export function MainLayout() {
  const { cart } = useShop()
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="app">
      <header className="header">
        <div className="logo">🍯 Медовая лавка</div>
        <nav className="nav-menu">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>Главная</NavLink>
          <NavLink to="/catalog" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>Каталог</NavLink>
          <NavLink to="/account" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>Кабинет</NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>О нас</NavLink>
        </nav>
        <NavLink to="/cart" className="cart-btn">
          🛒 Корзина ({cartCount})
        </NavLink>
      </header>

      <main className="main">
        <Outlet />
      </main>

      <footer className="footer">
        <span>© 2026 Медовая лавка — учебный проект</span>
      </footer>
    </div>
  )
}