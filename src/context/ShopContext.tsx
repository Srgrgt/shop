import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import type { Product } from '../types/product'
import { mockProducts } from '../data/mockProducts'

export interface CartItem extends Product {
  quantity: number
}

export interface Order {
  id: string
  date: string
  items: CartItem[]
  total: number
  address: string
}

interface ShopContextType {
  products: Product[]
  cart: CartItem[]
  favorites: string[]
  orders: Order[]
  addToCart: (product: Product) => void
  removeFromCart: (id: string) => void
  updateQuantity: (id: string, qty: number) => void
  clearCart: () => void
  toggleFavorite: (id: string) => void
  placeOrder: (address: string) => void
}

const ShopContext = createContext<ShopContextType | null>(null)

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('cart')
    return saved ? JSON.parse(saved) : []
  })
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('favorites')
    return saved ? JSON.parse(saved) : []
  })
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('orders')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
    localStorage.setItem('favorites', JSON.stringify(favorites))
    localStorage.setItem('orders', JSON.stringify(orders))
  }, [cart, favorites, orders])

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (id: string) => setCart(prev => prev.filter(item => item.id !== id))
  
  const updateQuantity = (id: string, qty: number) => {
    if (qty < 1) return removeFromCart(id)
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: qty } : item))
  }

  const clearCart = () => setCart([])

  const toggleFavorite = (id: string) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(fId => fId !== id) : [...prev, id])
  }

  const placeOrder = (address: string) => {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      date: new Date().toLocaleDateString('ru-RU'),
      items: [...cart],
      total,
      address
    }
    setOrders(prev => [newOrder, ...prev])
    clearCart()
  }

  return (
    <ShopContext.Provider value={{ products: mockProducts, cart, favorites, orders, addToCart, removeFromCart, updateQuantity, clearCart, toggleFavorite, placeOrder }}>
      {children}
    </ShopContext.Provider>
  )
}

export function useShop() {
  const context = useContext(ShopContext)
  if (!context) throw new Error('useShop must be used within ShopProvider')
  return context
}