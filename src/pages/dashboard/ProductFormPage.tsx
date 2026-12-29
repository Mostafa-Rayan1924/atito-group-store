import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowRight, ImagePlus, Loader2, Plus, Save, Trash2, X } from 'lucide-react'
import { useCategories, useProductById, useProducts, useSaveProduct } from '@/hooks/queries'
import { PageHead } from '@/components/dashboard/Shell'
import { ProductArt } from '@/components/brand/ProductArt'
import { ProductCard } from '@/components/product/ProductCard'
import { Button } from '@/components/ui/Button'
import { useToastStore } from '@/stores/toast'
import { slugify } from '@/lib/format'
import { fileToCompressedDataUrl } from '@/lib/image'
import type { ArtKind, Product, ProductSpec } from '@/types'

const ART_OPTIONS: { value: ArtKind; label: string }[] = [
  { value: 'tv', label: 'شاشة / تليفزيون' },
  { value: 'fridge', label: 'ثلاجة / فريزر' },
  { value: 'washer', label: 'غسالة' },
  { value: 'ac', label: 'تكييف' },
  { value: 'kitchen', label: 'جهاز مطبخ' },
  { value: 'tool', label: 'أداة كهربائية' },
  { value: 'machine', label: 'ماكينة / معدة' },
  { value: 'scooter', label: 'سكوتر كهربائي' },
  { value: 'motorcycle', label: 'موتوسيكل' },
  { value: 'misc', label: 'متنوع' },
]

interface Draft {
  name: string
  brand: string
  model: string
  categoryId: string
  art: ArtKind
  price: string
  compareAtPrice: string
  shortDescription: string
  description: string
  warranty: string
  inStock: boolean
  stockQty: string
  isFeatured: boolean
  isBestSeller: boolean
  order: string
  images: string[]
  videoUrl: string
  specs: ProductSpec[]
}

const emptyDraft = (categoryId: string): Draft => ({
  name: '',
  brand: '',
  model: '',
  categoryId,
  art: 'misc',
  price: '',
  compareAtPrice: '',
  shortDescription: '',
  description: '',
  warranty: '',
  inStock: true,
  stockQty: '1',
  isFeatured: false,
  isBestSeller: false,
  order: '1',
  images: [],
  videoUrl: '',
  specs: [{ id: 'sp-new-1', label: '', value: '' }],
})

