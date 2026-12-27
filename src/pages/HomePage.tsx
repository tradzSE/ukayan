import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { QuickViewModal } from '../components/QuickViewModal';
import { Reveal } from '../components/Reveal';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types';

export function HomePage() {
  const { products, siteConfig } = useStore();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const newArrivals = [...products]
    .filter((p) => p.isNewArrival)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 10);

  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 5);

  return (
    <div className="bg-white">
      {/* Hero Section: Full-bleed editorial with athletic motion */}
      <section className="relative h-[82vh] min-h-[540px] max-h-[860px] w-full overflow-hidden bg-black">
        <img
          src={siteConfig.heroImage}
          alt="ThriftVille editorial collection"
          className="animate-hero-image h-full w-full object-cover object-center opacity-80 grayscale contrast-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        <div className="absolute inset-0 mx-auto flex max-w-[1440px] flex-col justify-end px-4 pb-14 sm:px-6 md:pb-20 lg:px-10">
          <div className="max-w-2xl text-white">
            <h1 className="animate-hero-rise hero-delay-1 font-sans text-4xl font-bold uppercase leading-[1.02] tracking-[-0.02em] sm:text-6xl lg:text-7xl">
              {siteConfig.heroTitle}
            </h1>
            <p className="animate-hero-rise hero-delay-2 mt-4 font-sans text-xl font-semibold leading-snug tracking-[-0.015em] text-white sm:text-2xl">
              “{siteConfig.heroQuote}”
            </p>
            <p className="animate-hero-rise hero-delay-3 mt-3 font-sans text-[13px] font-medium uppercase tracking-[0.12em] text-white/85">
              {siteConfig.heroSubtitle}
            </p>
            <div className="animate-hero-rise hero-delay-4 mt-8">
              <Link
                to={siteConfig.heroCtaLink}
                className="group inline-flex items-center gap-2.5 rounded-full bg-white px-8 py-4 font-sans text-[13px] font-semibold uppercase tracking-[0.06em] text-black transition-colors duration-200 hover:bg-[#e5e5e5]"
              >
                {siteConfig.heroCtaLabel}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.8}
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Brand: Minimalist Brand Cards */}
      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-16 lg:px-10">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-sans text-xl font-semibold tracking-[-0.02em] text-black sm:text-2xl">
            Shop by Brand
          </h2>
          <Link
            to="/shop"
            className="font-sans text-[12px] font-medium text-black underline underline-offset-4 hover:opacity-70"
          >
            View all
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5">
          {[
            { name: 'Nike', logo: 'https://cdn.simpleicons.org/nike/000000', logoClass: 'h-7 w-auto' },
            { name: 'Jordan', logo: 'https://cdn.simpleicons.org/jordan/000000', logoClass: 'h-8 w-auto' },
            { name: 'Carhartt' },
            { name: 'Dickies' },
            { name: 'BAPE' },
            { name: 'Supreme' },
            { name: 'Champion' },
            { name: 'Mizuno' },
            { name: 'Stussy' },
            { name: 'Uniqlo U', logo: 'https://cdn.simpleicons.org/uniqlo/000000', logoClass: 'h-7 w-auto' },
          ].map((brand, idx) => {
            const count = products.filter(
              (p) => p.brand.toLowerCase() === brand.name.toLowerCase()
            ).length;
            return (
              <Reveal key={brand.name} delay={(idx % 5) * 35}>
                <Link
                  to={`/shop?brand=${encodeURIComponent(brand.name)}`}
                  aria-label={`Shop ${brand.name}`}
                  className="group flex h-24 flex-col items-center justify-center border border-[#e5e5e5] bg-[#f5f5f5] px-4 text-center transition-colors duration-200 hover:border-black hover:bg-black hover:text-white sm:h-28"
                >
                  {brand.logo ? (
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      loading="lazy"
                      className={`${brand.logoClass ?? 'h-7 w-auto'} object-contain transition duration-200 group-hover:invert`}
                    />
                  ) : (
                    <span
                      className={
                        brand.name === 'Supreme'
                          ? 'bg-black px-2 py-0.5 font-sans text-[14px] font-bold italic tracking-[-0.02em] text-white transition-colors group-hover:bg-white group-hover:text-black'
                          : 'font-sans text-[15px] font-bold uppercase tracking-[0.05em] text-black transition-colors group-hover:text-white sm:text-[16px]'
                      }
                    >
                      {brand.name}
                    </span>
                  )}
                  <span className="tabular-nums mt-2 font-sans text-[11px] font-medium text-[#262626] transition-colors group-hover:text-white/80">
                    {count} {count === 1 ? 'piece' : 'pieces'}
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="border-t border-[#e5e5e5] bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
          <div className="mb-10 flex items-end justify-between border-b border-black pb-4">
            <h2 className="font-sans text-2xl font-semibold tracking-[-0.02em] text-black sm:text-3xl">
              New Arrivals
            </h2>
            <Link
              to="/shop?sort=newest"
              className="inline-flex items-center gap-1.5 font-sans text-[12px] font-medium uppercase tracking-[0.12em] text-black transition-colors hover:text-[#262626]"
            >
              View All
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-x-3.5 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-5">
            {newArrivals.map((product, idx) => (
              <Reveal key={product.id} delay={(idx % 5) * 55}>
                <ProductCard
                  product={product}
                  onQuickView={setQuickViewProduct}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Promotional Split Section */}
      <section className="bg-[#f5f5f5]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center lg:grid-cols-12">
          <div className="aspect-[16/10] w-full overflow-hidden lg:col-span-7 lg:aspect-[16/11]">
            <img
              src={siteConfig.editorialImage}
              alt="Curated garments on minimalist rack"
              loading="lazy"
              className="h-full w-full object-cover object-center grayscale contrast-[1.06] transition-transform duration-700 hover:scale-[1.02]"
            />
          </div>
          <Reveal className="px-6 py-14 sm:px-10 lg:col-span-5 lg:px-14 lg:py-16">
            <h2 className="font-sans text-2xl font-semibold leading-tight tracking-[-0.02em] text-black sm:text-4xl">
              {siteConfig.editorialQuote}
            </h2>
            <p className="mt-5 max-w-md font-sans text-[14px] font-normal leading-relaxed text-[#262626]">
              {siteConfig.editorialBody}
            </p>
            <div className="mt-8">
              <Link
                to="/shop"
                className="group inline-flex items-center gap-2.5 rounded-full bg-black px-8 py-4 font-sans text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#222222]"
              >
                {siteConfig.editorialCtaLabel}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.8}
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Featured Products (Admin Curated) */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
          <div className="mb-10 flex items-end justify-between border-b border-black pb-4">
            <div>
              <h2 className="font-sans text-2xl font-semibold tracking-[-0.02em] text-black sm:text-3xl">
                Featured Selection
              </h2>
              <p className="mt-1.5 font-sans text-[13px] text-[#262626]">
                Handpicked archive pieces currently in stock.
              </p>
            </div>
            <Link
              to="/shop?sort=featured"
              className="inline-flex items-center gap-1.5 font-sans text-[12px] font-medium uppercase tracking-[0.12em] text-black transition-colors hover:text-[#262626]"
            >
              Shop Featured
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </Link>
          </div>

          {featuredProducts.length === 0 ? (
            <div className="border border-[#e5e5e5] py-16 text-center text-sm text-[#262626]">
              No featured pieces selected yet. Check back soon for the next drop.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-3.5 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-5">
              {featuredProducts.map((product, idx) => (
                <Reveal key={product.id} delay={(idx % 5) * 55}>
                  <ProductCard
                    product={product}
                    onQuickView={setQuickViewProduct}
                  />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
