
import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div style={{ textAlign: 'center', padding: '50px 0' }}>
      <h1>Страница не найдена (404)</h1>
      <p>Возможно, адрес введён неверно или страница была удалена.</p>
      <Link to="/" className="nav-link active" style={{ display: 'inline-block', marginTop: '20px' }}>
        Вернуться на главную
      </Link>
    </div>
  )
}