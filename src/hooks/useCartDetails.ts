import { useMemo } from 'react'
import type { Product } from '@/types'
import { useProducts } from './queries'
import { useCartStore } from '@/stores/cart'

interface DetailedLine {
  product: Product
  qty: number
  lineTotal: number
}

export const useCartDetails = () => {
  const lines = useCartStore((s) => s.lines)
  const { data: products = [], isLoading } = useProducts()

  return useMemo(() => {
    const items: DetailedLine[] = lines
      .map((line) => {
        const product = products.find((p) => p.id === line.productId)
        if (!product) return null
        return { product, qty: line.qty, lineTotal: (product.price ?? 0) * line.qty }
      })
      .filter((x): x is DetailedLine => Boolean(x))

    const count = items.reduce((sum, i) => sum + i.qty, 0)
    const total = items.reduce((sum, i) => sum + i.lineTotal, 0)
    const hasQuoteItems = items.some((i) => !i.product.price)
    const hasUnavailable = items.some((i) => !i.product.inStock)
    return { items, count, total, hasQuoteItems, hasUnavailable, isLoading }
  }, [lines, products, isLoading])
}
