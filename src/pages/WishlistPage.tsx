import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';

export function WishlistPage() {
  const { products, wishlist } = useStore();
  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="border-b border-[#e5e5e5] pb-8">
        <h1 className="font-display text-3xl font-bold tracking-tight text-black sm:text-4xl">
          Wishlist
        </h1>
        <p className="mt-2 text-[14px] text-[#262626]">
          Saved pieces stay here across visits. Since most finds are one of one,
          claim your favorites before they sell out.
        </p>
      </div>

      {savedProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center border border-[#e5e5e5] px-6 py-24 text-center mt-10">
          <Heart className="h-8 w-8 text-[#333333]" strokeWidth={1.3} />
          <h2 className="mt-4 font-display text-xl font-semibold text-black">
            Your wishlist is empty
          </h2>
          <p className="mt-2 max-w-sm text-[13px] text-[#262626]">
            Tap the heart icon on any piece to save it for later while browsing the
            catalog.
          </p>
          <Link
            to="/shop"
            className="mt-7 bg-black px-7 py-3 text-[12px] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#222222]"
          >
            Explore Catalog
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
