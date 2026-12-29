export type ArtKind =
  | 'tv'
  | 'fridge'
  | 'washer'
  | 'ac'
  | 'kitchen'
  | 'tool'
  | 'machine'
  | 'scooter'
  | 'motorcycle'
  | 'misc'

export interface ProductSpec {
  id: string
  label: string
  value: string
}

export interface Product {
  id: string
  slug: string
  name: string
  brand: string
  model?: string
  categoryId: string
  price?: number | null
  compareAtPrice?: number | null
  images: string[]
  art: ArtKind
  videoUrl?: string
  shortDescription: string
  description: string
  specs: ProductSpec[]
  warranty?: string
  inStock: boolean
  stockQty: number
  isFeatured: boolean
  isBestSeller: boolean
  order: number
  createdAt: string
  views: number
  sold: number
  tags?: string[]
}

export interface Category {
  id: string
  slug: string
  name: string
  description: string
  art: ArtKind
  image?: string
  order: number
  visible: boolean
}

export interface Offer {
  id: string
  title: string
  productId: string
  originalPrice: number
  price: number
  startDate: string
  endDate: string
  active: boolean
  note?: string
}

export type OrderStatus =
  | 'new'
  | 'contacting'
  | 'confirmed'
  | 'preparing'
  | 'shipped'
  | 'completed'
  | 'cancelled'

export interface OrderItem {
  productId: string
  name: string
  brand: string
  price?: number | null
  qty: number
  art: ArtKind
}

export interface OrderCustomer {
  name: string
  phone: string
  governorate: string
  area: string
  address: string
  notes?: string
}

export interface Order {
  id: string
  code: string
  customer: OrderCustomer
  items: OrderItem[]
  total: number
  hasQuoteItems: boolean
  fulfillment: 'delivery' | 'pickup'
  status: OrderStatus
  createdAt: string
  source: 'whatsapp' | 'manual'
}

export interface StoreSettings {
  name: string
  latinName: string
  tagline: string
  whatsapp: string
  phones: string[]
  address: string
  mapsUrl: string
  facebook: string
  instagram: string
  tiktok: string
  workingHours: string
  deliveryInfo: string
  theme: {
    primary: string
    accent: string
  }
}

export interface HomeContent {
  heroBadge: string
  heroTitle: string
  heroHighlight: string
  heroSubtitle: string
  heroPrimaryCta: string
  heroSecondaryCta: string
  announcement: string
  sections: {
    categories: boolean
    featured: boolean
    offers: boolean
    bestSellers: boolean
    latest: boolean
    whyUs: boolean
    social: boolean
  }
  whyUs: { title: string; text: string; icon: string }[]
}

export interface AnalyticsPoint {
  label: string
  value: number
}

export interface AnalyticsSummary {
  visitors: number
  productViews: number
  whatsappClicks: number
  orders: number
  conversion: number
  traffic: AnalyticsPoint[]
  ordersByDay: AnalyticsPoint[]
  topViewed: { name: string; views: number }[]
  topCategories: { name: string; visits: number }[]
}

export interface CartLine {
  productId: string
  qty: number
}

export interface ProductFilters {
  q?: string
  categoryId?: string
  brand?: string
  inStock?: boolean
  minPrice?: number
  maxPrice?: number
  onlyOffers?: boolean
  sort?: 'newest' | 'price-asc' | 'price-desc' | 'best-selling' | 'featured'
}
