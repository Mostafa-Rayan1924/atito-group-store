import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/cn'

export function Drawer({
  open,
  onClose,
  title,
  children,
  side = 'start',
  width = 'max-w-md',
  footer,
}: {
  open: boolean
  onClose: () => void
  title: React.ReactNode
  children: React.ReactNode
  side?: 'start' | 'end'
  width?: string
  footer?: React.ReactNode
}) {
  const reduce = useReducedMotion()
  const closeRef = useRef(onClose)
  closeRef.current = onClose
  const prevOverflow = useRef('')

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeRef.current()
    }
    document.addEventListener('keydown', onKey)
    prevOverflow.current = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow.current
    }
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true">
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: reduce ? 0 : side === 'start' ? '-100%' : '100%', opacity: reduce ? 0 : 1 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: reduce ? 0 : side === 'start' ? '-100%' : '100%', opacity: reduce ? 0 : 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className={cn(
              'absolute top-0 flex h-full w-full flex-col border-line bg-elevated shadow-2xl',
              width,
              side === 'start' ? 'right-0 border-l' : 'left-0 border-r',
            )}
          >
            <header className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
              <h2 className="text-base font-black text-ink">{title}</h2>
              <button
                onClick={onClose}
                aria-label="إغلاق"
                className="rounded-full border border-line p-2 text-muted transition hover:border-brand hover:text-ink"
              >
                <X size={16} />
              </button>
            </header>
            <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
            {footer && <div className="border-t border-line px-5 py-4">{footer}</div>}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
