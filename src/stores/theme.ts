import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type Mode = 'dark' | 'light'

interface ThemeState {
  mode: Mode
  setMode: (mode: Mode) => void
  toggle: () => void
}

const applyMode = (mode: Mode) => {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.classList.toggle('dark', mode === 'dark')
  root.classList.toggle('light', mode === 'light')
  root.style.colorScheme = mode
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', mode === 'dark' ? '#050C14' : '#F4F7FB')
}

const initialMode: Mode =
  typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      mode: initialMode,
      setMode: (mode) => {
        applyMode(mode)
        set({ mode })
      },
      toggle: () => get().setMode(get().mode === 'dark' ? 'light' : 'dark'),
    }),
    {
      name: 'atito-theme',
      onRehydrateStorage: () => (state) => {
        if (state) applyMode(state.mode)
      },
    },
  ),
)
