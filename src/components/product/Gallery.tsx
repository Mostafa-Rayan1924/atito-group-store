import { useMemo, useRef, useState } from 'react'
import { Expand, Play } from 'lucide-react'
import type { Product } from '@/types'
import { ProductArt } from '@/components/brand/ProductArt'
import { Modal } from '@/components/ui/Modal'
import { cn } from '@/lib/cn'

interface View {
  id: string
  label: string
  image?: string
  zoom: number
  shift?: string
}

export function Gallery({ product }: { product: Product }) {
  const views: View[] = useMemo(() => {
    if (product.images.length > 0) {
      return product.images.map((src, i) => ({ id: `img-${i}`, label: `صورة ${i + 1}`, image: src, zoom: 1 }))
    }
    return [
      { id: 'main', label: 'المنتج', zoom: 1 },
      { id: 'detail', label: 'تفاصيل', zoom: 1.7 },
      { id: 'angle', label: 'زاوية', zoom: 1.3, shift: '-6% 4%' },
    ]
  }, [product.images])

  const [active, setActive] = useState(0)
  const [lightbox, setLightbox] = useState(false)
  const [origin, setOrigin] = useState('50% 50%')
  const [hovering, setHovering] = useState(false)
  const frame = useRef<HTMLDivElement>(null)
  const view = views[active] ?? views[0]

  const onMove = (e: React.MouseEvent) => {
    const rect = frame.current?.getBoundingClientRect()
    if (!rect) return
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setOrigin(`${x}% ${y}%`)
  }

  const renderView = (v: View, zoomable = false) => (
    <div
      className="h-full w-full overflow-hidden"
      style={
        zoomable && hovering
          ? { transform: `scale(1.9)`, transformOrigin: origin, transition: 'transform .35s ease-out' }
          : v.zoom > 1
            ? { transform: `scale(${v.zoom})`, transformOrigin: v.shift ?? '50% 45%' }
            : undefined
      }
    >
      {v.image ? (
        <img src={v.image} alt={product.name} className="h-full w-full object-cover" />
      ) : (
        <ProductArt kind={product.art} animate={false} />
      )}
    </div>
  )

  return (
    <div className="space-y-3">
      <div
        ref={frame}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onMouseMove={onMove}
        className="group relative aspect-[4/3] cursor-zoom-in overflow-hidden rounded-2xl border border-line bg-canvas"
      >
        {renderView(view, true)}
        <button
          onClick={() => setLightbox(true)}
          aria-label="تكبير الصورة"
          className="absolute bottom-3 left-3 grid h-9 w-9 place-items-center rounded-full border border-line bg-elevated/80 text-ink opacity-0 backdrop-blur transition group-hover:opacity-100"
        >
          <Expand size={15} />
        </button>
        {product.videoUrl && (
          <a
            href={product.videoUrl}
            target="_blank"
            rel="noreferrer"
            className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-elevated/85 px-3 py-2 text-[11px] font-bold text-ink backdrop-blur"
          >
            <Play size={12} /> فيديو المنتج
          </a>
        )}
        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-canvas/70 px-2 py-1 text-[10px] font-bold text-muted backdrop-blur">
          مرّر الماوس للتكبير
        </span>
      </div>

      <div className="flex gap-2">
        {views.map((v, i) => (
          <button
            key={v.id}
            onClick={() => setActive(i)}
            aria-label={v.label}
            className={cn(
              'h-16 w-20 overflow-hidden rounded-xl border bg-canvas transition',
              active === i ? 'border-brand ring-2 ring-brand/30' : 'border-line opacity-70 hover:opacity-100',
            )}
          >
            <div className="h-full w-full overflow-hidden" style={v.zoom > 1 ? { transform: `scale(${v.zoom})`, transformOrigin: v.shift ?? '50% 45%' } : undefined}>
              {v.image ? <img src={v.image} alt="" className="h-full w-full object-cover" /> : <ProductArt kind={product.art} animate={false} />}
            </div>
          </button>
        ))}
      </div>

      <Modal open={lightbox} onClose={() => setLightbox(false)} title={product.name} wide>
        <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-canvas">{renderView(view)}</div>
      </Modal>
    </div>
  )
}
