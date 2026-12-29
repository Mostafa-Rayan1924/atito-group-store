import type { Category } from '@/types'
import { latency, mockDb, uid } from './mockDb'

export const categoriesService = {
  async list(): Promise<Category[]> {
    await latency(140)
    return [...mockDb.getCategories()].sort((a, b) => a.order - b.order)
  },
  async getBySlug(slug: string): Promise<Category | null> {
    await latency(80)
    return mockDb.getCategories().find((c) => c.slug === slug) ?? null
  },
  async create(payload: Omit<Category, 'id'>): Promise<Category> {
    await latency(100)
    const category: Category = { ...payload, id: uid('cat') }
    mockDb.setCategories([...mockDb.getCategories(), category])
    return category
  },
  async update(id: string, patch: Partial<Category>): Promise<Category> {
    await latency(100)
    const next = mockDb.getCategories().map((c) => (c.id === id ? { ...c, ...patch, id } : c))
    mockDb.setCategories(next)
    const found = next.find((c) => c.id === id)
    if (!found) throw new Error('القسم غير موجود')
    return found
  },
  async remove(id: string): Promise<void> {
    await latency(80)
    mockDb.setCategories(mockDb.getCategories().filter((c) => c.id !== id))
  },
}
