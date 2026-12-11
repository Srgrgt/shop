import type { Product } from '../types/product'
import { mockProducts } from './mockProducts'


export function fetchProductsMock(): Promise<Product[]> {
  return new Promise((resolve) => {
    setTimeout(() => {

      resolve(mockProducts.map((item) => ({ ...item })))
    }, 700)
  })
}