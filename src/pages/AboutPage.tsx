import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AboutPage() {
  return (
    <div className="bg-white">
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-black sm:text-6xl">
              Good clothes deserve another round.
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-relaxed text-[#595959]">
              ThriftVille is an independent online clothing store built around a
              simple conviction: the best garments in your rotation do not have to
              be brand new. They just need to be worth wearing again.
            </p>
          </div>
        </div>

        <div className="mt-14 aspect-[16/9] w-full overflow-hidden bg-[#f5f5f5]">
          <img
            src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1600&q=85"
            alt="Curated garments at ThriftVille"
            className="h-full w-full object-cover grayscale contrast-[1.05]"
          />
        </div>
      </section>

      <section className="border-t border-[#e5e5e5] bg-[#f5f5f5]">
        <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            <div>
              <h2 className="font-display text-xl font-bold text-black">
                Single Inventory
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#595959]">
                We are not an open marketplace. Every jacket, hoodie, tee, and pair
                of denim is sourced, inspected, and sold directly by ThriftVille,
                never drop-shipped or outsourced.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-black">
                Measured & Honesty Graded
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#595959]">
                Every piece is cleaned, steamed, measured flat in inches, and
                assigned a clear condition grade alongside candid inspection notes
                so there are no surprises when you unbox.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-black">
                Small Drops, Lasting Utility
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#595959]">
                Instead of chasing endless volume, we release tight, cohesive edits
                across sportswear, streetwear, vintage outerwear, and everyday
                staples meant to stay in your wardrobe for years.
              </p>
            </div>
          </div>

          <div className="mt-16 border-t border-[#e5e5e5] pt-10">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-black px-7 py-3.5 text-[12px] font-medium uppercase tracking-[0.14em] text-white hover:bg-[#222222]"
            >
              Explore the Catalog
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
