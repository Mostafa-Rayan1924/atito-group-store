import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PackageSearch, SlidersHorizontal, X } from 'lucide-react'
import { useProducts } from '@/hooks/queries'
import { ProductGrid } from '@/components/product/ProductGrid'
import { FiltersPanel, type FilterValues } from '@/components/catalog/FiltersPanel'
import { Drawer } from '@/components/ui/Drawer'
import { EmptyState } from '@/components/ui/EmptyState'
import { SORT_OPTIONS } from '@/lib/constants'
import { useSeo } from '@/hooks/useSeo'
import type { ProductFilters } from '@/types'

export default function CatalogPage() {
  const [params, setParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)

  const values: FilterValues = {
    category: params.get('category') ?? '',
    brand: params.get('brand') ?? '',
    inStock: params.get('stock') === '1',
    onlyOffers: params.get('offers') === '1',
    minPrice: params.get('min') ?? '',
    maxPrice: params.get('max') ?? '',
  }
  const q = params.get('q') ?? ''
  const sort = (params.get('sort') as ProductFilters['sort']) ?? 'featured'

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([k, v]) => {
      if (!v) next.delete(k)
      else next.set(k, v)
    })
    setParams(next, { replace: true })
  }

  const filters: ProductFilters = useMemo(
    () => ({
      q,
      categoryId: values.category || undefined,
      brand: values.brand || undefined,
      inStock: values.inStock || undefined,
      onlyOffers: values.onlyOffers || undefined,
      minPrice: values.minPrice ? Number(values.minPrice) : undefined,
      maxPrice: values.maxPrice ? Number(values.maxPrice) : undefined,
      sort,
    }),
    [q, values.category, values.brand, values.inStock, values.onlyOffers, values.minPrice, values.maxPrice, sort],
  )

  const { data: products = [], isLoading } = useProducts(filters)

  useSeo({
    title: 'كل المنتجات | عطيطو جروب',
    description: 'اتفرج على كل منتجات عطيطو جروب: شاشات، ثلاجات، غسالات، تكييفات، أدوات كهربائية وسكوترات كهربائية.',
  })

  const activeChips = [
    q && { key: 'q', label: `بحث: ${q}` },
    values.category && { key: 'category', label: 'قسم محدد' },
    values.brand && { key: 'brand', label: values.brand },
    values.inStock && { key: 'stock', label: 'المتوفر فقط' },
    values.onlyOffers && { key: 'offers', label: 'بالعروض' },
    (values.minPrice || values.maxPrice) && { key: 'price', label: 'نطاق سعر' },
  ].filter(Boolean) as { key: string; label: string }[]

  const clearChip = (key: string) => {
    if (key === 'price') update({ min: null, max: null })
    else if (key === 'stock') update({ stock: null })
    else if (key === 'offers') update({ offers: null })
    else update({ [key]: null })
  }

  return (
    <div className="container-px py-8">
      <div className="mb-6">
        <p className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-bright">المتجر</p>
        <h1 className="mt-1 text-2xl font-black text-ink sm:text-3xl">كل المنتجات</h1>
        <p className="mt-1.5 text-sm text-muted">
          {isLoading ? 'بنجهز المنتجات…' : `${products.length} منتج متاح للتصفح`}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[250px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-28 rounded-2xl border border-line bg-elevated p-4">
            <FiltersPanel
              value={values}
              resultCount={products.length}
              onChange={(patch) => {
                const map: Record<string, string | null> = {}
                if ('category' in patch) map.category = patch.category || null
                if ('brand' in patch) map.brand = patch.brand || null
                if ('inStock' in patch) map.stock = patch.inStock ? '1' : null
                if ('onlyOffers' in patch) map.offers = patch.onlyOffers ? '1' : null
                if ('minPrice' in patch) map.min = patch.minPrice || null
                if ('maxPrice' in patch) map.max = patch.maxPrice || null
                update(map)
              }}
              onReset={() => setParams(new URLSearchParams(), { replace: true })}
            />
          </div>
        </aside>

        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {activeChips.map((chip) => (
                <button key={chip.key} onClick={() => clearChip(chip.key)} className="chip chip-active">
                  {chip.label}
                  <X size={12} />
                </button>
              ))}
              {activeChips.length === 0 && <span className="text-xs text-muted">كل المنتجات</span>}
            </div>

            <div className="flex items-center gap-2">
              <button onClick={() => setFiltersOpen(true)} className="btn-ghost h-9 px-3 text-[12.5px] lg:hidden">
                <SlidersHorizontal size={14} /> فلترة
              </button>
              <select
                value={sort}
                onChange={(e) => update({ sort: e.target.value })}
                className="field h-9 w-auto py-0 text-[12.5px]"
                aria-label="ترتيب المنتجات"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {!isLoading && products.length === 0 ? (
            <EmptyState
              icon={<PackageSearch size={26} />}
              title="مفيش منتجات مطابقة"
              text="جرّب تغيّر الفلاتر أو تبحث بكلمة تانية."
              action={
                <button onClick={() => setParams(new URLSearchParams(), { replace: true })} className="btn-primary h-10 px-5">
                  مسح الفلاتر
                </button>
              }
            />
          ) : (
            <ProductGrid products={products} loading={isLoading} skeletonCount={8} className="lg:grid-cols-3 xl:grid-cols-4" />
          )}
        </div>
      </div>

      <Drawer open={filtersOpen} onClose={() => setFiltersOpen(false)} title="فلترة المنتجات" width="max-w-sm">
        <FiltersPanel
          value={values}
          resultCount={products.length}
          onChange={(patch) => {
            const map: Record<string, string | null> = {}
            if ('category' in patch) map.category = patch.category || null
            if ('brand' in patch) map.brand = patch.brand || null
            if ('inStock' in patch) map.stock = patch.inStock ? '1' : null
            if ('onlyOffers' in patch) map.offers = patch.onlyOffers ? '1' : null
            if ('minPrice' in patch) map.min = patch.minPrice || null
            if ('maxPrice' in patch) map.max = patch.maxPrice || null
            update(map)
          }}
          onReset={() => setParams(new URLSearchParams(), { replace: true })}
        />
        <button onClick={() => setFiltersOpen(false)} className="btn-primary mt-5 h-11 w-full">
          عرض {products.length} منتج
        </button>
      </Drawer>
    </div>
  )
}
