import { Suspense, lazy, useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import { StoreLayout } from '@/components/layout/StoreLayout'
import HomePage from '@/pages/HomePage'
import { useSettings } from '@/hooks/queries'

const CatalogPage = lazy(() => import('@/pages/CatalogPage'))
const ProductPage = lazy(() => import('@/pages/ProductPage'))
const OffersPage = lazy(() => import('@/pages/OffersPage'))
const AboutPage = lazy(() => import('@/pages/AboutPage'))
const ContactPage = lazy(() => import('@/pages/ContactPage'))
const CheckoutPage = lazy(() => import('@/pages/CheckoutPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))
const LoginPage = lazy(() => import('@/pages/dashboard/LoginPage'))
const DashboardLayout = lazy(() => import('@/pages/dashboard/DashboardLayout'))
const OverviewPage = lazy(() => import('@/pages/dashboard/OverviewPage'))
const ProductsPage = lazy(() => import('@/pages/dashboard/ProductsPage'))
const ProductFormPage = lazy(() => import('@/pages/dashboard/ProductFormPage'))
const CategoriesPage = lazy(() => import('@/pages/dashboard/CategoriesPage'))
const OrdersPage = lazy(() => import('@/pages/dashboard/OrdersPage'))
const OffersDashPage = lazy(() => import('@/pages/dashboard/OffersPage'))
const SettingsPage = lazy(() => import('@/pages/dashboard/SettingsPage'))
const ContentPage = lazy(() => import('@/pages/dashboard/ContentPage'))
const AnalyticsPage = lazy(() => import('@/pages/dashboard/AnalyticsPage'))

function PageLoader() {
  return (
    <div className="container-px flex min-h-[50vh] items-center justify-center">
      <div className="flex items-center gap-2 text-sm text-muted">
        <span className="h-2 w-2 animate-ping rounded-full bg-brand-bright" />
        بنحمّل…
      </div>
    </div>
  )
}

function ThemeBridge() {
  const { data: settings } = useSettings()
  useEffect(() => {
    if (!settings) return
    const root = document.documentElement
    root.style.setProperty('--brand', settings.theme.primary)
    root.style.setProperty('--brand-bright', settings.theme.accent)
  }, [settings])
  return null
}

export default function App() {
  return (
    <>
      <ThemeBridge />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<StoreLayout />}>
            <Route index element={<HomePage />} />
            <Route path="products" element={<CatalogPage />} />
            <Route path="product/:slug" element={<ProductPage />} />
            <Route path="offers" element={<OffersPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="checkout" element={<CheckoutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          <Route path="/dashboard/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<OverviewPage />} />
            <Route path="products" element={<ProductsPage />} />
            <Route path="products/new" element={<ProductFormPage />} />
            <Route path="products/:id" element={<ProductFormPage />} />
            <Route path="categories" element={<CategoriesPage />} />
            <Route path="orders" element={<OrdersPage />} />
            <Route path="offers" element={<OffersDashPage />} />
            <Route path="content" element={<ContentPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  )
}
