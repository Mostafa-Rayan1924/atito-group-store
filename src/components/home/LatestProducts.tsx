import { Link } from 'react-router-dom'
import { Clock } from 'lucide-react'
import { useProducts } from '@/hooks/queries'
import { ProductGrid } from '@/components/product/ProductGrid'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function LatestProducts() {
  const { data: products = [], isLoading } = useProducts({ sort: 'newest' })
  return (
    <section className="container-px py-10 sm:py-12">
      <SectionHeading
        eyebrow="وصل حديثًا"
        title="آخر اللي دخل المحل"
        description="منتجات جديدة نزلت المخزن الأسبوع ده."
        action={
          <Link to="/products?sort=newest" className="btn-ghost h-10 px-4 text-[13px]">
            <Clock size={15} /> الأحدث
          </Link>
        }
      />
      <ProductGrid products={products.slice(0, 4)} loading={isLoading} skeletonCount={4} />
    </section>
  )
}
