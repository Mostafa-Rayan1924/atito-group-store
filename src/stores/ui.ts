import { create } from 'zustand'

interface UiState {
  cartOpen: boolean
  menuOpen: boolean
  searchOpen: boolean
  setCartOpen: (open: boolean) => void
  setMenuOpen: (open: boolean) => void
  setSearchOpen: (open: boolean) => void
}

export const useUiStore = create<UiState>((set) => ({
  cartOpen: false,
  menuOpen: false,
  searchOpen: false,
  setCartOpen: (cartOpen) => set({ cartOpen }),
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  setSearchOpen: (searchOpen) => set({ searchOpen }),
}))
