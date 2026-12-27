import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { QuickViewModal } from '../components/QuickViewModal';
import { Reveal } from '../components/Reveal';
import { useStore } from '../context/StoreContext';
import { COLLECTIONS } from '../data/seedData';
import type { Product } from '../types';

export function CollectionsPage() {
  const { slug } = useParams<{ slug?: string }>();
  const { products } = useStore();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  if (slug) {
    const collection = COLLECTIONS.find((c) => c.slug === slug);
    const items = products.filter((p) => p.collection === slug);

    if (!collection) {
      return (
        <div className="mx-auto max-w-[1440px] px-4 py-24 text-center">
          <h1 className="font-display text-2xl font-bold">Collection not found</h1>
          <Link
            to="/collections"
            className="mt-6 inline-block bg-black px-6 py-3 text-[12px] uppercase tracking-[0.12em] text-white"
          >
            All Collections
          </Link>
        </div>
      );
    }

    return (
      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 sm:py-12 lg:px-10 lg:py-14">
        {/* Top Navigation Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/collections"
            className="group inline-flex items-center gap-2 rounded-full border border-[#e5e5e5] bg-white px-4 py-2 font-sans text-[12px] font-medium text-black transition-colors duration-200 hover:border-black"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              strokeWidth={1.8}
            />
            <span>All Collections</span>
          </Link>

          <nav
            aria-label="Breadcrumb"
            className="hidden items-center gap-2 font-sans text-[12px] text-[#595959] sm:flex"
          >
            <Link to="/" className="hover:text-black">
              Home
            </Link>
            <span>/</span>
            <Link to="/collections" className="hover:text-black">
              Collections
            </Link>
            <span>/</span>
            <span className="font-medium text-black">{collection.name}</span>
          </nav>
        </div>

        {/* Collection Editorial Header */}
        <div className="grid grid-cols-1 items-center gap-8 border-b border-[#e5e5e5] pb-10 sm:pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="font-sans text-3xl font-bold tracking-[-0.025em] text-black sm:text-5xl">
              {collection.name}
            </h1>
            <p className="mt-4 max-w-xl font-sans text-[14px] leading-relaxed text-[#595959] sm:text-[15px]">
              {collection.editorialNote}
            </p>
            <div className="mt-5 inline-flex items-center rounded-full bg-[#f5f5f5] px-3.5 py-1.5 font-sans text-[12px] font-medium tabular-nums text-black">
              {items.length} {items.length === 1 ? 'piece' : 'pieces'} available
            </div>
          </div>
          <div className="aspect-[16/10] overflow-hidden rounded-md bg-[#f5f5f5] lg:col-span-5">
            <img
              src={collection.image}
              alt={collection.name}
              className="h-full w-full object-cover grayscale transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
        </div>

        {items.length === 0 ? (
          <div className="mt-12 border border-[#e5e5e5] px-6 py-20 text-center">
            <p className="font-sans text-[14px] text-[#595959]">
              No pieces currently in this collection. Check back on the next drop.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-block rounded-full bg-black px-7 py-3 font-sans text-[12px] font-semibold uppercase tracking-[0.12em] text-white"
            >
              Browse All Pieces
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:mt-12 sm:gap-x-6 lg:grid-cols-4">
            {items.map((product, idx) => (
              <Reveal key={product.id} delay={(idx % 4) * 65}>
                <ProductCard
                  product={product}
                  onQuickView={setQuickViewProduct}
                />
              </Reveal>
            ))}
          </div>
        )}

        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="border-b border-[#e5e5e5] pb-8">
        <h1 className="font-display text-3xl font-bold tracking-tight text-black sm:text-4xl">
          Collections
        </h1>
        <p className="mt-2 max-w-xl text-[14px] text-[#595959]">
          Explore ThriftVille by aesthetic and silhouette. Curated drops updated
          weekly.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {COLLECTIONS.map((col) => {
          const count = products.filter((p) => p.collection === col.slug).length;
          return (
            <Link
              key={col.slug}
              to={`/collections/${col.slug}`}
              className="group block"
            >
              <div className="aspect-[3/4] overflow-hidden bg-[#f5f5f5]">
                <img
                  src={col.image}
                  alt={col.name}
                  className="h-full w-full object-cover grayscale transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <h2 className="font-display text-xl font-semibold text-black">
                  {col.name}
                </h2>
                <span className="tabular-nums text-[11px] uppercase tracking-[0.1em] text-[#595959]">
                  {count} pieces
                </span>
              </div>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#595959]">
                {col.shortDescription}
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-black group-hover:underline">
                Browse Collection
                <ArrowRight className="h-3 w-3" strokeWidth={1.6} />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
