import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useProducts } from '@/hooks/queries'
import { ProductGrid } from '@/components/product/ProductGrid'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function FeaturedProducts() {
  const { data: products = [], isLoading } = useProducts({ sort: 'featured' })
  const featured = products.filter((p) => p.isFeatured).slice(0, 8)

  return (
    <section className="container-px py-10 sm:py-12">
      <SectionHeading
        eyebrow="مختارات المحل"
        title="منتجات مميزة بنرشحها لك"
        description="أجهزة مختارة بعناية من كل قسم — الأكثر طلبًا واللي بنضمن توفرها."
        action={
          <Link to="/products?sort=featured" className="btn-ghost h-10 px-4 text-[13px]">
            شوف الكل <ArrowLeft size={15} />
          </Link>
        }
      />
      <ProductGrid products={featured} loading={isLoading} skeletonCount={4} />
    </section>
  )
}
