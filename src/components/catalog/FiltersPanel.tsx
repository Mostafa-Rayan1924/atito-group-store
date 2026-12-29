import { useState } from 'react'
import { RotateCcw, SlidersHorizontal } from 'lucide-react'
import { useBrands, useCategories } from '@/hooks/queries'
import { cn } from '@/lib/cn'

export interface FilterValues {
  category: string
  brand: string
  inStock: boolean
  onlyOffers: boolean
  minPrice: string
  maxPrice: string
}

export function FiltersPanel({
  value,
  onChange,
  onReset,
  resultCount,
}: {
  value: FilterValues
  onChange: (patch: Partial<FilterValues>) => void
  onReset: () => void
  resultCount: number
}) {
  const { data: categories = [] } = useCategories()
  const { data: brands = [] } = useBrands()
  const [openPrice, setOpenPrice] = useState(Boolean(value.minPrice || value.maxPrice))

  const activeCount =
    (value.category ? 1 : 0) +
    (value.brand ? 1 : 0) +
    (value.inStock ? 1 : 0) +
    (value.onlyOffers ? 1 : 0) +
    (value.minPrice || value.maxPrice ? 1 : 0)

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-2 text-sm font-black text-ink">
          <SlidersHorizontal size={15} className="text-brand-bright" /> فلترة
          {activeCount > 0 && (
            <span className="rounded-full bg-brand/15 px-2 py-0.5 text-[10px] font-bold text-brand-bright">{activeCount}</span>
          )}
        </p>
        <button onClick={onReset} className="flex items-center gap-1 text-[11.5px] font-bold text-muted transition hover:text-rose-400">
          <RotateCcw size={12} /> مسح
        </button>
      </div>

      <div>
        <p className="label">القسم</p>
        <div className="space-y-1">
          <button
            onClick={() => onChange({ category: '' })}
            className={cn(
              'flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-[12.5px] font-semibold transition',
              !value.category ? 'bg-brand/10 text-brand-bright' : 'text-muted hover:bg-surface hover:text-ink',
            )}
          >
            كل الأقسام
            <span className="text-[10px]">{resultCount}</span>
          </button>
          {categories
            .filter((c) => c.visible)
            .map((c) => (
              <button
                key={c.id}
                onClick={() => onChange({ category: c.slug })}
                className={cn(
                  'flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-right text-[12.5px] font-semibold transition',
                  value.category === c.slug ? 'bg-brand/10 text-brand-bright' : 'text-muted hover:bg-surface hover:text-ink',
                )}
              >
                {c.name}
              </button>
            ))}
        </div>
      </div>

      <div>
        <p className="label">الماركة</p>
        <select className="field" value={value.brand} onChange={(e) => onChange({ brand: e.target.value })}>
          <option value="">كل الماركات</option>
          {brands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label className="flex cursor-pointer items-center justify-between rounded-xl border border-line bg-surface px-3 py-2.5">
          <span className="text-[12.5px] font-semibold text-ink">المتوفر فقط</span>
          <input
            type="checkbox"
            checked={value.inStock}
            onChange={(e) => onChange({ inStock: e.target.checked })}
            className="h-4 w-4 accent-[var(--brand)]"
          />
        </label>
        <label className="flex cursor-pointer items-center justify-between rounded-xl border border-line bg-surface px-3 py-2.5">
          <span className="text-[12.5px] font-semibold text-ink">بالعروض فقط</span>
          <input
            type="checkbox"
            checked={value.onlyOffers}
            onChange={(e) => onChange({ onlyOffers: e.target.checked })}
            className="h-4 w-4 accent-[var(--brand)]"
          />
        </label>
      </div>

      <div>
        <button onClick={() => setOpenPrice((v) => !v)} className="label flex w-full items-center justify-between">
          <span>نطاق السعر (ج.م)</span>
          <span className="text-[10px] text-brand-bright">{openPrice ? 'إخفاء' : 'تحديد'}</span>
        </button>
        {openPrice && (
          <div className="flex items-center gap-2">
            <input
              inputMode="numeric"
              placeholder="من"
              value={value.minPrice}
              onChange={(e) => onChange({ minPrice: e.target.value.replace(/\D/g, '') })}
              className="field tnum"
            />
            <span className="text-muted">—</span>
            <input
              inputMode="numeric"
              placeholder="لـ"
              value={value.maxPrice}
              onChange={(e) => onChange({ maxPrice: e.target.value.replace(/\D/g, '') })}
              className="field tnum"
            />
          </div>
        )}
      </div>
    </div>
  )
}
