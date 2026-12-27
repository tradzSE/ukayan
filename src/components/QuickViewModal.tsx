import { X, Heart, ArrowRight, MessageCircle, ImageOff } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types';
import {
  buildMessengerUrl,
  buildSingleOrderMessage,
  cn,
  copyOrderAndNotify,
  formatPHP,
} from '../utils/format';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const { siteConfig, addToCart, toggleWishlist, isWishlisted, showToast } =
    useStore();
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const saved = isWishlisted(product.id);
  const isSoldOut = product.availability === 'Sold Out';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${product.name}`}
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative grid w-full max-w-3xl grid-cols-1 bg-white md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center bg-white text-black transition-colors hover:bg-black hover:text-white"
        >
          <X className="h-4 w-4" strokeWidth={1.6} />
        </button>

        {/* Image side */}
        <div className="relative bg-[#f5f5f5]">
          <div className="aspect-[3/4] w-full overflow-hidden">
            {product.images[activeImage] ? (
              <img
                src={product.images[activeImage]}
                alt={product.name}
                className="h-full w-full object-contain object-center p-6"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#777777]">
                <ImageOff className="h-8 w-8" strokeWidth={1.3} />
                <span className="text-[11px] font-medium uppercase tracking-[0.1em]">
                  No image
                </span>
              </div>
            )}
          </div>
          <div className="absolute bottom-3 left-3 flex gap-1.5">
            {[0, 1, 2, 3].map((i) => {
              const img = product.images[i];
              return (
                <button
                  key={`qv-slot-${i}`}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={cn(
                    'flex h-12 w-9 items-center justify-center overflow-hidden border bg-white transition-colors',
                    activeImage === i
                      ? 'border-black'
                      : 'border-[#e5e5e5] opacity-70 hover:opacity-100'
                  )}
                >
                  {img ? (
                    <img
                      src={img}
                      alt={`${product.name} view ${i + 1}`}
                      className="h-full w-full object-contain p-0.5"
                    />
                  ) : (
                    <ImageOff className="h-3.5 w-3.5 text-[#777777]" strokeWidth={1.4} />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Info side */}
        <div className="flex flex-col justify-between p-6 md:p-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#595959]">
              {product.brand} · {product.sku}
            </p>
            <h2 className="mt-2 font-sans text-2xl font-medium tracking-tight text-black">
              {product.name}
            </h2>

            <div className="mt-3 flex items-baseline gap-2.5 tabular-nums">
              <span className="font-sans text-lg font-semibold text-black">
                {formatPHP(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-sm text-[#777777] line-through">
                  {formatPHP(product.originalPrice)}
                </span>
              )}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 border-y border-[#e5e5e5] py-4 text-[12px]">
              <div>
                <span className="block text-[#777777]">Size</span>
                <span className="mt-0.5 block font-medium text-black">
                  {product.size}
                </span>
              </div>
              <div>
                <span className="block text-[#777777]">Condition</span>
                <span className="mt-0.5 block font-medium text-black">
                  {product.condition}
                </span>
              </div>
            </div>

            <p className="mt-4 text-[13px] leading-relaxed text-[#595959]">
              {product.description}
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-2.5">
            {isSoldOut ? (
              <div className="w-full bg-[#e5e5e5] py-3 text-center text-[12px] font-medium uppercase tracking-[0.12em] text-[#595959]">
                Sold Out
              </div>
            ) : (
              <a
                href={buildMessengerUrl(
                  siteConfig.messengerHandle,
                  buildSingleOrderMessage(product)
                )}
                target="_blank"
                rel="noreferrer"
                onClick={() =>
                  copyOrderAndNotify(
                    buildSingleOrderMessage(product),
                    showToast
                  )
                }
                className="flex w-full items-center justify-center gap-2 bg-black py-3 font-sans text-[12px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#222222]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
                Order on Facebook
              </a>
            )}
            <div className="flex gap-2">
              <button
                type="button"
                disabled={isSoldOut}
                onClick={() => {
                  addToCart(product.id);
                  onClose();
                }}
                className={cn(
                  'flex-1 border py-2.5 text-[11px] font-medium uppercase tracking-[0.12em] transition-colors',
                  isSoldOut
                    ? 'cursor-not-allowed border-[#e5e5e5] text-[#777777]'
                    : 'border-[#e5e5e5] text-black hover:border-black'
                )}
              >
                Add to Order Bag
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                className="flex h-10 w-10 items-center justify-center border border-[#e5e5e5] text-black transition-colors hover:border-black"
              >
                <Heart
                  className="h-4 w-4"
                  strokeWidth={1.6}
                  fill={saved ? 'currentColor' : 'none'}
                />
              </button>
            </div>
            <Link
              to={`/product/${product.slug}`}
              onClick={onClose}
              className="flex items-center justify-center gap-1.5 border border-[#e5e5e5] py-2.5 text-[11px] font-medium uppercase tracking-[0.12em] text-black transition-colors hover:border-black"
            >
              Full Product Details
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
