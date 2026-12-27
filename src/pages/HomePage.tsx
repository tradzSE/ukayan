import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { QuickViewModal } from '../components/QuickViewModal';
import { Reveal } from '../components/Reveal';
import { useStore } from '../context/StoreContext';
import { COLLECTIONS } from '../data/seedData';
import type { Product } from '../types';

export function HomePage() {
  const { products, siteConfig } = useStore();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const newArrivals = [...products]
    .filter((p) => p.isNewArrival)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 8);

  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 4);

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

      {/* Categories: Minimalist Retail Tile Grid */}
      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-18 lg:px-10">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-sans text-xl font-semibold tracking-[-0.02em] text-black sm:text-2xl">
            Shop by Category
          </h2>
          <Link
            to="/collections"
            className="font-sans text-[12px] font-medium text-black underline underline-offset-4 hover:opacity-70"
          >
            View all
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {COLLECTIONS.map((col, idx) => {
            const count = products.filter((p) => p.collection === col.slug).length;
            return (
              <Reveal key={col.slug} delay={idx * 45}>
                <Link
                  to={`/collections/${col.slug}`}
                  className="group flex h-full min-h-[104px] flex-col justify-between border border-[#e5e5e5] bg-[#f5f5f5] p-4 transition-colors duration-200 hover:border-black hover:bg-black hover:text-white sm:min-h-[116px] sm:p-5"
                >
                  <span className="tabular-nums font-sans text-[11px] font-medium text-[#333333] transition-colors group-hover:text-white/80">
                    {count} {count === 1 ? 'item' : 'items'}
                  </span>
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="font-sans text-[14px] font-semibold tracking-[-0.01em] text-black transition-colors group-hover:text-white sm:text-[15px]">
                      {col.name}
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 text-black transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-white"
                      strokeWidth={1.8}
                    />
                  </div>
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

          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {newArrivals.map((product, idx) => (
              <Reveal key={product.id} delay={(idx % 4) * 65}>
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
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
              {featuredProducts.map((product, idx) => (
                <Reveal key={product.id} delay={(idx % 4) * 65}>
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
