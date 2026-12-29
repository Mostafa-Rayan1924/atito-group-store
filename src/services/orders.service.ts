import type { Order, OrderStatus } from '@/types'
import { latency, mockDb, uid } from './mockDb'

export const ordersService = {
  async list(): Promise<Order[]> {
    await latency(180)
    return [...mockDb.getOrders()].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
  },
  async create(payload: Omit<Order, 'id' | 'code' | 'createdAt' | 'status'>): Promise<Order> {
    await latency(120)
    const orders = mockDb.getOrders()
    const nextNumber = 1001 + orders.length
    const order: Order = {
      ...payload,
      id: uid('ord'),
      code: `AT-${nextNumber}`,
      status: 'new',
      createdAt: new Date().toISOString(),
    }
    mockDb.setOrders([order, ...orders])
    return order
  },
  async updateStatus(id: string, status: OrderStatus): Promise<Order> {
    await latency(100)
    const next = mockDb.getOrders().map((o) => (o.id === id ? { ...o, status } : o))
    mockDb.setOrders(next)
    const found = next.find((o) => o.id === id)
    if (!found) throw new Error('الطلب غير موجود')
    return found
  },
  async remove(id: string): Promise<void> {
    await latency(80)
    mockDb.setOrders(mockDb.getOrders().filter((o) => o.id !== id))
  },
}
