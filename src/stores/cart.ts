import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartLine } from '@/types'

interface CartState {
  lines: CartLine[]
  notes: string
  add: (productId: string, qty?: number) => void
  remove: (productId: string) => void
  setQty: (productId: string, qty: number) => void
  clear: () => void
  setNotes: (notes: string) => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      notes: '',
      add: (productId, qty = 1) => {
        const lines = get().lines
        const existing = lines.find((l) => l.productId === productId)
        if (existing) {
          set({
            lines: lines.map((l) => (l.productId === productId ? { ...l, qty: l.qty + qty } : l)),
          })
        } else {
          set({ lines: [...lines, { productId, qty }] })
        }
      },
      remove: (productId) => set({ lines: get().lines.filter((l) => l.productId !== productId) }),
      setQty: (productId, qty) =>
        set({
          lines: get()
            .lines.map((l) => (l.productId === productId ? { ...l, qty: Math.max(1, Math.min(99, qty)) } : l))
            .filter((l) => l.qty > 0),
        }),
      clear: () => set({ lines: [], notes: '' }),
      setNotes: (notes) => set({ notes }),
    }),
    { name: 'atito-cart' },
  ),
)

export const cartCount = (lines: CartLine[]) => lines.reduce((sum, l) => sum + l.qty, 0)
