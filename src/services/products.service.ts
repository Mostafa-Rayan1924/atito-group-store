import type { Product, ProductFilters } from '@/types'
import { latency, mockDb, uid } from './mockDb'

const byOrder = (a: Product, b: Product) => a.order - b.order

export const productsService = {
  async list(filters: ProductFilters = {}): Promise<Product[]> {
    await latency()
    let items = [...mockDb.getProducts()]
    const q = filters.q?.trim().toLowerCase()
    if (q) {
      items = items.filter((p) =>
        [p.name, p.brand, p.model ?? '', p.shortDescription].join(' ').toLowerCase().includes(q),
      )
    }
    if (filters.categoryId) {
      // Accept either the category id or its slug (the catalog links use slugs).
      const match = mockDb
        .getCategories()
        .find((c) => c.id === filters.categoryId || c.slug === filters.categoryId)
      const id = match?.id ?? filters.categoryId
      items = items.filter((p) => p.categoryId === id)
    }
    if (filters.brand) items = items.filter((p) => p.brand === filters.brand)
    if (filters.inStock) items = items.filter((p) => p.inStock)
    if (filters.onlyOffers) {
      const offerIds = new Set(mockDb.getOffers().filter((o) => o.active).map((o) => o.productId))
      items = items.filter((p) => offerIds.has(p.id))
    }
    if (typeof filters.minPrice === 'number') {
      items = items.filter((p) => (p.price ?? 0) >= filters.minPrice!)
    }
    if (typeof filters.maxPrice === 'number') {
      items = items.filter((p) => (p.price ?? Number.MAX_SAFE_INTEGER) <= filters.maxPrice!)
    }
    switch (filters.sort) {
      case 'price-asc':
        items.sort((a, b) => (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER))
        break
      case 'price-desc':
        items.sort((a, b) => (b.price ?? -1) - (a.price ?? -1))
        break
      case 'newest':
        items.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
        break
      case 'best-selling':
        items.sort((a, b) => b.sold - a.sold)
        break
      case 'featured':
      default:
        items.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured) || byOrder(a, b))
    }
    return items
  },

  async getById(id: string): Promise<Product | null> {
    await latency(160)
    return mockDb.getProducts().find((p) => p.id === id) ?? null
  },

  async getBySlug(slug: string): Promise<Product | null> {
    await latency(160)
    return mockDb.getProducts().find((p) => p.slug === slug) ?? null
  },

  async related(product: Product, limit = 4): Promise<Product[]> {
    await latency(160)
    return mockDb
      .getProducts()
      .filter((p) => p.id !== product.id && p.categoryId === product.categoryId)
      .slice(0, limit)
  },

  async alternatives(product: Product, limit = 3): Promise<Product[]> {
    await latency(160)
    return mockDb
      .getProducts()
      .filter((p) => p.id !== product.id && p.categoryId !== product.categoryId && p.inStock)
      .slice(0, limit)
  },

  async brands(): Promise<string[]> {
    await latency(80)
    return [...new Set(mockDb.getProducts().map((p) => p.brand))].sort()
  },

  async create(payload: Omit<Product, 'id' | 'createdAt' | 'views' | 'sold'> & { id?: string }): Promise<Product> {
    await latency(120)
    const items = mockDb.getProducts()
    const product: Product = {
      ...payload,
      id: payload.id ?? uid('p'),
      createdAt: new Date().toISOString(),
      views: 0,
      sold: 0,
    }
    mockDb.setProducts([product, ...items])
    return product
  },

  async update(id: string, patch: Partial<Product>): Promise<Product> {
    await latency(120)
    const items = mockDb.getProducts()
    const next = items.map((p) => (p.id === id ? { ...p, ...patch, id } : p))
    mockDb.setProducts(next)
    const found = next.find((p) => p.id === id)
    if (!found) throw new Error('المنتج غير موجود')
    return found
  },

  async remove(id: string): Promise<void> {
    await latency(100)
    mockDb.setProducts(mockDb.getProducts().filter((p) => p.id !== id))
  },

  async trackView(id: string): Promise<void> {
    const items = mockDb.getProducts()
    mockDb.setProducts(items.map((p) => (p.id === id ? { ...p, views: p.views + 1 } : p)))
  },
}
