import { Hero } from '@/components/home/Hero'
import { CategoriesSection } from '@/components/home/CategoriesSection'
import { FeaturedProducts } from '@/components/home/FeaturedProducts'
import { OffersSection } from '@/components/home/OffersSection'
import { BestSellers } from '@/components/home/BestSellers'
import { LatestProducts } from '@/components/home/LatestProducts'
import { WhyUs } from '@/components/home/WhyUs'
import { SocialSection } from '@/components/home/SocialSection'
import { BrandsMarquee } from '@/components/home/BrandsMarquee'
import { useHomeContent, useSettings } from '@/hooks/queries'
import { useSeo } from '@/hooks/useSeo'

export default function HomePage() {
  const { data: content } = useHomeContent()
  const { data: settings } = useSettings()

  useSeo({
    title: `${settings?.name ?? 'أطيطو جروب'} | أجهزة كهربائية ومنزلية ومعدات وسكوترات`,
    description:
      'أطيطو جروب — متجر الأجهزة الكهربائية والمنزلية والمعدات والمكن والسكوترات. شاشات، ثلاجات، غسالات، تكييفات وأدوات كهربائية بضمان وتوصيل، وطلب سهل عبر واتساب.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: settings?.name,
      alternateName: settings?.latinName,
      description: settings?.tagline,
      telephone: settings?.phones,
      address: settings?.address,
      url: window.location.origin,
      sameAs: [settings?.facebook, settings?.instagram, settings?.tiktok].filter(Boolean),
      openingHours: settings?.workingHours,
      priceRange: 'EGP',
    },
  })

  const s = content?.sections

  return (
    <>
      <Hero />
      <BrandsMarquee />
      {s?.categories !== false && <CategoriesSection />}
      {s?.featured !== false && <FeaturedProducts />}
      {s?.offers !== false && <OffersSection />}
      {s?.bestSellers !== false && <BestSellers />}
      {s?.latest !== false && <LatestProducts />}
      {s?.whyUs !== false && <WhyUs />}
      {s?.social !== false && <SocialSection />}
    </>
  )
}
