import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Check, ShoppingBag, Zap } from 'lucide-react'
import type { Product } from '@/types'
import { ProductArt } from '@/components/brand/ProductArt'
import { Price } from '@/components/ui/Price'
import { useCartStore } from '@/stores/cart'
import { useUiStore } from '@/stores/ui'
import { useToastStore } from '@/stores/toast'
import { discountPercent } from '@/lib/format'
import { cn } from '@/lib/cn'

export function ProductCard({ product, className }: { product: Product; className?: string }) {
  const add = useCartStore((s) => s.add)
  const setCartOpen = useUiStore((s) => s.setCartOpen)
  const push = useToastStore((s) => s.push)
  const [added, setAdded] = useState(false)
  const reduce = useReducedMotion()
  const off = discountPercent(product.price, product.compareAtPrice)

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!product.inStock) return
    add(product.id)
    setAdded(true)
    push('تمت الإضافة للسلة')
    setTimeout(() => setAdded(false), 1600)
  }

  return (
    <motion.article
      whileHover={reduce ? undefined : { y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-elevated transition-[box-shadow,border-color] duration-300 hover:border-brand/60 hover:shadow-[0_24px_60px_-30px_var(--glow)]',
        className,
      )}
    >
      <Link to={`/product/${product.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-canvas">
        {product.images[0] ? (
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
          />
        ) : (
          <div className="h-full w-full transition-transform duration-700 group-hover:scale-[1.06]">
            <ProductArt kind={product.art} animate={false} />
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-2.5">
          <div className="flex flex-col items-start gap-1.5">
            {off > 0 && (
              <span className="rounded-full bg-rose-500 px-2 py-1 text-[10px] font-black text-white shadow-lg">خصم {off}%</span>
            )}
            {product.isFeatured && (
              <span className="rounded-full bg-brand-bright px-2 py-1 text-[10px] font-black text-[#04121f] shadow-lg">مميز</span>
            )}
          </div>
          <span
            className={cn(
              'rounded-full px-2 py-1 text-[10px] font-bold backdrop-blur',
              product.inStock ? 'bg-emerald-500/15 text-emerald-400' : 'bg-rose-500/15 text-rose-400',
            )}
          >
            {product.inStock ? 'متوفر' : 'غير متوفر'}
          </span>
        </div>

        {!product.inStock && <div className="absolute inset-0 bg-canvas/45" />}
      </Link>

      <div className="flex flex-1 flex-col p-3.5">
        <div className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-wider text-muted">
          <span>{product.brand}</span>
          {product.model && (
            <>
              <span className="opacity-40">·</span>
              <span className="font-latin normal-case tracking-normal">{product.model}</span>
            </>
          )}
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="mt-1 line-clamp-2 min-h-[2.6rem] text-[13.5px] font-bold leading-snug text-ink transition group-hover:text-brand-bright"
        >
          {product.name}
        </Link>

        <div className="mt-2 flex-1" />

        <div className="mt-2 flex items-end justify-between gap-2">
          <Price price={product.price} compareAtPrice={product.compareAtPrice} size="sm" />
          {product.price ? (
            <button
              onClick={handleAdd}
              disabled={!product.inStock}
              aria-label="أضف للسلة"
              className={cn(
                'grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300',
                added
                  ? 'border-emerald-500 bg-emerald-500 text-white'
                  : 'border-line bg-surface text-ink hover:border-brand hover:bg-brand hover:text-white',
                !product.inStock && 'cursor-not-allowed opacity-40',
              )}
            >
              {added ? <Check size={15} /> : <ShoppingBag size={15} />}
            </button>
          ) : (
            <Link
              to={`/product/${product.slug}`}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-brand/40 bg-brand/10 text-brand-bright transition hover:bg-brand hover:text-white"
              aria-label="اطلب السعر"
            >
              <Zap size={15} />
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  )
}
