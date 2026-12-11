export type ProductCategory =
  | 'Мёд'
  | 'Пыльца'
  | 'Прополис'
  | 'Воск'
  | 'Наборы'

export type HoneyType =
  | 'Липовый'
  | 'Гречишный'
  | 'Разнотравье'
  | 'Акациевый'
  | 'Таёжный'

export type Region =
  | 'Алтай'
  | 'Башкирия'
  | 'Кавказ'
  | 'Дальний Восток'
  | 'Средняя полоса'

export interface Product {
  id: string
  name: string
  description: string
  price: number
  weight: number
  category: ProductCategory
  honeyType: HoneyType | null
  region: Region
  apiary: string
  harvestDate: string
  expiryDate: string
  inStock: boolean
  rating: number
  emoji: string
}