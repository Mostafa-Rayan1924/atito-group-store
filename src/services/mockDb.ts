import type { Category, HomeContent, Offer, Order, Product, StoreSettings } from '@/types'
import { seedCategories, seedHomeContent, seedOffers, seedOrders, seedProducts, seedSettings } from '@/data/seed'

/**
 * Mock persistence layer. Everything lives in localStorage so the storefront and
 * the dashboard read the same source. Swapping to a real backend only means
 * replacing the service implementations in src/services/*.service.ts.
 */
const DB_VERSION = 6
const VERSION_KEY = 'atito-db-version'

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

/**
 * Bumped when the seeded defaults change, so a browser that already has data
 * picks the new defaults up instead of keeping stale ones forever.
 * v2: the orders WhatsApp line moved from 01022074780 to 01156581025.
 * v5: every product photo re-matched to its product name.
 * v4: products reseeded with the real photos.
 * v3: brand spelling عطيطو جروب, new hero copy and CTA, no free-delivery claim.
 */
function migrate() {
  let stored = 0
  try {
    stored = Number(localStorage.getItem(VERSION_KEY) ?? 0)
  } catch {
    return
  }
  if (stored >= DB_VERSION) return

  if (stored < 2) {
    const settings = read<StoreSettings>('settings', seedSettings)
    if (settings.whatsapp === '01022074780') {
      write('settings', { ...settings, whatsapp: seedSettings.whatsapp })
    }
  }

  if (stored < 3) {
    // Round 2 reseeded products with real photos, so the catalogue is replaced too.
    write('products', seedProducts)
    write('categories', seedCategories)
    write('offers', seedOffers)
    write('settings', seedSettings)
    write('content', seedHomeContent)
  }

  if (stored < 6) {
    // Round 3: workshop category renamed, hero copy and metadata updated.
    write('products', seedProducts)
    write('categories', seedCategories)
    write('offers', seedOffers)
    write('settings', seedSettings)
    write('content', seedHomeContent)
  }

  try {
    localStorage.setItem(VERSION_KEY, String(DB_VERSION))
  } catch {
    /* ignore storage errors */
  }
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
    localStorage.removeItem(VERSION_KEY)
  },
}

export const latency = (ms = 260) => new Promise<void>((resolve) => setTimeout(resolve, ms))

export const uid = (prefix: string) =>
  `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`

migrate()
