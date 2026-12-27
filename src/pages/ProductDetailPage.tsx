import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  ImageOff,
  Maximize2,
  MessageCircle,
  Share2,
  ShieldCheck,
  Truck,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { useStore } from '../context/StoreContext';
import {
  buildMessengerUrl,
  buildSingleOrderMessage,
  cn,
  copyOrderAndNotify,
  formatPHP,
} from '../utils/format';

type AccordionKey = 'details' | 'measurements' | 'condition' | 'shipping';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const {
    products,
    siteConfig,
    recentlyViewed,
    addToCart,
    toggleWishlist,
    isWishlisted,
    recordRecentlyViewed,
    showToast,
  } = useStore();
  const product = products.find((p) => p.slug === slug);

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [openAccordions, setOpenAccordions] = useState<AccordionKey[]>([
    'details',
    'condition',
  ]);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setActiveIndex(0);
    setLightboxOpen(false);
    setCopiedLink(false);
    if (product) {
      recordRecentlyViewed(product.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, product?.id]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (!product) return;
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i + 1) % 4);
      if (e.key === 'ArrowLeft') setActiveIndex((i) => (i + 3) % 4);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, product]);

  if (!product) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-24 text-center sm:px-6 lg:px-10">
        <h1 className="font-display text-3xl font-extrabold uppercase text-black">
          Piece not found
        </h1>
        <p className="mt-2 text-sm text-[#262626]">
          This item may have been removed from the catalog.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-block rounded-full bg-black px-8 py-3.5 text-[13px] font-semibold text-white"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const saved = isWishlisted(product.id);
  const isSoldOut = product.availability === 'Sold Out';
  const related = products
    .filter((p) => p.id !== product.id)
    .slice(0, 4);
  const recentProducts = recentlyViewed
    .filter((id) => id !== product.id)
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => p !== undefined)
    .slice(0, 4);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${product.name} | ThriftVille`,
          text: `${product.name} (${formatPHP(product.price)}, Size ${product.size})`,
          url: shareUrl,
        });
        return;
      }
    } catch {
      // User cancelled native share sheet or unsupported; fall back to copy
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      showToast('Product link copied.');
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      showToast('Could not copy link. Copy it from the address bar.');
    }
  };

  const gallerySlots: Array<string | null> = [
    product.images[0] ?? null,
    product.images[1] ?? null,
    product.images[2] ?? null,
    product.images[3] ?? null,
  ];
  const activeImage = gallerySlots[activeIndex];

  const handlePrev = () => setActiveIndex((i) => (i + 3) % 4);
  const handleNext = () => setActiveIndex((i) => (i + 1) % 4);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 45) handleNext();
    if (diff < -45) handlePrev();
    touchStartX.current = null;
  };

  const toggleAccordion = (key: AccordionKey) => {
    setOpenAccordions((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  return (
    <div className="bg-white pb-24 lg:pb-0">
      {/* Main Nike-inspired two-column PDP container */}
      <div className="mx-auto max-w-[1280px] px-0 pb-16 pt-0 sm:px-6 sm:pt-8 lg:px-10 lg:pt-10">
        {/* Compact breadcrumb (desktop & tablet) */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 hidden items-center gap-2 text-[12px] text-[#262626] sm:flex"
        >
          <Link to="/" className="hover:text-black">
            Home
          </Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-black">
            Shop
          </Link>
          <span>/</span>
          <Link
            to={`/collections/${product.collection}`}
            className="capitalize hover:text-black"
          >
            {product.collection.replace('-', ' ')}
          </Link>
          <span>/</span>
          <span className="truncate text-black">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Sticky vertical thumbnails + large showcase viewer */}
          <div className="lg:sticky lg:top-24 lg:col-span-7 lg:self-start">
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:gap-4">
              {/* Thumbnail Strip (always 4 slots: 1 main + 3 detail) */}
              <div className="grid grid-cols-4 gap-2 px-4 sm:flex sm:w-[76px] sm:shrink-0 sm:flex-col sm:gap-2.5 sm:px-0">
                {gallerySlots.map((img, i) => (
                  <button
                    key={`slot-${i}`}
                    type="button"
                    onMouseEnter={() => setActiveIndex(i)}
                    onClick={() => setActiveIndex(i)}
                    aria-label={
                      img
                        ? `View image ${i + 1}`
                        : `Image slot ${i + 1} (No image available)`
                    }
                    className={cn(
                      'relative aspect-square w-full overflow-hidden rounded-md bg-[#f5f5f5] transition-all duration-200',
                      activeIndex === i
                        ? 'ring-2 ring-black ring-offset-1'
                        : 'opacity-70 hover:opacity-100'
                    )}
                  >
                    {img ? (
                      <img
                        src={img}
                        alt={`${product.name} ${i === 0 ? 'main' : `detail ${i}`}`}
                        className="h-full w-full object-contain p-1.5"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-0.5 text-[#333333]">
                        <ImageOff className="h-3.5 w-3.5" strokeWidth={1.4} />
                        <span className="text-[8px] font-medium uppercase tracking-[0.04em]">
                          No image
                        </span>
                      </div>
                    )}
                  </button>
                ))}
              </div>

              {/* Main Stage */}
              <div
                className="group relative flex-1 overflow-hidden bg-[#f5f5f5] sm:rounded-lg"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                {/* Top-left subtle badge */}
                <div className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-2">
                  {isSoldOut ? (
                    <span className="rounded-full bg-black px-3 py-1 text-[11px] font-medium text-white">
                      Sold Out
                    </span>
                  ) : product.isNewArrival ? (
                    <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-black shadow-sm">
                      Just In
                    </span>
                  ) : null}
                </div>

                {/* Zoom trigger */}
                {activeImage && (
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Zoom image"
                    className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-black transition-transform duration-200 hover:scale-105"
                  >
                    <Maximize2 className="h-4 w-4" strokeWidth={1.6} />
                  </button>
                )}

                <div className="aspect-[4/4.6] w-full sm:aspect-[4/4.8]">
                  {activeImage ? (
                    <img
                      key={activeImage}
                      src={activeImage}
                      alt={product.name}
                      className="animate-fade-in h-full w-full object-contain object-center p-8 sm:p-10"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-[#333333]">
                      <ImageOff className="h-10 w-10" strokeWidth={1.2} />
                      <span className="text-[12px] font-medium uppercase tracking-[0.12em]">
                        No image available
                      </span>
                    </div>
                  )}
                </div>

                {/* Nike-style circular nav controls (bottom-right) */}
                <div className="absolute bottom-4 right-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous image"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black transition-colors hover:bg-[#e5e5e5]"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={2} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next image"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black transition-colors hover:bg-[#e5e5e5]"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={2} />
                  </button>
                </div>

                {/* Mobile slide dots */}
                <div className="absolute bottom-4 left-4 flex items-center gap-1.5 sm:hidden">
                  {gallerySlots.map((_, i) => (
                    <button
                      key={`dot-${i}`}
                      type="button"
                      onClick={() => setActiveIndex(i)}
                      aria-label={`Slide ${i + 1}`}
                      className={cn(
                        'h-1.5 rounded-full transition-all duration-200',
                        activeIndex === i ? 'w-5 bg-black' : 'w-1.5 bg-black/25'
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Scrollable Nike-style purchase column */}
          <div className="px-4 sm:px-0 lg:col-span-5">
            <div>
              {/* Header block */}
              <div>
                <div className="flex items-center justify-between gap-2 text-[13px] font-medium text-[#262626]">
                  <span>{product.category}</span>
                  <div className="flex items-center gap-3">
                    <span className="tabular-nums text-[12px] text-[#333333]">
                      {product.sku}
                    </span>
                    <button
                      type="button"
                      onClick={handleShare}
                      aria-label="Share or copy product link"
                      className="inline-flex items-center gap-1 rounded-full border border-[#e5e5e5] px-2.5 py-1 font-sans text-[11px] font-medium text-black transition-colors hover:border-black"
                    >
                      {copiedLink ? (
                        <>
                          <Check className="h-3 w-3" strokeWidth={2} />
                          Copied
                        </>
                      ) : (
                        <>
                          <Share2 className="h-3 w-3" strokeWidth={1.7} />
                          Share
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <h1 className="mt-1 font-sans text-[24px] font-semibold leading-tight tracking-tight text-black sm:text-[28px]">
                  {product.name}
                </h1>
                <p className="mt-1 text-[14px] text-[#262626]">
                  {product.brand} · Curated Secondhand
                </p>

                <div className="mt-4 flex items-baseline gap-2.5 tabular-nums">
                  <span className="font-sans text-[18px] font-medium text-black">
                    {formatPHP(product.price)}
                  </span>
                  {product.originalPrice &&
                    product.originalPrice > product.price && (
                      <span className="text-[14px] text-[#333333] line-through">
                        {formatPHP(product.originalPrice)}
                      </span>
                    )}
                </div>
              </div>

              {/* Size & Condition Selector (Nike grid aesthetic) */}
              <div className="mt-7 space-y-4">
                <div>
                  <div className="mb-2 flex items-center justify-between text-[14px]">
                    <span className="font-medium text-black">Available Size</span>
                    <button
                      type="button"
                      onClick={() => setSizeGuideOpen(true)}
                      className="text-[12px] font-medium text-black underline underline-offset-4 hover:opacity-70"
                    >
                      Size Guide
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="flex h-12 items-center justify-center rounded-md border-[1.5px] border-black bg-white text-[14px] font-medium text-black">
                      {product.size}
                    </div>
                    <div className="flex h-12 flex-col items-center justify-center rounded-md border border-[#e5e5e5] bg-[#f5f5f5] px-2 text-center">
                      <span className="text-[10px] uppercase tracking-[0.06em] text-[#333333]">
                        Condition
                      </span>
                      <span className="text-[12px] font-medium text-black">
                        {product.condition}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Nike-style Pill CTAs */}
              <div className="mt-7 flex flex-col gap-3">
                {isSoldOut ? (
                  <div className="flex h-14 w-full items-center justify-center rounded-full bg-[#e5e5e5] text-[15px] font-semibold text-[#262626]">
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
                    className="flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-black font-sans text-[15px] font-semibold text-white hover:bg-[#222222]"
                  >
                    <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.8} />
                    Order on Facebook
                  </a>
                )}

                <button
                  type="button"
                  disabled={isSoldOut}
                  onClick={() => addToCart(product.id)}
                  className={cn(
                    'flex h-14 w-full items-center justify-center rounded-full border font-sans text-[15px] font-semibold',
                    isSoldOut
                      ? 'cursor-not-allowed border-[#e5e5e5] text-[#333333]'
                      : 'border-[#cccccc] bg-white text-black hover:border-black'
                  )}
                >
                  Add to Order Bag
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  className="flex h-14 w-full items-center justify-center gap-2 rounded-full border border-[#cccccc] bg-white font-sans text-[15px] font-semibold text-black hover:border-black"
                >
                  <span>{saved ? 'Saved to Favorites' : 'Favorite'}</span>
                  <Heart
                    className={cn('h-4 w-4', saved && 'animate-heart-pop')}
                    strokeWidth={1.8}
                    fill={saved ? 'currentColor' : 'none'}
                  />
                </button>
              </div>

              <p className="mt-4 text-center text-[12px] leading-relaxed text-[#262626]">
                Opens our Facebook profile and automatically copies this piece’s
                details. Tap Message and paste to send your order.
              </p>

              {/* Short Description */}
              <p className="mt-7 font-sans text-[15px] font-normal leading-relaxed text-black">
                {product.description}
              </p>

              {/* Accordions (Nike PDP signature) */}
              <div className="mt-8 divide-y divide-[#e5e5e5] border-y border-[#e5e5e5]">
                {/* Details */}
                <div>
                  <button
                    type="button"
                    onClick={() => toggleAccordion('details')}
                    className="flex w-full items-center justify-between py-5 text-left font-sans text-[16px] font-medium text-black"
                  >
                    <span>Product Details</span>
                    <ChevronDown
                      className={cn(
                        'h-5 w-5 transition-transform duration-300',
                        openAccordions.includes('details') && 'rotate-180'
                      )}
                      strokeWidth={1.6}
                    />
                  </button>
                  {openAccordions.includes('details') && (
                    <div className="animate-fade-in pb-5">
                      <ul className="space-y-2 text-[14px] text-[#262626]">
                        {product.details.map((d) => (
                          <li key={d} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-black" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Measurements */}
                <div>
                  <button
                    type="button"
                    onClick={() => toggleAccordion('measurements')}
                    className="flex w-full items-center justify-between py-5 text-left font-sans text-[16px] font-medium text-black"
                  >
                    <span>Size & Flat Measurements</span>
                    <ChevronDown
                      className={cn(
                        'h-5 w-5 transition-transform duration-300',
                        openAccordions.includes('measurements') && 'rotate-180'
                      )}
                      strokeWidth={1.6}
                    />
                  </button>
                  {openAccordions.includes('measurements') && (
                    <div className="animate-fade-in pb-5">
                      <dl className="grid grid-cols-2 gap-3 tabular-nums">
                        {Object.entries(product.measurements).map(([k, v]) => (
                          <div
                            key={k}
                            className="rounded-md bg-[#f5f5f5] px-4 py-3"
                          >
                            <dt className="text-[11px] uppercase tracking-[0.08em] text-[#262626]">
                              {k}
                            </dt>
                            <dd className="mt-0.5 text-[14px] font-semibold text-black">
                              {v}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )}
                </div>

                {/* Condition */}
                <div>
                  <button
                    type="button"
                    onClick={() => toggleAccordion('condition')}
                    className="flex w-full items-center justify-between py-5 text-left font-sans text-[16px] font-medium text-black"
                  >
                    <span>Condition & Inspection</span>
                    <ChevronDown
                      className={cn(
                        'h-5 w-5 transition-transform duration-300',
                        openAccordions.includes('condition') && 'rotate-180'
                      )}
                      strokeWidth={1.6}
                    />
                  </button>
                  {openAccordions.includes('condition') && (
                    <div className="animate-fade-in pb-5 text-[14px] leading-relaxed text-[#262626]">
                      <p className="font-medium text-black">
                        Grade: {product.condition}
                      </p>
                      <p className="mt-1.5">{product.conditionNote}</p>
                    </div>
                  )}
                </div>

                {/* Shipping */}
                <div>
                  <button
                    type="button"
                    onClick={() => toggleAccordion('shipping')}
                    className="flex w-full items-center justify-between py-5 text-left font-sans text-[16px] font-medium text-black"
                  >
                    <span>Delivery & Ordering</span>
                    <ChevronDown
                      className={cn(
                        'h-5 w-5 transition-transform duration-300',
                        openAccordions.includes('shipping') && 'rotate-180'
                      )}
                      strokeWidth={1.6}
                    />
                  </button>
                  {openAccordions.includes('shipping') && (
                    <div className="animate-fade-in space-y-3 pb-5 text-[14px] text-[#262626]">
                      <div className="flex items-start gap-2.5">
                        <Truck
                          className="mt-0.5 h-4 w-4 shrink-0 text-black"
                          strokeWidth={1.6}
                        />
                        <span>
                          Nationwide shipping via LBC or J&T Express. Transit is
                          1 to 3 days in Metro Manila and 3 to 7 days provincial.
                        </span>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <ShieldCheck
                          className="mt-0.5 h-4 w-4 shrink-0 text-black"
                          strokeWidth={1.6}
                        />
                        <span>
                          Cleaned, steamed, and verified before dispatch. Payment
                          confirmed directly via Facebook Messenger.
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* You Might Also Like */}
      {related.length > 0 && (
        <section className="border-t border-[#e5e5e5] bg-white">
          <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
            <div className="mb-8 flex items-end justify-between">
              <h2 className="font-sans text-2xl font-semibold tracking-[-0.02em] text-black sm:text-3xl">
                You Might Also Like
              </h2>
              <Link
                to="/shop"
                className="text-[12px] font-medium uppercase tracking-[0.12em] text-black hover:underline"
              >
                Shop All
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
              {related.map((p, idx) => (
                <Reveal key={p.id} delay={(idx % 4) * 65}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recently Viewed Strip */}
      {recentProducts.length > 0 && (
        <section className="border-t border-[#e5e5e5] bg-[#f5f5f5]">
          <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:px-10 lg:py-16">
            <div className="mb-8 flex items-end justify-between">
              <h2 className="font-sans text-xl font-semibold tracking-[-0.02em] text-black sm:text-2xl">
                Recently Viewed
              </h2>
              <Link
                to="/shop"
                className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#262626] hover:text-black hover:underline"
              >
                Browse More
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
              {recentProducts.map((p, idx) => (
                <Reveal key={p.id} delay={(idx % 4) * 55}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Mobile Sticky Bottom Order Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#e5e5e5] bg-white/95 px-4 py-3 backdrop-blur-sm lg:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="tabular-nums font-sans text-[15px] font-semibold leading-tight text-black">
              {formatPHP(product.price)}
            </p>
            <p className="truncate font-sans text-[11px] text-[#262626]">
              Size {product.size} · {product.condition}
            </p>
          </div>
          {isSoldOut ? (
            <span className="shrink-0 rounded-full bg-[#e5e5e5] px-5 py-2.5 font-sans text-[13px] font-semibold text-[#262626]">
              Sold Out
            </span>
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
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-black px-5 py-3 font-sans text-[13px] font-semibold text-white hover:bg-[#222222]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
              Order on Facebook
            </a>
          )}
        </div>
      </div>

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Flat measurement size guide"
          onClick={() => setSizeGuideOpen(false)}
        >
          <div
            className="animate-modal-in relative w-full max-w-md bg-white p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSizeGuideOpen(false)}
              aria-label="Close size guide"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-black hover:bg-[#f5f5f5]"
            >
              <X className="h-4 w-4" strokeWidth={1.8} />
            </button>

            <h2 className="font-sans text-xl font-semibold tracking-[-0.02em] text-black">
              Flat Measurement Guide
            </h2>
            <p className="mt-2 font-sans text-[13px] leading-relaxed text-[#262626]">
              Vintage and secondhand sizes vary by brand and era. Always compare
              these flat measurements (in inches) against a favorite piece you
              already own.
            </p>

            <div className="mt-5 divide-y divide-[#e5e5e5] border-y border-[#e5e5e5] text-[13px]">
              <div className="py-3">
                <p className="font-semibold text-black">Chest (Pit-to-Pit)</p>
                <p className="mt-0.5 text-[#262626]">
                  Measured straight across from left armpit seam to right armpit
                  seam while laid flat.
                </p>
              </div>
              <div className="py-3">
                <p className="font-semibold text-black">Length</p>
                <p className="mt-0.5 text-[#262626]">
                  Measured straight down from the highest shoulder seam next to
                  the collar to the bottom hem.
                </p>
              </div>
              <div className="py-3">
                <p className="font-semibold text-black">Waist (Bottoms)</p>
                <p className="mt-0.5 text-[#262626]">
                  Measured across the top waistband laid flat, then doubled for
                  total waist size.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSizeGuideOpen(false)}
              className="mt-6 w-full rounded-full bg-black py-3 font-sans text-[13px] font-semibold text-white hover:bg-[#222222]"
            >
              Got It
            </button>
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close lightbox"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/10"
          >
            <X className="h-6 w-6" strokeWidth={1.5} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Previous photo"
            className="absolute left-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Next photo"
            className="absolute right-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {activeImage ? (
            <img
              src={activeImage}
              alt={product.name}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-[90vw] object-contain"
            />
          ) : (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex flex-col items-center gap-3 text-white/70"
            >
              <ImageOff className="h-12 w-12" strokeWidth={1.2} />
              <span className="text-[12px] uppercase tracking-[0.14em]">
                No image available
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
