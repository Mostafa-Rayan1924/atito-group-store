import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ShoppingBag, Trash2 } from 'lucide-react'
import { Drawer } from '@/components/ui/Drawer'
import { ProductArt } from '@/components/brand/ProductArt'
import { QuantityStepper } from '@/components/ui/QuantityStepper'
import { Price } from '@/components/ui/Price'
import { Button, ButtonLink } from '@/components/ui/Button'
import { useUiStore } from '@/stores/ui'
import { useCartStore } from '@/stores/cart'
import { useCartDetails } from '@/hooks/useCartDetails'
import { formatPrice } from '@/lib/format'

export function CartDrawer() {
  const open = useUiStore((s) => s.cartOpen)
  const setOpen = useUiStore((s) => s.setCartOpen)
  const { items, count, total, hasQuoteItems, hasUnavailable } = useCartDetails()
  const setQty = useCartStore((s) => s.setQty)
  const remove = useCartStore((s) => s.remove)

  return (
    <Drawer
      open={open}
      onClose={() => setOpen(false)}
      title={
        <span className="flex items-center gap-2">
          سلة المشتريات
          <span className="rounded-full bg-brand/15 px-2 py-0.5 text-xs font-bold text-brand-bright">{count}</span>
        </span>
      }
      footer={
        items.length > 0 ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted">الإجمالي</span>
              <span className="tnum text-lg font-black text-ink">{formatPrice(total)}</span>
            </div>
            {hasQuoteItems && <p className="text-xs text-amber-500">في منتجات سعرها عند التواصل — هيتم تحديده في واتساب.</p>}
            <ButtonLink to="/checkout" onClick={() => setOpen(false)} className="w-full" size="lg">
              إتمام الطلب
            </ButtonLink>
            <Button variant="ghost" className="w-full" onClick={() => setOpen(false)}>
              أكمل التسوق
            </Button>
          </div>
        ) : undefined
      }
    >
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
          <div className="grid h-20 w-20 place-items-center rounded-3xl bg-brand/10 text-brand-bright">
            <ShoppingBag size={30} />
          </div>
          <div>
            <p className="font-black text-ink">السلة فاضية</p>
            <p className="mt-1 text-sm text-muted">ابدأ اختيار أجهزتك من المتجر.</p>
          </div>
          <Link to="/products" onClick={() => setOpen(false)} className="btn-primary h-11 px-6">
            اتفرج على المنتجات
          </Link>
        </div>
      ) : (
        <ul className="space-y-3">
          <AnimatePresence initial={false}>
            {items.map(({ product, qty }) => (
              <motion.li
                key={product.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: 40, height: 0 }}
                className="flex gap-3 rounded-2xl border border-line bg-surface p-2.5"
              >
                <Link
                  to={`/product/${product.slug}`}
                  onClick={() => setOpen(false)}
                  className="h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-elevated"
                >
                  {product.images[0] ? (
                    <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover" />
                  ) : (
                    <ProductArt kind={product.art} animate={false} />
                  )}
                </Link>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      to={`/product/${product.slug}`}
                      onClick={() => setOpen(false)}
                      className="line-clamp-2 text-[13px] font-bold leading-snug text-ink hover:text-brand-bright"
                    >
                      {product.name}
                    </Link>
                    <button
                      onClick={() => remove(product.id)}
                      aria-label="حذف من السلة"
                      className="shrink-0 rounded-full p-1.5 text-muted transition hover:bg-rose-500/10 hover:text-rose-400"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                  <p className="mt-0.5 text-[11px] text-muted">{product.brand}</p>
                  {!product.inStock && <p className="mt-1 text-[11px] font-bold text-rose-400">غير متوفر حاليًا</p>}
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <QuantityStepper value={qty} onChange={(v) => setQty(product.id, v)} size="sm" max={Math.max(1, product.stockQty || 1)} />
                    <Price price={product.price} size="sm" />
                  </div>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
      {hasUnavailable && items.length > 0 && (
        <p className="mt-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-300">
          في منتجات في سلتك مش متوفرة دلوقتي — كلمنا على واتساب ونشوف البديل.
        </p>
      )}
    </Drawer>
  )
}
