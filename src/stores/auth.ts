import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { DASHBOARD_CREDENTIALS } from '@/lib/constants'

interface AuthState {
  isAuthed: boolean
  email: string | null
  login: (email: string, password: string) => { ok: boolean; error?: string }
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthed: false,
      email: null,
      login: (email, password) => {
        if (email.trim().toLowerCase() === DASHBOARD_CREDENTIALS.email && password === DASHBOARD_CREDENTIALS.password) {
          set({ isAuthed: true, email })
          return { ok: true }
        }
        return { ok: false, error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' }
      },
      logout: () => set({ isAuthed: false, email: null }),
    }),
    { name: 'atito-auth' },
  ),
)
