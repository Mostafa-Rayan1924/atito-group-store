import type { Category, HomeContent, Offer, Order, Product, StoreSettings } from '@/types'
import { seedCategories, seedHomeContent, seedOffers, seedOrders, seedProducts, seedSettings } from '@/data/seed'

/**
 * Mock persistence layer. Everything lives in localStorage so the storefront and
 * the dashboard read the same source. Swapping to a real backend only means
 * replacing the service implementations in src/services/*.service.ts.
 */
const KEYS = {
  products: 'atito-db-products',
  categories: 'atito-db-categories',
  offers: 'atito-db-offers',
  orders: 'atito-db-orders',
  settings: 'atito-db-settings',
  content: 'atito-db-content',
} as const

type Key = keyof typeof KEYS

function read<T>(key: Key, fallback: T): T {
  try {
    const raw = localStorage.getItem(KEYS[key])
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function write<T>(key: Key, value: T): T {
  try {
    localStorage.setItem(KEYS[key], JSON.stringify(value))
  } catch {
    /* storage full or blocked: keep the in-memory result */
  }
  return value
}

export const mockDb = {
  getProducts: () => read<Product[]>('products', seedProducts),
  setProducts: (v: Product[]) => write('products', v),
  getCategories: () => read<Category[]>('categories', seedCategories),
  setCategories: (v: Category[]) => write('categories', v),
  getOffers: () => read<Offer[]>('offers', seedOffers),
  setOffers: (v: Offer[]) => write('offers', v),
  getOrders: () => read<Order[]>('orders', seedOrders),
  setOrders: (v: Order[]) => write('orders', v),
  getSettings: () => read<StoreSettings>('settings', seedSettings),
  setSettings: (v: StoreSettings) => write('settings', v),
  getContent: () => read<HomeContent>('content', seedHomeContent),
  setContent: (v: HomeContent) => write('content', v),
  reset: () => {
    Object.values(KEYS).forEach((k) => localStorage.removeItem(k))
  },
}

export const latency = (ms = 260) => new Promise<void>((resolve) => setTimeout(resolve, ms))

export const uid = (prefix: string) =>
  `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
