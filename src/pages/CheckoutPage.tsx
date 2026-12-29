import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm, type Resolver } from 'react-hook-form'
import { z } from 'zod'
import { Check, Copy, MessageCircle, PackageCheck, ShoppingBag, Store, Truck } from 'lucide-react'
import { useCartDetails } from '@/hooks/useCartDetails'
import { useCartStore } from '@/stores/cart'
import { useCreateOrder, useSettings } from '@/hooks/queries'
import { useSeo } from '@/hooks/useSeo'
import { ProductArt } from '@/components/brand/ProductArt'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { GOVERNORATES } from '@/lib/constants'
import { formatPrice } from '@/lib/format'
import { buildOrderMessage, whatsappUrl } from '@/lib/whatsapp'
import { cn } from '@/lib/cn'
import type { Order } from '@/types'

const schema = z
  .object({
    name: z.string().min(3, 'اكتب الاسم بالكامل'),
    phone: z.string().regex(/^01[0125]\d{8}$/, 'رقم موبايل مصري غير صحيح (11 رقم)'),
    fulfillment: z.enum(['delivery', 'pickup']),
    governorate: z.string(),
    area: z.string(),
    address: z.string(),
    notes: z.string(),
  })
  .superRefine((data, ctx) => {
    if (data.fulfillment === 'delivery') {
      if (!data.governorate) ctx.addIssue({ code: 'custom', path: ['governorate'], message: 'اختار المحافظة' })
      if (data.area.trim().length < 2) ctx.addIssue({ code: 'custom', path: ['area'], message: 'اكتب المنطقة أو الحي' })
      if (data.address.trim().length < 6) ctx.addIssue({ code: 'custom', path: ['address'], message: 'اكتب العنوان بالتفصيل' })
    }
  })

type FormValues = z.infer<typeof schema>

const schemaResolver: Resolver<FormValues> = async (values) => {
  const parsed = schema.safeParse(values)
  if (parsed.success) return { values: parsed.data, errors: {} }
  const errors: Record<string, { type: string; message: string }> = {}
  for (const issue of parsed.error.issues) {
    const key = issue.path.join('.') || 'root'
    if (!errors[key]) errors[key] = { type: issue.code, message: issue.message }
  }
  return { values: {}, errors: errors as never }
}


