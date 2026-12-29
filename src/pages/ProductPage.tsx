import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, Check, MessageCircle, Package, ShieldCheck, ShoppingBag, Truck } from 'lucide-react'
import { useCategories, useProduct, useRelatedProducts, useAlternativeProducts, useSettings } from '@/hooks/queries'
import { productsService } from '@/services'
import { Gallery } from '@/components/product/Gallery'
import { SpecsTable } from '@/components/product/SpecsTable'
import { Price } from '@/components/ui/Price'
import { Badge } from '@/components/ui/Badge'
import { QuantityStepper } from '@/components/ui/QuantityStepper'
import { ProductGrid } from '@/components/product/ProductGrid'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Skeleton } from '@/components/ui/Skeleton'
import { EmptyState } from '@/components/ui/EmptyState'
import { useCartStore } from '@/stores/cart'
import { useUiStore } from '@/stores/ui'
import { useToastStore } from '@/stores/toast'
import { useSeo } from '@/hooks/useSeo'
import { buildProductInquiry, whatsappUrl } from '@/lib/whatsapp'
import { discountPercent, formatPrice } from '@/lib/format'
import { cn } from '@/lib/cn'

export default function ProductPage() {
  const { slug } = useParams()
  const { data: product, isLoading } = useProduct(slug)
  const { data: categories = [] } = useCategories()
  const { data: settings } = useSettings()
  const { data: related = [] } = useRelatedProducts(product)
  const { data: alternatives = [] } = useAlternativeProducts(product)
  const add = useCartStore((s) => s.add)
  const setCartOpen = useUiStore((s) => s.setCartOpen)
  const push = useToastStore((s) => s.push)
  const [qty, setQty] = useState(1)
  const [tab, setTab] = useState<'desc' | 'specs' | 'warranty'>('desc')
  const [added, setAdded] = useState(false)

  const category = useMemo(() => categories.find((c) => c.id === product?.categoryId), [categories, product])

  useEffect(() => {
    if (product?.id) productsService.trackView(product.id)
  }, [product?.id])

  useEffect(() => {
    setQty(1)
    setTab('desc')
  }, [slug])

  useSeo({
    title: product ? `${product.name} | أطيطو جروب` : 'المنتج | أطيطو جروب',
    description: product?.shortDescription,
    type: 'product',
    jsonLd: product
      ? {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          brand: { '@type': 'Brand', name: product.brand },
          sku: product.model,
          description: product.description,
          offers: {
            '@type': 'Offer',
            priceCurrency: 'EGP',
            price: product.price ?? undefined,
            availability: product.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
          },
        }
      : undefined,
  })

  if (isLoading) {
    return (
      <div className="container-px grid gap-8 py-8 lg:grid-cols-2">
        <Skeleton className="aspect-[4/3] w-full" />
        <div className="space-y-3">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container-px py-20">
        <EmptyState
          icon={<Package size={26} />}
          title="المنتج مش موجود"
          text="يمكن المنتج اتشال أو اللينك قديم."
          action={
            <Link to="/products" className="btn-primary h-10 px-5">
              رجوع للمنتجات
            </Link>
          }
        />
      </div>
    )
  }

  const off = discountPercent(product.price, product.compareAtPrice)
  const waHref = settings
    ? product.price
      ? whatsappUrl(
          settings.whatsapp,
          `السلام عليكم ${settings.name}، عايز أطلب:\n${product.name} (${product.brand})\nالكمية: ${qty}\nالسعر: ${formatPrice(product.price)}`,
        )
      : buildProductInquiry(product, settings)
    : '#'

  const handleAdd = () => {
    add(product.id, qty)
    setAdded(true)
    push(`تمت إضافة ${qty} قطعة للسلة`)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <div className="pb-24 lg:pb-8">
      <div className="container-px pt-6">
        <nav className="flex flex-wrap items-center gap-1.5 text-[11.5px] font-semibold text-muted">
          <Link to="/" className="hover:text-brand-bright">الرئيسية</Link>
          <ChevronLeft size={12} />
          <Link to="/products" className="hover:text-brand-bright">المنتجات</Link>
          {category && (
            <>
              <ChevronLeft size={12} />
              <Link to={`/products?category=${category.slug}`} className="hover:text-brand-bright">{category.name}</Link>
            </>
          )}
          <ChevronLeft size={12} />
          <span className="truncate text-ink">{product.name}</span>
        </nav>
      </div>

      <div className="container-px mt-4 grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-10">
        <div>
          <Gallery product={product} />
          <div className="mt-3 grid grid-cols-3 gap-2 text-[11px] font-semibold text-muted">
            <span className="flex items-center gap-1.5 rounded-xl border border-line bg-surface px-2.5 py-2">
              <ShieldCheck size={14} className="text-brand-bright" /> {product.warranty ?? 'ضمان حسب المنتج'}
            </span>
            <span className="flex items-center gap-1.5 rounded-xl border border-line bg-surface px-2.5 py-2">
              <Truck size={14} className="text-brand-bright" /> توصيل للمحافظات
            </span>
            <span className="flex items-center gap-1.5 rounded-xl border border-line bg-surface px-2.5 py-2">
              <Package size={14} className="text-brand-bright" /> {product.inStock ? 'متوفر بالمخزن' : 'غير متوفر'}
            </span>
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="brand">{product.brand}</Badge>
            {product.model && <Badge tone="neutral">موديل {product.model}</Badge>}
            {off > 0 && <Badge tone="red">خصم {off}%</Badge>}
            {product.isFeatured && <Badge tone="cyan">منتج مميز</Badge>}
          </div>

          <h1 className="mt-3 text-balance text-2xl font-black leading-tight text-ink sm:text-[30px]">{product.name}</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted">{product.shortDescription}</p>

          <div className="mt-4 flex flex-wrap items-end gap-3">
            <Price price={product.price} compareAtPrice={product.compareAtPrice} size="lg" />
            <span
              className={cn(
                'mb-1 rounded-full px-2.5 py-1 text-[11px] font-bold',
                product.inStock ? 'bg-emerald-500/15 text-emerald-400' : 'bg-rose-500/15 text-rose-400',
              )}
            >
              {product.inStock ? `متوفر (${product.stockQty} قطعة)` : 'غير متوفر حاليًا'}
            </span>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            {product.inStock && product.price ? (
              <>
                <QuantityStepper value={qty} onChange={setQty} max={Math.max(1, product.stockQty)} />
                <motion.button
                  onClick={handleAdd}
                  whileTap={{ scale: 0.97 }}
                  className={cn('btn-primary h-12 flex-1 min-w-[180px] px-6 text-[14px]', added && '!bg-emerald-500')}
                >
                  {added ? <Check size={17} /> : <ShoppingBag size={17} />}
                  {added ? 'تمت الإضافة للسلة' : 'أضف للسلة'}
                </motion.button>
              </>
            ) : (
              <a href={waHref} target="_blank" rel="noreferrer" className="btn-primary h-12 flex-1 min-w-[200px] px-6 text-[14px]">
                <MessageCircle size={17} /> اطلب السعر على واتساب
              </a>
            )}
            <a href={waHref} target="_blank" rel="noreferrer" className="btn-ghost h-12 px-5 text-[13.5px]">
              <MessageCircle size={16} className="text-emerald-400" /> اسأل عن المنتج
            </a>
          </div>

          {product.price && product.inStock && (
            <button
              onClick={() => {
                add(product.id, qty)
                setCartOpen(true)
              }}
              className="mt-2 text-[12px] font-bold text-brand-bright hover:underline"
            >
              أضف وروح للسلة مباشرة
            </button>
          )}

          <div className="mt-6 rounded-2xl border border-line bg-surface/60 p-4">
            <div className="flex items-center gap-2 text-[12px] font-bold text-ink">
              <MessageCircle size={15} className="text-emerald-400" />
              الطلب بيتم عبر واتساب
            </div>
            <p className="mt-1 text-[11.5px] leading-relaxed text-muted">
              بعد إرسال الطلب، المحل بيكلمك لتأكيد التوفر والسعر النهائي وموعد التسليم. الطلب مش مؤكد غير بعد رد المحل.
            </p>
          </div>

          <div className="mt-4 flex items-center gap-4 text-[11px] text-muted">
            <span>شوهد {product.views} مرة</span>
            <span>·</span>
            <span>{product.sold} عملية بيع</span>
          </div>
        </div>
      </div>

      <div className="container-px mt-10">
        <div className="flex gap-1 rounded-full border border-line bg-surface p-1 sm:w-fit">
          {[
            { key: 'desc', label: 'الوصف' },
            { key: 'specs', label: 'المواصفات' },
            { key: 'warranty', label: 'الضمان' },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key as typeof tab)}
              className={cn(
                'flex-1 rounded-full px-4 py-2 text-[12.5px] font-bold transition sm:flex-none',
                tab === t.key ? 'bg-brand text-white' : 'text-muted hover:text-ink',
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-4 max-w-3xl">
          {tab === 'desc' && <p className="whitespace-pre-line text-[13.5px] leading-loose text-muted">{product.description}</p>}
          {tab === 'specs' && <SpecsTable specs={product.specs} />}
          {tab === 'warranty' && (
            <div className="space-y-2 text-[13.5px] leading-relaxed text-muted">
              <p className="font-bold text-ink">{product.warranty ?? 'الضمان حسب شروط المنتج'}</p>
              <p>الضمان بيغطي عيوب الصناعة، وبيتم الصيانة من خلال المحل أو مركز الخدمة المعتمد.</p>
              <p>احتفظ بفاتورة الشراء — هي الأساس في أي مطالبة ضمان.</p>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="container-px mt-12">
          <SectionHeading eyebrow="من نفس القسم" title="منتجات مشابهة" />
          <ProductGrid products={related} />
        </section>
      )}

      {alternatives.length > 0 && (
        <section className="container-px mt-10">
          <SectionHeading eyebrow="بدائل ممكن تعجبك" title="بدائل في أقسام تانية" />
          <ProductGrid products={alternatives} />
        </section>
      )}

      <div className="fixed inset-x-0 bottom-0 z-[55] border-t border-line bg-elevated/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <Price price={product.price} size="sm" />
            <p className="truncate text-[10.5px] text-muted">{product.inStock ? 'متوفر' : 'غير متوفر'}</p>
          </div>
          {product.inStock && product.price ? (
            <button onClick={handleAdd} className={cn('btn-primary h-11 px-5 text-[13px]', added && '!bg-emerald-500')}>
              {added ? <Check size={16} /> : <ShoppingBag size={16} />} {added ? 'تمت الإضافة' : 'أضف للسلة'}
            </button>
          ) : (
            <a href={waHref} target="_blank" rel="noreferrer" className="btn-primary h-11 px-5 text-[13px]">
              <MessageCircle size={16} /> اطلب السعر
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
