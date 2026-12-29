import { Moon, Sun } from 'lucide-react'
import { motion } from 'framer-motion'
import { useThemeStore } from '@/stores/theme'

export function ThemeToggle({ className = '' }: { className?: string }) {
  const mode = useThemeStore((s) => s.mode)
  const toggle = useThemeStore((s) => s.toggle)
  return (
    <button
      onClick={toggle}
      aria-label={mode === 'dark' ? 'التبديل للوضع الفاتح' : 'التبديل للوضع الداكن'}
      title={mode === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن'}
      className={`relative grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-line bg-surface text-ink transition hover:border-brand hover:text-brand-bright ${className}`}
    >
      <motion.span
        key={mode}
        initial={{ y: mode === 'dark' ? -18 : 18, opacity: 0, rotate: -30 }}
        animate={{ y: 0, opacity: 1, rotate: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="grid place-items-center"
      >
        {mode === 'dark' ? <Moon size={17} /> : <Sun size={17} />}
      </motion.span>
    </button>
  )
}