export default function CheckoutPage() {
  const { items, total, hasQuoteItems, count } = useCartDetails()
  const notes = useCartStore((s) => s.notes)
  const setNotes = useCartStore((s) => s.setNotes)
  const clear = useCartStore((s) => s.clear)
  const { data: settings } = useSettings()
  const createOrder = useCreateOrder()
  const navigate = useNavigate()
  const [result, setResult] = useState<{ order: Order; message: string; waUrl: string } | null>(null)
  const [copied, setCopied] = useState(false)

  useSeo({ title: 'إتمام الطلب | أطيطو جروب', description: 'راجع طلبك وابعته على واتساب في خطوة واحدة.' })

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: schemaResolver,
    defaultValues: { fulfillment: 'delivery', governorate: '', area: '', address: '', notes: '', name: '', phone: '' },
  })

  const fulfillment = watch('fulfillment')

  const onSubmit = async (values: FormValues) => {
    if (!settings) return
    const order = await createOrder.mutateAsync({
      customer: {
        name: values.name.trim(),
        phone: values.phone.trim(),
        governorate: values.fulfillment === 'delivery' ? values.governorate : '',
        area: values.fulfillment === 'delivery' ? values.area.trim() : '',
        address: values.fulfillment === 'delivery' ? values.address.trim() : '',
        notes: [values.notes.trim(), notes].filter(Boolean).join(' — '),
      },
      items: items.map((i) => ({
        productId: i.product.id,
        name: i.product.name,
        brand: i.product.brand,
        price: i.product.price ?? null,
        qty: i.qty,
        art: i.product.art,
      })),
      total,
      hasQuoteItems,
      fulfillment: values.fulfillment,
      source: 'whatsapp',
    })

    const message = buildOrderMessage(order, settings)
    const waUrl = whatsappUrl(settings.whatsapp, message)
    setResult({ order, message, waUrl })
    clear()
    window.open(waUrl, '_blank', 'noopener')
  }

  const copy = async () => {
    if (!result) return
    await navigator.clipboard.writeText(result.message)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  if (result) {
    return (
      <div className="container-px py-10">
        <div className="mx-auto max-w-2xl">
          <div className="card p-6 text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-emerald-500/15 text-emerald-400">
              <PackageCheck size={30} />
            </div>
            <h1 className="mt-4 text-xl font-black text-ink">تم تجهيز طلبك</h1>
            <p className="mt-1 text-sm text-muted">
              رقم الطلب <span className="tnum font-bold text-ink">{result.order.code}</span> — لو واتساب مفتحش تلقائيًا، اضغط الزرار تحت.
            </p>
            <div className="mt-4 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3 text-[12px] leading-relaxed text-amber-500">
              الطلب مش مؤكد لحد ما المحل يرد عليك ويأكد التوفر وموعد التسليم.
            </div>
            <pre className="mt-4 max-h-64 overflow-auto whitespace-pre-wrap rounded-2xl border border-line bg-surface p-4 text-right text-[12px] leading-relaxed text-muted" dir="rtl">
              {result.message}
            </pre>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <a href={result.waUrl} target="_blank" rel="noreferrer" className="btn-primary h-12 flex-1 text-[14px]">
                <MessageCircle size={17} /> افتح واتساب وابعت الطلب
              </a>
              <Button variant="ghost" onClick={copy} className="h-12">
                {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? 'تم النسخ' : 'انسخ الرسالة'}
              </Button>
            </div>
            <button onClick={() => navigate('/products')} className="mt-4 text-[12.5px] font-bold text-brand-bright hover:underline">
              كمّل تسوق
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="container-px py-16">
        <EmptyState
          icon={<ShoppingBag size={26} />}
          title="السلة فاضية"
          text="ضيف منتجات للسلة الأول وبعدها نكمل الطلب."
          action={
            <Link to="/products" className="btn-primary h-11 px-6">
              اتفرج على المنتجات
            </Link>
          }
        />
      </div>
    )
  }

  return (
    <div className="container-px py-8">
      <h1 className="text-2xl font-black text-ink sm:text-3xl">إتمام الطلب</h1>
      <p className="mt-1 text-sm text-muted">اكتب بياناتك، راجع طلبك، واضغط إرسال — هيتم فتح واتساب برسالة منظمة فيها كل التفاصيل.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="space-y-5">
          <section className="card p-5">
            <h2 className="mb-4 text-sm font-black text-ink">بيانات العميل</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="name">الاسم</label>
                <input id="name" {...register('name')} className="field" placeholder="الاسم بالكامل" />
                {errors.name && <p className="mt-1 text-[11px] text-rose-400">{errors.name.message}</p>}
              </div>
              <div>
                <label className="label" htmlFor="phone">رقم الموبايل</label>
                <input id="phone" {...register('phone')} className="field tnum" placeholder="01xxxxxxxxx" inputMode="tel" dir="ltr" />
                {errors.phone && <p className="mt-1 text-[11px] text-rose-400">{errors.phone.message}</p>}
              </div>
            </div>
          </section>

          <section className="card p-5">
            <h2 className="mb-3 text-sm font-black text-ink">طريقة الاستلام</h2>
            <div className="grid grid-cols-2 gap-2">
              {[
                { value: 'delivery', label: 'توصيل للمنزل', icon: <Truck size={16} /> },
                { value: 'pickup', label: 'استلام من المحل', icon: <Store size={16} /> },
              ].map((opt) => (
                <label
                  key={opt.value}
                  className={cn(
                    'flex cursor-pointer items-center gap-2 rounded-xl border p-3 text-[12.5px] font-bold transition',
                    fulfillment === opt.value ? 'border-brand bg-brand/10 text-brand-bright' : 'border-line text-muted hover:text-ink',
                  )}
                >
                  <input type="radio" value={opt.value} {...register('fulfillment')} className="sr-only" />
                  {opt.icon}
                  {opt.label}
                </label>
              ))}
            </div>

            {fulfillment === 'delivery' ? (
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label" htmlFor="governorate">المحافظة</label>
                  <select id="governorate" {...register('governorate')} className="field">
                    <option value="">اختار المحافظة</option>
                    {GOVERNORATES.map((g) => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                  {errors.governorate && <p className="mt-1 text-[11px] text-rose-400">{errors.governorate.message}</p>}
                </div>
                <div>
                  <label className="label" htmlFor="area">المنطقة / الحي</label>
                  <input id="area" {...register('area')} className="field" placeholder="مثال: حي الشيخ زايد" />
                  {errors.area && <p className="mt-1 text-[11px] text-rose-400">{errors.area.message}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className="label" htmlFor="address">العنوان بالتفصيل</label>
                  <textarea id="address" rows={2} {...register('address')} className="field resize-none" placeholder="الشارع، رقم العمارة، الدور، علامة مميزة" />
                  {errors.address && <p className="mt-1 text-[11px] text-rose-400">{errors.address.message}</p>}
                </div>
              </div>
            ) : (
              <p className="mt-4 rounded-xl border border-line bg-surface p-3 text-[12px] text-muted">
                الاستلام من المحل — العنوان: {settings?.address}. بنكلمك لما الطلب يبقى جاهز.
              </p>
            )}
          </section>

          <section className="card p-5">
            <h2 className="mb-3 text-sm font-black text-ink">ملاحظات الطلب</h2>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="field resize-none"
              placeholder="أي تفاصيل تحب تقولها للمحل (وقت التوصيل، تركيب، فاتورة…)"
            />
          </section>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="card p-5">
            <h2 className="mb-3 text-sm font-black text-ink">ملخص الطلب ({count})</h2>
            <ul className="max-h-72 space-y-2.5 overflow-y-auto pl-1">
              {items.map(({ product, qty }) => (
                <li key={product.id} className="flex items-center gap-2.5">
                  <span className="h-12 w-14 shrink-0 overflow-hidden rounded-lg bg-canvas">
                    {product.images[0] ? <img src={product.images[0]} alt="" className="h-full w-full object-cover" /> : <ProductArt kind={product.art} animate={false} />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12px] font-bold text-ink">{product.name}</span>
                    <span className="block text-[10.5px] text-muted">{qty} × {product.price ? formatPrice(product.price) : 'السعر عند التواصل'}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-1.5 border-t border-line pt-3 text-[12.5px]">
              <div className="flex justify-between text-muted">
                <span>الإجمالي</span>
                <span className="tnum font-black text-ink">{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between text-muted">
                <span>التوصيل</span>
                <span>بيتحدد مع المحل</span>
              </div>
            </div>

            {hasQuoteItems && (
              <p className="mt-2 rounded-lg bg-amber-500/10 p-2 text-[11px] text-amber-500">
                في منتجات سعرها عند التواصل — المحل بيحدد سعرها في الرد.
              </p>
            )}

            <Button type="submit" size="lg" className="mt-4 w-full" disabled={isSubmitting}>
              <MessageCircle size={17} /> {isSubmitting ? 'بنجهز الطلب…' : 'إرسال الطلب على واتساب'}
            </Button>
            <p className="mt-2 text-center text-[10.5px] leading-relaxed text-muted">
              الطلب مش مؤكد غير بعد رد المحل وتأكيد التوفر والسعر.
            </p>
          </div>
        </aside>
      </form>
    </div>
  )
}
