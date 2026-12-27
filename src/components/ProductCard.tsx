import { Heart, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types';
import { cn, formatPHP } from '../utils/format';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { toggleWishlist, isWishlisted } = useStore();
  const saved = isWishlisted(product.id);
  const hasAlt = product.images.length > 1;
  const isSoldOut = product.availability === 'Sold Out';

  return (
    <article className="product-card group relative flex flex-col">
      <div className="product-card-media relative aspect-[3/4] w-full overflow-hidden bg-[#f5f5f5]">
        <Link
          to={`/product/${product.slug}`}
          className="block h-full w-full"
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className={cn(
              'img-primary h-full w-full object-contain object-center p-5',
              hasAlt && 'has-alt',
              isSoldOut && 'opacity-70'
            )}
          />
          {hasAlt && (
            <img
              src={product.images[1]}
              alt={`${product.name} alternate view`}
              loading="lazy"
              decoding="async"
              className="img-secondary pointer-events-none absolute inset-0 h-full w-full object-contain object-center p-5 opacity-0"
            />
          )}
        </Link>

        {/* Top-left restrained status label */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {isSoldOut ? (
            <span className="bg-black px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.1em] text-white">
              Sold Out
            </span>
          ) : product.isNewArrival ? (
            <span className="bg-white px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.1em] text-black">
              New Arrival
            </span>
          ) : null}
        </div>

        {/* Wishlist toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          aria-label={
            saved
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center bg-white/90 text-black transition-colors duration-200 hover:bg-black hover:text-white"
        >
          <Heart
            className={cn('h-3.5 w-3.5', saved && 'animate-heart-pop')}
            strokeWidth={1.6}
            fill={saved ? 'currentColor' : 'none'}
          />
        </button>

        {/* Subtle desktop hover affordance */}
        <div className="quick-action-bar pointer-events-none absolute inset-x-0 bottom-0 hidden translate-y-2 items-center gap-px bg-black/90 opacity-0 transition-all duration-300 ease-out md:flex">
          <Link
            to={`/product/${product.slug}`}
            className="pointer-events-auto flex-1 py-2.5 text-center font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-white hover:text-black"
          >
            View Piece
          </Link>
          {onQuickView && (
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="pointer-events-auto flex items-center justify-center border-l border-white/20 px-3.5 py-2.5 text-white transition-colors hover:bg-white hover:text-black"
              aria-label={`Quick view ${product.name}`}
            >
              <Eye className="h-3.5 w-3.5" strokeWidth={1.6} />
            </button>
          )}
        </div>
      </div>

      {/* Product metadata */}
      <div className="flex flex-1 flex-col pt-3.5">
        <div className="flex items-start justify-between gap-2">
          <Link
            to={`/product/${product.slug}`}
            className="font-sans text-[13px] font-medium leading-snug text-black transition-opacity hover:opacity-70"
          >
            {product.name}
          </Link>
          <div className="shrink-0 text-right tabular-nums">
            <span className="font-sans text-[13px] font-medium text-black">
              {formatPHP(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="ml-1.5 text-[11px] text-[#404040] line-through">
                {formatPHP(product.originalPrice)}
              </span>
            )}
          </div>
        </div>

        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] text-[#262626]">
          <span>Size {product.size}</span>
          <span aria-hidden="true" className="text-[#a3a3a3]">
            ·
          </span>
          <span>{product.condition}</span>
        </div>

        <div className="mt-1 flex items-center justify-between text-[11px] text-[#333333]">
          <span className="font-medium text-black">{product.brand}</span>
          <span
            className={cn(
              'uppercase tracking-[0.06em]',
              isSoldOut ? 'text-black line-through' : 'text-[#262626]'
            )}
          >
            {product.availability}
          </span>
        </div>
      </div>
    </article>
  );
}
