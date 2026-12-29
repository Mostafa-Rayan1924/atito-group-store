import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Info, XCircle } from 'lucide-react'
import { useToastStore } from '@/stores/toast'

const icons = {
  success: <CheckCircle2 size={17} className="text-emerald-400" />,
  error: <XCircle size={17} className="text-rose-400" />,
  info: <Info size={17} className="text-brand-bright" />,
}

export function Toaster() {
  const toasts = useToastStore((s) => s.toasts)
  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-[120] flex w-[min(92vw,420px)] -translate-x-1/2 flex-col gap-2">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            className="pointer-events-auto flex items-center gap-2.5 rounded-2xl border border-line bg-elevated px-4 py-3 text-sm font-semibold text-ink shadow-xl"
          >
            {icons[t.tone]}
            <span>{t.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
