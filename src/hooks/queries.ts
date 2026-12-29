import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { Category, Offer, OrderStatus, Product, ProductFilters } from '@/types'
import {
  analyticsService,
  categoriesService,
  contentService,
  offersService,
  ordersService,
  productsService,
  settingsService,
} from '@/services'

export const qk = {
  products: (filters?: ProductFilters) => ['products', filters ?? {}] as const,
  product: (slug: string) => ['product', slug] as const,
  productById: (id: string) => ['product-id', id] as const,
  brands: ['brands'] as const,
  categories: ['categories'] as const,
  offers: ['offers'] as const,
  activeOffers: ['offers', 'active'] as const,
  orders: ['orders'] as const,
  settings: ['settings'] as const,
  content: ['content'] as const,
  analytics: ['analytics'] as const,
}

export const useProducts = (filters: ProductFilters = {}) =>
  useQuery({ queryKey: qk.products(filters), queryFn: () => productsService.list(filters) })

export const useProduct = (slug: string | undefined) =>
  useQuery({
    queryKey: qk.product(slug ?? ''),
    queryFn: () => productsService.getBySlug(slug ?? ''),
    enabled: Boolean(slug),
  })

export const useProductById = (id: string | undefined) =>
  useQuery({
    queryKey: qk.productById(id ?? ''),
    queryFn: () => productsService.getById(id ?? ''),
    enabled: Boolean(id),
  })

export const useBrands = () => useQuery({ queryKey: qk.brands, queryFn: () => productsService.brands() })
export const useCategories = () => useQuery({ queryKey: qk.categories, queryFn: () => categoriesService.list() })
export const useOffers = () => useQuery({ queryKey: qk.offers, queryFn: () => offersService.list() })
export const useActiveOffers = () => useQuery({ queryKey: qk.activeOffers, queryFn: () => offersService.active() })
export const useOrders = () => useQuery({ queryKey: qk.orders, queryFn: () => ordersService.list() })
export const useSettings = () => useQuery({ queryKey: qk.settings, queryFn: () => settingsService.get() })
export const useHomeContent = () => useQuery({ queryKey: qk.content, queryFn: () => contentService.get() })
export const useAnalytics = () => useQuery({ queryKey: qk.analytics, queryFn: () => analyticsService.summary() })

export const useRelatedProducts = (product?: Product | null) =>
  useQuery({
    queryKey: ['related', product?.id],
    queryFn: () => productsService.related(product as Product),
    enabled: Boolean(product?.id),
  })

export const useAlternativeProducts = (product?: Product | null) =>
  useQuery({
    queryKey: ['alternatives', product?.id],
    queryFn: () => productsService.alternatives(product as Product),
    enabled: Boolean(product?.id),
  })

export const useSaveProduct = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: { id?: string; data: Omit<Product, 'id' | 'createdAt' | 'views' | 'sold'> }) =>
      payload.id
        ? productsService.update(payload.id, payload.data as Partial<Product>)
        : productsService.create(payload.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['products'] })
      qc.invalidateQueries({ queryKey: ['product-id'] })
      qc.invalidateQueries({ queryKey: ['product'] })
      qc.invalidateQueries({ queryKey: ['related'] })
      qc.invalidateQueries({ queryKey: ['alternatives'] })
    },
  })
}

export const useDeleteProduct = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => productsService.remove(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['products'] })
      qc.invalidateQueries({ queryKey: ['product-id'] })
    },
  })
}

export const useSaveCategory = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: { id?: string; data: Omit<Category, 'id'> }) =>
      payload.id
        ? categoriesService.update(payload.id, payload.data as Partial<Category>)
        : categoriesService.create(payload.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.categories }),
  })
}

export const useDeleteCategory = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => categoriesService.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.categories }),
  })
}

export const useSaveOffer = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: { id?: string; data: Omit<Offer, 'id'> }) =>
      payload.id ? offersService.update(payload.id, payload.data) : offersService.create(payload.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: qk.offers })
      qc.invalidateQueries({ queryKey: qk.activeOffers })
    },
  })
}

export const useDeleteOffer = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => offersService.remove(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: qk.offers })
      qc.invalidateQueries({ queryKey: qk.activeOffers })
    },
  })
}

export const useCreateOrder = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: Parameters<typeof ordersService.create>[0]) => ordersService.create(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: qk.orders })
      qc.invalidateQueries({ queryKey: qk.analytics })
    },
  })
}

export const useUpdateOrderStatus = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: { id: string; status: OrderStatus }) => ordersService.updateStatus(payload.id, payload.status),
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.orders }),
  })
}

export const useUpdateSettings = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (patch: Parameters<typeof settingsService.update>[0]) => settingsService.update(patch),
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.settings }),
  })
}

export const useUpdateContent = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (patch: Parameters<typeof contentService.update>[0]) => contentService.update(patch),
    onSuccess: () => qc.invalidateQueries({ queryKey: qk.content }),
  })
}
