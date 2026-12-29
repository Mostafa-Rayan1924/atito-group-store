import type { Offer } from '@/types'
import { latency, mockDb, uid } from './mockDb'

export const offersService = {
  async list(): Promise<Offer[]> {
    await latency(140)
    return mockDb.getOffers()
  },
  async active(): Promise<Offer[]> {
    await latency(120)
    const now = Date.now()
    return mockDb
      .getOffers()
      .filter((o) => o.active && new Date(o.startDate).getTime() <= now && new Date(o.endDate).getTime() >= now)
  },
  async create(payload: Omit<Offer, 'id'>): Promise<Offer> {
    await latency(100)
    const offer: Offer = { ...payload, id: uid('off') }
    mockDb.setOffers([offer, ...mockDb.getOffers()])
    return offer
  },
  async update(id: string, patch: Partial<Offer>): Promise<Offer> {
    await latency(100)
    const next = mockDb.getOffers().map((o) => (o.id === id ? { ...o, ...patch, id } : o))
    mockDb.setOffers(next)
    const found = next.find((o) => o.id === id)
    if (!found) throw new Error('العرض غير موجود')
    return found
  },
  async remove(id: string): Promise<void> {
    await latency(80)
    mockDb.setOffers(mockDb.getOffers().filter((o) => o.id !== id))
  },
}
