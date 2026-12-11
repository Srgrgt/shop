interface DashboardStatsProps {
  total: number;
  inStockCount: number;
  avgPrice: number;
  avgRating: string;
}

export function DashboardStats({ total, inStockCount, avgPrice, avgRating }: DashboardStatsProps) {
  return (
    <section className="stats">
      <div className="stat-card">
        <span className="stat-value">{total}</span>
        <span className="stat-label">товаров</span>
      </div>
      <div className="stat-card">
        <span className="stat-value">{inStockCount}</span>
        <span className="stat-label">в наличии</span>
      </div>
      <div className="stat-card">
        <span className="stat-value">{avgPrice} ₽</span>
        <span className="stat-label">средняя цена</span>
      </div>
      <div className="stat-card">
        <span className="stat-value">{avgRating}</span>
        <span className="stat-label">средний рейтинг</span>
      </div>
    </section>
  )
}