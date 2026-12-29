const BRANDS = [
  'Samsung',
  'LG',
  'Toshiba',
  'Fresh',
  'White Point',
  'Zanussi',
  'Beko',
  'Carrier',
  'Gree',
  'Midea',
  'Bosch',
  'DeWalt',
  'Makita',
  'Ingco',
  'Xiaomi',
  'NIU',
]

export function BrandsMarquee() {
  return (
    <section className="border-y border-line bg-surface/30 py-5">
      <div className="marquee-mask w-full max-w-full overflow-hidden">
        <div className="marquee-track flex w-max items-center gap-10 px-6">
          {[...BRANDS, ...BRANDS].map((b, i) => (
            <span
              key={`${b}-${i}`}
              className="font-latin whitespace-nowrap text-sm font-bold uppercase tracking-[0.18em] text-muted/70 transition hover:text-brand-bright"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
