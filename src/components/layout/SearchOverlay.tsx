import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { useProducts } from '@/hooks/queries'
import { useUiStore } from '@/stores/ui'
import { ProductArt } from '@/components/brand/ProductArt'
import { formatPrice } from '@/lib/format'

const SUGGESTIONS = ['شاشة', 'غسالة', 'تكييف', 'سكوتر', 'دريل', 'ثلاجة']

export function SearchOverlay() {
  const open = useUiStore((s) => s.searchOpen)
  const setOpen = useUiStore((s) => s.setSearchOpen)
  const [term, setTerm] = useState('')
  const { data: products = [] } = useProducts()

  useEffect(() => {
    if (!open) setTerm('')
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, setOpen])

  const results = useMemo(() => {
    const q = term.trim().toLowerCase()
    if (!q) return []
    return products
      .filter((p) => [p.name, p.brand, p.model ?? ''].join(' ').toLowerCase().includes(q))
      .slice(0, 6)
  }, [term, products])

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[85]" role="dialog" aria-modal="true">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/65 backdrop-blur-md"
            onClick={() => setOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="container-px relative z-10 mx-auto mt-4 max-w-3xl"
          >
            <div className="overflow-hidden rounded-3xl border border-line bg-elevated shadow-2xl">
              <div className="flex items-center gap-3 border-b border-line px-4 py-3">
                <Search size={18} className="text-brand-bright" />
                <input
                  autoFocus
                  value={term}
                  onChange={(e) => setTerm(e.target.value)}
                  placeholder="ابحث بالاسم أو الماركة أو الموديل…"
                  className="h-10 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-muted"
                />
                <button onClick={() => setOpen(false)} aria-label="إغلاق البحث" className="rounded-full border border-line p-2 text-muted hover:text-ink">
                  <X size={15} />
                </button>
              </div>

              <div className="max-h-[65vh] overflow-y-auto p-3">
                {!term && (
                  <div className="p-2">
                    <p className="mb-2 text-xs font-bold text-muted">بحث سريع</p>
                    <div className="flex flex-wrap gap-2">
                      {SUGGESTIONS.map((s) => (
                        <button key={s} onClick={() => setTerm(s)} className="chip">
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {term && results.length === 0 && (
                  <p className="px-2 py-8 text-center text-sm text-muted">مفيش نتائج مطابقة. جرّب كلمة تانية.</p>
                )}

                <ul className="space-y-1">
                  {results.map((p) => (
                    <li key={p.id}>
                      <Link
                        to={`/product/${p.slug}`}
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-3 rounded-2xl p-2 transition hover:bg-surface"
                      >
                        <span className="h-14 w-16 shrink-0 overflow-hidden rounded-xl bg-canvas">
                          {p.images[0] ? (
                            <img src={p.images[0]} alt="" className="h-full w-full object-cover" />
                          ) : (
                            <ProductArt kind={p.art} animate={false} />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-bold text-ink">{p.name}</span>
                          <span className="block text-xs text-muted">{p.brand}</span>
                        </span>
                        <span className="tnum text-xs font-bold text-brand-bright">{formatPrice(p.price)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>

                {term && (
                  <Link
                    to={`/products?q=${encodeURIComponent(term)}`}
                    onClick={() => setOpen(false)}
                    className="mt-2 block rounded-2xl bg-brand/10 px-4 py-3 text-center text-sm font-bold text-brand-bright"
                  >
                    شوف كل النتائج في المتجر
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