export default function ProductFormPage() {
  const { id } = useParams()
  const isNew = !id || id === 'new'
  const { data: categories = [] } = useCategories()
  const { data: existing, isLoading } = useProductById(isNew ? undefined : id)
  const { data: products = [] } = useProducts()
  const save = useSaveProduct()
  const navigate = useNavigate()
  const push = useToastStore((s) => s.push)

  const [draft, setDraft] = useState<Draft>(() => emptyDraft(categories[0]?.id ?? 'cat-tv'))
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    if (existing) {
      setDraft({
        name: existing.name,
        brand: existing.brand,
        model: existing.model ?? '',
        categoryId: existing.categoryId,
        art: existing.art,
        price: existing.price ? String(existing.price) : '',
        compareAtPrice: existing.compareAtPrice ? String(existing.compareAtPrice) : '',
        shortDescription: existing.shortDescription,
        description: existing.description,
        warranty: existing.warranty ?? '',
        inStock: existing.inStock,
        stockQty: String(existing.stockQty),
        isFeatured: existing.isFeatured,
        isBestSeller: existing.isBestSeller,
        order: String(existing.order),
        images: existing.images,
        videoUrl: existing.videoUrl ?? '',
        specs: existing.specs.length ? existing.specs : [{ id: 'sp-new-1', label: '', value: '' }],
      })
    }
  }, [existing])

  useEffect(() => {
    if (isNew && categories.length && !draft.categoryId) setDraft((d) => ({ ...d, categoryId: categories[0].id }))
  }, [categories, isNew, draft.categoryId])

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => setDraft((d) => ({ ...d, [key]: value }))

  const previewProduct = useMemo<Product>(
    () => ({
      id: id ?? 'preview',
      slug: 'preview',
      name: draft.name || 'اسم المنتج',
      brand: draft.brand || 'الماركة',
      model: draft.model,
      categoryId: draft.categoryId,
      price: draft.price ? Number(draft.price) : null,
      compareAtPrice: draft.compareAtPrice ? Number(draft.compareAtPrice) : null,
      images: draft.images,
      art: draft.art,
      videoUrl: draft.videoUrl,
      shortDescription: draft.shortDescription,
      description: draft.description,
      specs: draft.specs,
      warranty: draft.warranty,
      inStock: draft.inStock,
      stockQty: Number(draft.stockQty) || 0,
      isFeatured: draft.isFeatured,
      isBestSeller: draft.isBestSeller,
      order: Number(draft.order) || 1,
      createdAt: new Date().toISOString(),
      views: existing?.views ?? 0,
      sold: existing?.sold ?? 0,
    }),
    [draft, id, existing],
  )

  const addImages = async (files: FileList | null) => {
    if (!files?.length) return
    setUploading(true)
    const list: string[] = []
    for (const file of Array.from(files).slice(0, 4)) {
      list.push(await fileToCompressedDataUrl(file))
    }
    setDraft((d) => ({ ...d, images: [...d.images, ...list].slice(0, 5) }))
    setUploading(false)
    push('تم رفع الصور')
  }

  const validate = () => {
    const next: Record<string, string> = {}
    if (draft.name.trim().length < 3) next.name = 'اكتب اسم المنتج (3 حروف على الأقل)'
    if (!draft.brand.trim()) next.brand = 'اكتب الماركة'
    if (!draft.categoryId) next.categoryId = 'اختار القسم'
    if (draft.description.trim().length < 10) next.description = 'اكتب وصف تفصيلي (10 حروف على الأقل)'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const submit = async () => {
    if (!validate()) return
    // Keep the existing URL when editing: only a new product gets a fresh slug.
    const baseSlug = !isNew && existing?.slug ? existing.slug : slugify(draft.name)
    const duplicate = !(!isNew && existing?.slug) && products.some((p) => p.slug === baseSlug && p.id !== id)
    const slug = duplicate ? `${baseSlug}-${Math.random().toString(36).slice(2, 5)}` : baseSlug

    const payload = {
      name: draft.name.trim(),
      slug,
      brand: draft.brand.trim(),
      model: draft.model.trim(),
      categoryId: draft.categoryId,
      price: draft.price ? Number(draft.price) : null,
      compareAtPrice: draft.compareAtPrice ? Number(draft.compareAtPrice) : null,
      images: draft.images,
      art: draft.art,
      videoUrl: draft.videoUrl.trim(),
      shortDescription: draft.shortDescription.trim() || draft.description.trim().slice(0, 90),
      description: draft.description.trim(),
      specs: draft.specs.filter((s) => s.label.trim() && s.value.trim()),
      warranty: draft.warranty.trim(),
      inStock: draft.inStock,
      stockQty: Number(draft.stockQty) || 0,
      isFeatured: draft.isFeatured,
      isBestSeller: draft.isBestSeller,
      order: Number(draft.order) || 1,
      tags: [],
    }

    await save.mutateAsync({ id: isNew ? undefined : id, data: payload })
    push(isNew ? 'تم إضافة المنتج' : 'تم تحديث المنتج')
    navigate('/dashboard/products')
  }

  if (!isNew && isLoading) {
    return <div className="py-16 text-center text-sm text-muted">بنجهز بيانات المنتج…</div>
  }

  return (
    <div>
      <PageHead
        title={isNew ? 'منتج جديد' : 'تعديل منتج'}
        desc="كل تغيير هنا بيظهر على المتجر فورًا بعد الحفظ"
        action={
          <Link to="/dashboard/products" className="btn-ghost h-10 px-4 text-[12.5px]">
            <ArrowRight size={15} /> رجوع
          </Link>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <section className="rounded-2xl border border-line bg-elevated p-4 sm:p-5">
            <h2 className="mb-4 text-[13px] font-black text-ink">البيانات الأساسية</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="label">اسم المنتج</label>
                <input className="field" value={draft.name} onChange={(e) => set('name', e.target.value)} placeholder="مثال: غسالة إل جي 9 كيلو أوتوماتيك" />
                {errors.name && <p className="mt-1 text-[11px] text-rose-400">{errors.name}</p>}
              </div>
              <div>
                <label className="label">الماركة</label>
                <input className="field" value={draft.brand} onChange={(e) => set('brand', e.target.value)} placeholder="Samsung" />
                {errors.brand && <p className="mt-1 text-[11px] text-rose-400">{errors.brand}</p>}
              </div>
              <div>
                <label className="label">الموديل (اختياري)</label>
                <input className="field" value={draft.model} onChange={(e) => set('model', e.target.value)} dir="ltr" placeholder="WW80T4020CX" />
              </div>
              <div>
                <label className="label">القسم</label>
                <select className="field" value={draft.categoryId} onChange={(e) => set('categoryId', e.target.value)}>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
                {errors.categoryId && <p className="mt-1 text-[11px] text-rose-400">{errors.categoryId}</p>}
              </div>
              <div>
                <label className="label">شكل المنتج الافتراضي</label>
                <select className="field" value={draft.art} onChange={(e) => set('art', e.target.value as ArtKind)}>
                  {ART_OPTIONS.map((a) => (
                    <option key={a.value} value={a.value}>{a.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-elevated p-4 sm:p-5">
            <h2 className="mb-1 text-[13px] font-black text-ink">السعر</h2>
            <p className="mb-4 text-[11px] text-muted">السعر اختياري — لو سيبته فاضي هيظهر «السعر عند التواصل» مع زر واتساب.</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="label">السعر الحالي (ج.م)</label>
                <input className="field tnum" inputMode="numeric" value={draft.price} onChange={(e) => set('price', e.target.value.replace(/[^\d.]/g, ''))} placeholder="اتركه فاضي لو مش عايز تعرض سعر" />
              </div>
              <div>
                <label className="label">السعر قبل الخصم (اختياري)</label>
                <input className="field tnum" inputMode="numeric" value={draft.compareAtPrice} onChange={(e) => set('compareAtPrice', e.target.value.replace(/[^\d.]/g, ''))} placeholder="مثال: 25900" />
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-elevated p-4 sm:p-5">
            <h2 className="mb-4 text-[13px] font-black text-ink">الوصف</h2>
            <div className="space-y-3">
              <div>
                <label className="label">وصف مختصر (يظهر في الكارت)</label>
                <input className="field" value={draft.shortDescription} onChange={(e) => set('shortDescription', e.target.value)} placeholder="سطر واحد يوضح أهم ميزة" />
              </div>
              <div>
                <label className="label">الوصف التفصيلي</label>
                <textarea rows={5} className="field resize-y" value={draft.description} onChange={(e) => set('description', e.target.value)} placeholder="اكتب تفاصيل المنتج ومميزاته…" />
                {errors.description && <p className="mt-1 text-[11px] text-rose-400">{errors.description}</p>}
              </div>
              <div>
                <label className="label">معلومات الضمان</label>
                <input className="field" value={draft.warranty} onChange={(e) => set('warranty', e.target.value)} placeholder="ضمان سنتان من الوكيل" />
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-elevated p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-[13px] font-black text-ink">المواصفات الفنية (ديناميكية)</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => set('specs', [...draft.specs, { id: `sp-${Date.now()}`, label: '', value: '' }])}
              >
                <Plus size={14} /> إضافة مواصفة
              </Button>
            </div>
            <p className="mb-3 text-[11px] text-muted">كل منتج له مواصفاته — ضيف اللي يناسبه (مقاس، قدرة، سعة، سرعة…).</p>
            <div className="space-y-2">
              {draft.specs.map((spec, idx) => (
                <div key={spec.id} className="flex gap-2">
                  <input
                    className="field flex-1"
                    placeholder="اسم المواصفة"
                    value={spec.label}
                    onChange={(e) => {
                      const next = [...draft.specs]
                      next[idx] = { ...spec, label: e.target.value }
                      set('specs', next)
                    }}
                  />
                  <input
                    className="field flex-1"
                    placeholder="القيمة"
                    value={spec.value}
                    onChange={(e) => {
                      const next = [...draft.specs]
                      next[idx] = { ...spec, value: e.target.value }
                      set('specs', next)
                    }}
                  />
                  <button
                    onClick={() => set('specs', draft.specs.filter((s) => s.id !== spec.id))}
                    className="rounded-lg border border-line px-2 text-muted transition hover:border-rose-500/50 hover:text-rose-400"
                    aria-label="حذف المواصفة"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-elevated p-4 sm:p-5">
            <h2 className="mb-3 text-[13px] font-black text-ink">الصور والفيديو</h2>
            <div className="flex flex-wrap gap-2">
              {draft.images.map((src, i) => (
                <div key={i} className="relative h-20 w-24 overflow-hidden rounded-xl border border-line">
                  <img src={src} alt="" className="h-full w-full object-cover" />
                  <button
                    onClick={() => set('images', draft.images.filter((_, idx) => idx !== i))}
                    className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-black/70 text-white"
                    aria-label="حذف الصورة"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
              <label className="flex h-20 w-24 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-line text-muted transition hover:border-brand hover:text-brand-bright">
                {uploading ? <Loader2 size={18} className="animate-spin" /> : <ImagePlus size={18} />}
                <span className="text-[10px] font-bold">رفع صورة</span>
                <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => addImages(e.target.files)} />
              </label>
            </div>
            <p className="mt-2 text-[10.5px] text-muted">لو مفيش صورة مرفوعة، الموقع هيعرض رسم توضيحي للمنتج حسب نوعه.</p>
            <div className="mt-3">
              <label className="label">لينك فيديو المنتج (اختياري)</label>
              <input className="field" dir="ltr" value={draft.videoUrl} onChange={(e) => set('videoUrl', e.target.value)} placeholder="https://youtube.com/…" />
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-elevated p-4 sm:p-5">
            <h2 className="mb-3 text-[13px] font-black text-ink">المخزون والترتيب</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="label">الكمية المتاحة</label>
                <input className="field tnum" inputMode="numeric" value={draft.stockQty} onChange={(e) => set('stockQty', e.target.value.replace(/\D/g, ''))} />
              </div>
              <div>
                <label className="label">ترتيب الظهور</label>
                <input className="field tnum" inputMode="numeric" value={draft.order} onChange={(e) => set('order', e.target.value.replace(/\D/g, ''))} />
              </div>
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {[
                { key: 'inStock' as const, label: 'متوفر في المخزن' },
                { key: 'isFeatured' as const, label: 'منتج مميز' },
                { key: 'isBestSeller' as const, label: 'الأكثر طلبًا' },
              ].map((t) => (
                <label key={t.key} className="flex cursor-pointer items-center justify-between rounded-xl border border-line bg-surface px-3 py-2.5">
                  <span className="text-[12px] font-semibold text-ink">{t.label}</span>
                  <input type="checkbox" checked={draft[t.key]} onChange={(e) => set(t.key, e.target.checked)} className="h-4 w-4 accent-[var(--brand)]" />
                </label>
              ))}
            </div>
          </section>

          <div className="sticky bottom-0 flex gap-2 rounded-2xl border border-line bg-elevated/95 p-3 backdrop-blur">
            <Button onClick={submit} disabled={save.isPending} size="lg" className="flex-1">
              {save.isPending ? <Loader2 size={17} className="animate-spin" /> : <Save size={17} />}
              {isNew ? 'إضافة المنتج' : 'حفظ التعديلات'}
            </Button>
            <Button variant="ghost" onClick={() => navigate('/dashboard/products')}>
              إلغاء
            </Button>
          </div>
        </div>

        <aside className="xl:sticky xl:top-20 xl:self-start">
          <p className="mb-2 text-[11px] font-black uppercase tracking-wider text-muted">معاينة مباشرة</p>
          <ProductCard product={previewProduct} />
          <div className="mt-3 rounded-2xl border border-line bg-elevated p-3">
            <p className="text-[11px] font-bold text-ink">كيف يظهر السعر؟</p>
            <p className="mt-1 text-[11px] text-muted">
              {draft.price ? `السعر: ${draft.price} ج.م` : '«السعر عند التواصل» + زر واتساب'}
            </p>
            <div className="mt-2 overflow-hidden rounded-xl bg-canvas">
              <ProductArt kind={draft.art} animate={false} />
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
